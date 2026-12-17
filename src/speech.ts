// Phát âm tiếng Nhật theo đúng engine của web trên repo GitHub nihon-go
// (src/lib/speech.ts), thay cho cách lấy giọng đầu tiên của máy trước đây:
// - Chấm điểm giọng đọc: ưu tiên giọng Natural/Neural (Nanami, Keita,
//   Google 日本語, Kyoko Enhanced...), giọng desktop cũ (Haruka/Ayumi) xếp cuối.
// - Hội thoại dùng 2 giọng chất lượng cao khác nhau cho 2 vai.
// - Chuẩn hoá văn bản trước khi đọc: bỏ khoảng trắng giữa các chữ Nhật, sửa
//   dấu câu, và thay cách đọc kana cho các kanji dễ bị đọc sai (今日, 明日, 何...).
// - Cắt đoạn dài thành từng câu với nhịp nghỉ tự nhiên (。 240ms, ？！ 300ms, … 480ms),
//   khoảng nghỉ giữa 2 lượt thoại tính theo nội dung (câu hỏi, đệm lời, ngập ngừng).
// - Giọng nào lỗi thì tạm loại 15 giây và tự chuyển sang giọng dự phòng;
//   có timeout chống treo khi trình duyệt không bắn sự kiện kết thúc.

import { parseFuri, plainText } from "./furi";
import ttsManifest from "./tts-manifest.json";

const TTS_MANIFEST = ttsManifest as Record<string, string>;
let activeAudio: HTMLAudioElement | null = null;

function stopActiveAudio() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    activeAudio = null;
  }
}

function playRecordedMp3(spoken: string, rate: number, my: number): Promise<boolean> {
  const hash = TTS_MANIFEST[spoken];
  if (!hash || typeof Audio === "undefined") return Promise.resolve(false);
  const base =
    typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : "./";
  const src = `${base}assets/tts/${hash}.mp3`;
  return new Promise((resolve) => {
    if (my !== seq) return resolve(true);
    const a = new Audio(src);
    a.playbackRate = Math.min(2, Math.max(0.5, rate));
    activeAudio = a;
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (activeAudio === a) activeAudio = null;
      resolve(ok);
    };
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    a.play().catch(() => finish(false));
  });
}

/* ------------------------------ Chọn giọng ------------------------------ */

export function voiceScore(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;
  // Giọng online Natural / Neural (Edge / Azure / Chrome Neural)
  if (/natural|neural/i.test(name)) score += 100;
  if (/online/i.test(name)) score += 80;
  // Giọng Nhật chất lượng cao
  if (/google\s*日本語/i.test(name)) score += 95;
  if (/nanami/i.test(name)) score += 90; // Microsoft Nanami — nữ, chất lượng cao
  if (/keita/i.test(name)) score += 85; // Microsoft Keita — nam, chất lượng cao
  if (/kyoko/i.test(name)) score += 80; // Apple Kyoko
  if (/otoya/i.test(name)) score += 75; // Apple Otoya
  // Giọng desktop đời cũ (Haruka/Ayumi/Sayaka/Ichiro/Naoki): chỉ là dự phòng
  if (/ayumi|haruka|sayaka|ichir[oo]|naoki/i.test(name)) score += 15;
  if (/premium|enhanced/i.test(name)) score += 60;
  if (v.lang === "ja-JP" || v.lang === "ja_JP") score += 20;
  return score;
}

export function friendlyVoiceName(v: SpeechSynthesisVoice): string {
  const name = v.name;
  if (/nanami/i.test(name)) return "Nanami (Nữ · Tự nhiên ⭐)";
  if (/keita/i.test(name)) return "Keita (Nam · Tự nhiên ⭐)";
  if (/google\s*日本語/i.test(name)) return "Google 日本語 (Tự nhiên ⭐)";
  if (/haruka/i.test(name)) return "Haruka (Nữ)";
  if (/ayumi/i.test(name)) return "Ayumi (Nữ)";
  if (/sayaka/i.test(name)) return "Sayaka (Nữ)";
  if (/ichiro/i.test(name)) return "Ichiro (Nam)";
  if (/kyoko/i.test(name)) return "Kyoko (Nữ · Enhanced)";
  if (/otoya/i.test(name)) return "Otoya (Nam)";
  const clean = name.replace(/\s*\(Japan\)/i, "").replace(/Microsoft\s+/i, "");
  if (/natural|online/i.test(name)) return `${clean} (Tự nhiên ⭐)`;
  return clean;
}

/** Danh sách giọng tiếng Nhật có trên máy, đã xếp giọng hay nhất lên đầu. */
export function japaneseVoices(): SpeechSynthesisVoice[] {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => /^ja/i.test(v.lang))
    .sort((a, b) => voiceScore(b) - voiceScore(a));
}

let preferredVoiceURI: string | null = null;

/** Đặt giọng đọc ưu tiên (vai A) theo voiceURI; null = tự chọn giọng hay nhất. */
export function setPreferredVoice(uri: string | null) {
  preferredVoiceURI = uri;
}

const VOICE_COOLDOWN_MS = 15_000;
const failedVoiceUntil = new Map<string, number>();

function pickVoiceForRole(role: "A" | "B"): SpeechSynthesisVoice | null {
  const all = japaneseVoices();
  if (all.length === 0) return null;
  const now = Date.now();
  const healthy = all.filter((v) => (failedVoiceUntil.get(v.voiceURI) ?? 0) <= now);
  const pool = healthy.length > 0 ? healthy : all;

  const voiceA = preferredVoiceURI
    ? (pool.find((v) => v.voiceURI === preferredVoiceURI) ?? pool[0]!)
    : pool[0]!;
  if (role === "A") return voiceA;
  // Vai B: chỉ dùng giọng thứ hai khi nó cũng là giọng chất lượng cao
  // (Natural/Google/Apple); không âm thầm rơi xuống giọng cũ khi đã có giọng tốt.
  const secondGood = pool.find((v) => v.voiceURI !== voiceA.voiceURI && voiceScore(v) >= 95);
  return secondGood ?? voiceA;
}

/* --------------------- Chuẩn hoá văn bản cho TTS --------------------- */

// Cách đọc bất quy tắc của số + trợ số từ: cách đọc thay cả cụm số lẫn trợ số từ.
const IRREGULAR_NUM_READINGS =
  /^(ひとり|ふたり|よにん|はたち|はつか|ついたち|ふつか|みっか|よっか|いつか|むいか|なのか|ようか|ここのか|とおか|じゅうよっか|にじゅうよっか|ひとつ|ふたつ|みっつ|よっつ|いつつ|むっつ|ななつ|やっつ|ここのつ|とお|よじ|しちじ|くじ|しがつ|しちがつ|くがつ|いちにち|にわりびき|さんわりびき|よんわりびき)$/;

// Kanji có nhiều cách đọc tuỳ ngữ cảnh: đưa kana cho TTS để khỏi đọc sai,
// các kanji còn lại giữ nguyên để TTS giữ đúng cao độ (pitch accent).
const AMBIGUOUS_KANJI_BASE = new Set([
  "何", "明日", "今日", "昨日", "一昨日", "今年", "方", "誰", "私", "僕", "彼", "彼女", "今",
  "一人", "二人", "一日", "二十歳", "二十才", "日本", "上手", "下手", "十分", "大人", "子供",
  "大変", "大切", "一番", "本当", "辛", "空", "開", "閉", "止", "下", "上", "入", "出",
  "行", "来", "通", "角", "表", "裏", "間", "中", "外", "家", "町", "街", "店", "風",
  "人気", "橋", "箸", "雨", "飴", "生", "生物", "大家", "都合", "具合", "工夫", "返事",
  "言葉", "声", "音", "体", "頭", "顔", "目", "手", "足", "首", "背", "歯", "力",
  "夢", "歌", "絵", "字", "名前", "苗字", "人", "月", "日", "才", "歳",
]);

/**
 * Biến văn bản có furigana dạng 漢字《かな》 thành dạng tự nhiên cho TTS:
 * giữ kanji để đúng cao độ, chỉ thay kana ở các chữ dễ đọc sai / số đếm đặc biệt.
 */
export function speechForm(text: string): string {
  return parseFuri(text)
    .map((s) => {
      if (!s.reading) return s.base;
      const cleanR = s.reading.replace(/[・／].*$/, "");
      if (/^[0-9０-９]/.test(s.base)) {
        return IRREGULAR_NUM_READINGS.test(cleanR) ? cleanR : s.base;
      }
      if (AMBIGUOUS_KANJI_BASE.has(s.base) || s.base.includes("何") || /[ァ-ヺ]/.test(cleanR)) {
        return cleanR;
      }
      return s.base;
    })
    .join("");
}

/** Dọn khoảng trắng / dấu câu sau khi đã ra dạng đọc, như speechText của repo. */
export function speechText(text: string): string {
  return speechForm(text)
    .replace(/[\s　]+/g, " ")
    // Bỏ khoảng trắng chạm vào chữ Nhật, dấu câu hoặc số; giữ khoảng trắng giữa các từ Latin.
    .replace(/([　-ヿ㐀-鿿＀-￯0-9、。！？…「」『』・〜～])\s+/g, "$1")
    .replace(/\s+([　-ヿ㐀-鿿＀-￯0-9、。！？…「」『』・〜～])/g, "$1")
    .replace(/…+/g, "…")
    .replace(/\.{3,}/g, "…")
    .replace(/…。/g, "…")
    .replace(/([。！？])、+/g, "$1")
    .replace(/^、+/, "")
    .trim();
}

/* --------------------- Cắt câu + nhịp nghỉ tự nhiên --------------------- */

export interface SpeechChunk {
  text: string;
  pauseAfterMs: number;
}

const SPEAKABLE_CHAR = /[ぁ-ゖァ-ヺー一-鿿々〆ヶA-Za-z0-9０-９]/;

/**
 * Cắt đoạn dài / nhiều câu tại ranh giới câu ở tầng ngoài cùng (bỏ qua dấu câu
 * trong ngoặc trích 「...」) để TTS có nhịp thở tự nhiên và không bị trình duyệt cắt ngang.
 */
export function splitSpeechChunks(spoken: string): SpeechChunk[] {
  const clean = spoken.trim();
  if (!clean) return [];

  const chunks: SpeechChunk[] = [];
  let buf = "";
  let quoteDepth = 0;

  const flush = (pauseAfterMs: number, replaceTrailingEllipsis = false) => {
    let text = buf.trim();
    buf = "";
    if (replaceTrailingEllipsis) {
      text = text.replace(/…+$/, "、").replace(/^、+/, "");
    }
    if (!text || !SPEAKABLE_CHAR.test(text)) return;
    chunks.push({ text, pauseAfterMs });
  };

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]!;
    buf += ch;

    if (ch === "「" || ch === "『" || ch === "（") {
      quoteDepth++;
      continue;
    }
    if (ch === "」" || ch === "』" || ch === "）") {
      if (quoteDepth > 0) quoteDepth--;
      const rest = clean.slice(i + 1).trimStart();
      const atBoundary = rest === "" || rest.startsWith("「") || rest.startsWith("『");
      if (quoteDepth === 0 && atBoundary && buf.length >= 2) {
        const prev = buf[buf.length - 2]!;
        if (prev === "？" || prev === "！" || prev === "!" || prev === "?") flush(300);
        else if (prev === "。") flush(240);
      }
      continue;
    }

    if (quoteDepth > 0) continue;

    if (ch === "…") {
      while (clean[i + 1] === "…") i++;
      flush(480, true);
      continue;
    }

    if (ch === "。" || ch === "！" || ch === "？" || ch === "!" || ch === "?") {
      while (i + 1 < clean.length && /[。！？!?」』]/.test(clean[i + 1]!)) {
        const nextCh = clean[++i]!;
        buf += nextCh;
        if ((nextCh === "」" || nextCh === "』") && quoteDepth > 0) quoteDepth--;
      }
      const pause = /[？?！!]/.test(buf.slice(-3)) ? 300 : 240;
      flush(pause);
    }
  }

  if (buf.trim()) flush(0);
  if (chunks.length > 0) chunks[chunks.length - 1]!.pauseAfterMs = 0;
  return chunks;
}

const AIZUCHI_RE =
  /^(はい|うん|ええ|そう|そっか|そうなんだ|そうなんですね|なるほど|まじで|マジで|へえ|あ[、！!]|えっ|ほんと|本当|わかりました|いいえ|いや[、]|じゃあ)/;
const HESITATION_START_RE = /^(あのう?|あの|えっと|えーと|うーん|そのう|なんか)[、。…\s]?/;

/** Khoảng nghỉ tự nhiên (ms) giữa 2 lượt thoại liên tiếp, tính theo nội dung. */
export function turnGapMs(prevRaw: string, nextRaw?: string, sameSpeaker = false): number {
  if (sameSpeaker) return 200;
  const strip = (s: string) => plainText(s).replace(/[\s　]/g, "").trim();

  const prev = strip(prevRaw);
  const next = nextRaw ? strip(nextRaw) : "";

  if (/[….]{1,3}$/.test(prev) || (next && HESITATION_START_RE.test(next))) return 520;
  if (next) {
    const coreNext = next.replace(/[。！？!?、,.]/g, "");
    if (coreNext.length > 0 && coreNext.length <= 14 && AIZUCHI_RE.test(next)) return 180;
  }
  if (/[？?][」』]?$/.test(prev)) return 340;
  return 300;
}

/* ------------------------------ Phát âm ------------------------------ */

let seq = 0;
let lastCut = 0; // thời điểm lần huỷ phát gần nhất

function cut(): boolean {
  const busy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  if (busy) lastCut = Date.now();
  window.speechSynthesis.cancel();
  return busy || Date.now() - lastCut < 120;
}

export function stopSpeak() {
  seq += 1;
  stopActiveAudio();
  if ("speechSynthesis" in window) cut();
}

function speakUtterance(
  spoken: string,
  my: number,
  waitAfterCut: boolean,
  opts: { role: "A" | "B"; rate: number },
): Promise<void> {
  return new Promise((resolve) => {
    if (my !== seq) return resolve();
    const u = new SpeechSynthesisUtterance(spoken);
    u.lang = "ja-JP";
    const v = pickVoiceForRole(opts.role);
    if (v) u.voice = v;
    u.rate = opts.rate;
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      resolve();
    };
    u.onend = done;
    u.onerror = (e) => {
      // Giọng có thể lỗi tạm thời (giọng online hết giờ / chưa tải dữ liệu):
      // loại giọng đó 15 giây và đọc lại bằng giọng dự phòng một lần.
      if (u.voice && my === seq && !["interrupted", "canceled"].includes(e.error)) {
        const failedURI = u.voice.voiceURI;
        failedVoiceUntil.set(failedURI, Date.now() + VOICE_COOLDOWN_MS);
        const fallbackVoice = pickVoiceForRole(opts.role);
        const again = new SpeechSynthesisUtterance(spoken);
        again.lang = "ja-JP";
        if (fallbackVoice && fallbackVoice.voiceURI !== failedURI) again.voice = fallbackVoice;
        again.rate = u.rate;
        again.onend = again.onerror = done;
        window.speechSynthesis.speak(again);
      } else done();
    };
    // Vài trình duyệt không bao giờ bắn onend (tab nền, thiếu giọng): đừng treo mãi.
    const guard = setTimeout(done, 2000 + (spoken.length * 350) / u.rate);
    // Chrome/Edge đôi khi nuốt utterance xếp ngay sau một lần cancel: chờ 60ms.
    if (waitAfterCut) setTimeout(() => (my === seq ? window.speechSynthesis.speak(u) : done()), 60);
    else window.speechSynthesis.speak(u);
  });
}

async function speakWithToken(
  text: string,
  rate: number,
  role: "A" | "B",
  my: number,
  wasBusy: boolean,
): Promise<void> {
  const spoken = speechText(text);
  if (!spoken) return;
  const playedRecorded = await playRecordedMp3(spoken, rate, my);
  if (playedRecorded || my !== seq || !("speechSynthesis" in window)) return;
  const chunks = splitSpeechChunks(spoken);
  const pauseScale = Math.min(1.25, Math.max(0.75, rate));

  for (let i = 0; i < chunks.length; i++) {
    if (my !== seq) return;
    const c = chunks[i]!;
    await speakUtterance(c.text, my, i === 0 && wasBusy, { role, rate });
    if (my !== seq) return;
    if (c.pauseAfterMs > 0) {
      const waitMs = Math.round(c.pauseAfterMs / pauseScale);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

/**
 * Đọc 1 đoạn (ưu tiên audio MP3 thu sẵn trong manifest; nếu chưa có thì rơi về
 * Web Speech API tự cắt câu + nhịp nghỉ tự nhiên).
 * opts.role: "A" (vai chính) / "B" (vai đối thoại, giọng thứ hai nếu có).
 */
export async function speak(
  text: string,
  rate = 1,
  opts: { role?: "A" | "B" } = {},
): Promise<void> {
  const my = ++seq;
  stopActiveAudio();
  const hasSynth = "speechSynthesis" in window;
  const busy = hasSynth ? cut() : false;
  if (hasSynth && window.speechSynthesis.paused) window.speechSynthesis.resume();
  await speakWithToken(text, rate, opts.role ?? "A", my, busy);
}

/** Đọc lần lượt nhiều đoạn, gọi onIndex mỗi khi bắt đầu 1 đoạn. */
export async function speakQueue(
  texts: string[],
  rate: number,
  onIndex: (index: number) => void,
  gapMs = 450,
): Promise<void> {
  const my = ++seq;
  stopActiveAudio();
  const hasSynth = "speechSynthesis" in window;
  const busy = hasSynth ? cut() : false;
  if (hasSynth && window.speechSynthesis.paused) window.speechSynthesis.resume();
  for (let i = 0; i < texts.length; i += 1) {
    if (my !== seq) return;
    onIndex(i);
    await speakWithToken(texts[i]!, rate, "A", my, i === 0 && busy);
    if (my !== seq) return;
    if (i < texts.length - 1 && gapMs > 0) {
      await new Promise((r) => setTimeout(r, gapMs));
    }
  }
}

/**
 * iPad/iPhone Safari chỉ cho phát âm bắt đầu trong một lần chạm: phát 1
 * utterance câm ở lần chạm đầu tiên để các lần phát sau (tự chạy, câu tiếp
 * của hội thoại) cũng được phép.
 */
export function unlockSpeechOnFirstTap(): () => void {
  if (!("speechSynthesis" in window)) return () => {};
  const events = ["touchend", "click"] as const;
  const unlock = () => {
    events.forEach((e) => document.removeEventListener(e, unlock));
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    window.speechSynthesis.speak(u);
  };
  events.forEach((e) => document.addEventListener(e, unlock));
  return () => events.forEach((e) => document.removeEventListener(e, unlock));
}

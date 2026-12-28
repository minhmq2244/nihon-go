import { parseFuri, plainText, type FuriSeg } from "./furi";
import type { LessonContent, VerbItem, VocabItem } from "./lessons";
import type { FilmLessonData } from "./dialogue-film/lessons-data";

export interface VocabIndexEntry {
  id: string;
  kind: "vocab" | "verb";
  jp: string;
  reading: string;
  vi: string;
  layer?: "core" | "n4" | "reference";
  pos?: "noun" | "adjective" | "adverb" | "phrase" | "verb";
  groupTitle?: string;
  verb?: VerbItem;
  patterns: string[];
}

export interface ReadingToken {
  kind: "text" | "vocab";
  segs: FuriSeg[];
  entry?: VocabIndexEntry;
}

export interface DialogueAppearance {
  lineIdx: number;
  jp: string;
  vi: string;
  speaker: "y" | "r";
  audio: string;
}

export interface ReadingAppearance {
  readingIdx: number;
  readingTitle: string;
  paragraphIdx: number;
  jp: string;
}

export interface VocabAppearanceList {
  dialogues: DialogueAppearance[];
  readings: ReadingAppearance[];
}

const HAS_KANJI_RE = /[\u4e00-\u9faf]/;
const ASCII_WORD_RE = /[A-Za-z0-9]/;

function cleanVocabVariants(raw: string): string[] {
  const out = new Set<string>();
  const base = plainText(raw).trim();
  if (!base) return [];

  for (const part of base.split(/[／/]/)) {
    const t = part.replace(/^〜|〜$/g, "").trim();
    if (!t) continue;
    // Variant keeping optional prefix inside (...) / （...）, e.g. お名前
    const kept = t.replace(/[（()）]/g, "").replace(/[。！？?!]+$/g, "").trim();
    if (kept) out.add(kept);
    // Variant removing (...) / （...）, e.g. （お）名前 -> 名前
    const stripped = t.replace(/[（(][^）)]*[）)]/g, "").replace(/[。！？?!]+$/g, "").trim();
    if (stripped) out.add(stripped);
  }
  return [...out];
}

function generateVerbForms(v: VerbItem): string[] {
  const forms = new Set<string>();
  const add = (s?: string) => {
    if (!s) return;
    const p = plainText(s).trim();
    if (p.length >= 2 || (p.length === 1 && HAS_KANJI_RE.test(p))) forms.add(p);
  };

  const dict = plainText(v.jp).trim();
  const masu = plainText(v.masu).trim();
  const te = plainText(v.te).trim();

  add(dict);
  add(masu);
  add(te);

  if (masu.endsWith("ます")) {
    const stem = masu.slice(0, -2);
    add(stem);
    add(stem + "ません");
    add(stem + "ました");
    add(stem + "ませんでした");
    add(stem + "たい");
    add(stem + "たくない");
    add(stem + "たいです");
    add(stem + "ましょう");
    add(stem + "ませんか");
    add(stem + "ながら");
  }

  if (te.endsWith("て") || te.endsWith("で")) {
    const ta = te.slice(0, -1) + (te.endsWith("て") ? "た" : "だ");
    add(ta);
    add(te + "います");
    add(te + "いる");
    add(te + "ください");
    add(te + "もいい");
    add(te + "は");
    add(te + "から");
    add(te + "みる");
    add(te + "みます");
    add(te + "おく");
    add(te + "おきます");
    add(te + "しまう");
    add(te + "しまいます");
    add(ta + "ら");
    add(ta + "り");
    add(ta + "ことがある");
  }

  if (dict.endsWith("する")) {
    const root = dict.slice(0, -2);
    add(root + "し");
    add(root + "した");
    add(root + "して");
    add(root + "しない");
    add(root + "しなかった");
    add(root + "しないです");
    add(root + "しています");
    add(root + "してください");
    add(root + "します");
    add(root + "しました");
    add(root + "しません");
    add(root + "できる");
    add(root + "できます");
    add(root + "をし");
    add(root + "をした");
    add(root + "をして");
    add(root + "をします");
    add(root + "をしました");
    add(root + "をする");
  } else if (v.group === "II" && dict.endsWith("る")) {
    const root = dict.slice(0, -1);
    add(root + "ない");
    add(root + "なかった");
    add(root + "られる");
    add(root + "られます");
    add(root + "よう");
  } else if (v.group === "I" && dict.length >= 2) {
    const root = dict.slice(0, -1);
    const last = dict[dict.length - 1]!;
    const aRow: Record<string, string> = {
      う: "わ", く: "か", ぐ: "が", す: "さ", つ: "た", ぬ: "な", ぶ: "ば", む: "ま", る: "ら",
    };
    const eRow: Record<string, string> = {
      う: "え", く: "け", ぐ: "げ", す: "せ", つ: "て", ぬ: "ね", ぶ: "べ", む: "め", る: "れ",
    };
    if (aRow[last]) {
      add(root + aRow[last] + "ない");
      add(root + aRow[last] + "なかった");
      add(root + aRow[last] + "なくて");
      add(root + aRow[last] + "ずに");
    }
    if (eRow[last]) {
      add(root + eRow[last] + "る");
      add(root + eRow[last] + "ば");
      add(root + eRow[last] + "ます");
    }
  }

  // Fallback with reading forms
  const rd = plainText(v.reading).trim();
  if (rd.length >= 2 && rd !== dict) forms.add(rd);

  return [...forms];
}

function generateVocabForms(item: VocabItem, pos: VocabIndexEntry["pos"]): string[] {
  const forms = new Set<string>();
  const rawVariants = cleanVocabVariants(item.jp);
  for (const v of rawVariants) {
    if (v.length >= 2 || (v.length === 1 && HAS_KANJI_RE.test(v))) {
      forms.add(v);
    }
    if (pos === "adjective" && v.endsWith("い") && v.length >= 2 && v !== "いい") {
      const stem = v.slice(0, -1);
      if (stem.length >= 1 && (HAS_KANJI_RE.test(stem) || stem.length >= 2)) {
        forms.add(stem + "く");
        forms.add(stem + "くない");
        forms.add(stem + "かった");
        forms.add(stem + "くなかった");
        forms.add(stem + "くて");
        forms.add(stem + "ければ");
        forms.add(stem + "そう");
      }
    }
  }
  const rd = plainText(item.reading).replace(/[（(][^）)]*[）)]/g, "").trim();
  if (rd && rd.length >= 2 && !rawVariants.includes(rd) && HAS_KANJI_RE.test(item.jp)) {
    // Only add reading variant when reading is >= 2 chars and differs from kanji
    if (rd.length >= 3) forms.add(rd);
  }
  return [...forms];
}

function inferPos(item: VocabItem, groupTitle: string): VocabIndexEntry["pos"] {
  if (item.pos) return item.pos;
  if (item.adjectiveType || item.category === "Tính từ") return "adjective";
  if (item.category === "Trạng từ") return "adverb";
  if (item.category === "Câu nói ngắn hay dùng" || groupTitle === "Câu cứu nguy" || groupTitle === "Nghe hiểu") {
    return "phrase";
  }
  return "noun";
}

interface CompiledMatcher {
  entries: VocabIndexEntry[];
  patternList: { pat: string; entry: VocabIndexEntry }[];
  byFirstChar: Map<string, { pat: string; entry: VocabIndexEntry }[]>;
}

const compiledIndexCache = new WeakMap<LessonContent, CompiledMatcher>();

export function buildLessonVocabIndex(lesson: LessonContent): VocabIndexEntry[] {
  return getCompiledMatcher(lesson).entries;
}

function getCompiledMatcher(lesson: LessonContent): CompiledMatcher {
  const cached = compiledIndexCache.get(lesson);
  if (cached) return cached;

  const entries: VocabIndexEntry[] = [];
  const patternList: { pat: string; entry: VocabIndexEntry }[] = [];

  for (const v of lesson.verbs) {
    const patterns = generateVerbForms(v);
    const entry: VocabIndexEntry = {
      id: v.id,
      kind: "verb",
      jp: v.jp,
      reading: v.reading,
      vi: v.vi,
      layer: "core",
      pos: "verb",
      verb: v,
      patterns,
    };
    entries.push(entry);
    for (const pat of patterns) {
      patternList.push({ pat, entry });
    }
  }

  for (const g of lesson.vocabGroups) {
    for (const item of g.items) {
      const pos = inferPos(item, g.title);
      const patterns = generateVocabForms(item, pos);
      const entry: VocabIndexEntry = {
        id: item.id,
        kind: "vocab",
        jp: item.jp,
        reading: item.reading,
        vi: item.vi,
        layer: item.layer ?? "core",
        pos,
        groupTitle: g.title,
        patterns,
      };
      entries.push(entry);
      for (const pat of patterns) {
        patternList.push({ pat, entry });
      }
    }
  }

  // Sort longest match first; prefer core over reference, verb over vocab on tie
  patternList.sort((a, b) => {
    if (b.pat.length !== a.pat.length) return b.pat.length - a.pat.length;
    const rank = (e: VocabIndexEntry) =>
      (e.layer !== "reference" ? 2 : 0) + (e.kind === "verb" ? 1 : 0);
    return rank(b.entry) - rank(a.entry);
  });

  const byFirstChar = new Map<string, { pat: string; entry: VocabIndexEntry }[]>();
  for (const item of patternList) {
    const ch = item.pat[0];
    if (!ch) continue;
    const arr = byFirstChar.get(ch) ?? [];
    arr.push(item);
    byFirstChar.set(ch, arr);
  }

  const compiled = { entries, patternList, byFirstChar };
  compiledIndexCache.set(lesson, compiled);
  return compiled;
}

/**
 * Chuyển HTML `<ruby>漢字<rt>かんじ</rt></ruby>` (như trong dữ liệu Hội thoại `line.h`)
 * về định dạng chuẩn `漢字《かんじ》` và loại bỏ thẻ HTML dư thừa.
 */
export function htmlRubyToFuri(input: string): string {
  if (!input.includes("<")) return input;
  return input
    .replace(/<rp>[^<]*<\/rp>/gi, "")
    .replace(/<ruby\b[^>]*>\s*([^<]+?)\s*<rt\b[^>]*>\s*([^<]+?)\s*<\/rt>\s*<\/ruby>/gi, "$1《$2》")
    .replace(/<[^>]+>/g, "");
}

/**
 * Tách một chuỗi có furigana (`漢字《かんじ》` hoặc `<ruby>`) thành các token giữ nguyên `<ruby>`
 * tại từng ký tự, cho phép bấm từng từ vựng/động từ đã học trong đoạn văn.
 */
export function tokenizeFuriWithVocab(furiText: string, lesson: LessonContent): ReadingToken[] {
  const { byFirstChar } = getCompiledMatcher(lesson);
  const segs = parseFuri(htmlRubyToFuri(furiText));

  let plain = "";
  const charMeta: { segIdx: number; offsetInSeg: number }[] = [];
  segs.forEach((seg, segIdx) => {
    for (let k = 0; k < seg.base.length; k++) {
      plain += seg.base[k]!;
      charMeta.push({ segIdx, offsetInSeg: k });
    }
  });

  const sliceSegs = (start: number, end: number): FuriSeg[] => {
    const out: FuriSeg[] = [];
    let i = start;
    while (i < end) {
      const meta = charMeta[i]!;
      const seg = segs[meta.segIdx]!;
      // Find how far inside this segment we stay
      let segEnd = i + 1;
      while (segEnd < end && charMeta[segEnd]!.segIdx === meta.segIdx) {
        segEnd++;
      }
      const subText = plain.slice(i, segEnd);
      const isFullSeg = meta.offsetInSeg === 0 && subText.length === seg.base.length;
      out.push({
        base: subText,
        reading: isFullSeg ? seg.reading : undefined,
      });
      i = segEnd;
    }
    return out;
  };

  const tokens: ReadingToken[] = [];
  let cursor = 0;
  let plainStart = 0;

  while (cursor < plain.length) {
    const ch = plain[cursor]!;
    const candidates = byFirstChar.get(ch);
    let matched: { pat: string; entry: VocabIndexEntry } | null = null;

    if (candidates) {
      for (const cand of candidates) {
        const len = cand.pat.length;
        if (cursor + len > plain.length) continue;
        if (!plain.startsWith(cand.pat, cursor)) continue;

        // Boundary check for ASCII tokens so "ATM" won't match inside a word
        if (ASCII_WORD_RE.test(cand.pat[0]!) && cursor > 0 && ASCII_WORD_RE.test(plain[cursor - 1]!)) {
          continue;
        }
        if (
          ASCII_WORD_RE.test(cand.pat[len - 1]!) &&
          cursor + len < plain.length &&
          ASCII_WORD_RE.test(plain[cursor + len]!)
        ) {
          continue;
        }

        // Do not split inside a multi-kanji furigana segment if avoidable
        const startMeta = charMeta[cursor]!;
        const endMeta = charMeta[cursor + len - 1]!;
        if (segs[startMeta.segIdx]?.reading && startMeta.offsetInSeg !== 0) continue;
        if (
          segs[endMeta.segIdx]?.reading &&
          endMeta.offsetInSeg + 1 !== segs[endMeta.segIdx]!.base.length
        ) {
          continue;
        }

        matched = cand;
        break;
      }
    }

    if (matched) {
      if (cursor > plainStart) {
        tokens.push({ kind: "text", segs: sliceSegs(plainStart, cursor) });
      }
      tokens.push({
        kind: "vocab",
        segs: sliceSegs(cursor, cursor + matched.pat.length),
        entry: matched.entry,
      });
      cursor += matched.pat.length;
      plainStart = cursor;
    } else {
      cursor += 1;
    }
  }

  if (plainStart < plain.length) {
    tokens.push({ kind: "text", segs: sliceSegs(plainStart, plain.length) });
  }

  return tokens;
}

const appearanceCache = new WeakMap<LessonContent, Map<string, VocabAppearanceList>>();

/**
 * Lập chỉ mục các câu Hội thoại và Bài đọc hiểu có chứa từng từ vựng/động từ của bài.
 */
export function getLessonAppearanceMap(
  lesson: LessonContent,
  filmLesson?: FilmLessonData,
): Map<string, VocabAppearanceList> {
  const cached = appearanceCache.get(lesson);
  if (cached) return cached;

  const map = new Map<string, VocabAppearanceList>();
  const ensure = (id: string): VocabAppearanceList => {
    let cur = map.get(id);
    if (!cur) {
      cur = { dialogues: [], readings: [] };
      map.set(id, cur);
    }
    return cur;
  };

  if (filmLesson) {
    filmLesson.lines.forEach((line, lineIdx) => {
      const jpWithFuri = htmlRubyToFuri(line.h || line.jp);
      const linePlain = plainText(jpWithFuri);
      const lineCompact = linePlain.replace(/[\s　]/g, "");
      const seen = new Set<string>();
      for (const tok of tokenizeFuriWithVocab(jpWithFuri, lesson)) {
        if (tok.kind === "vocab" && tok.entry && !seen.has(tok.entry.id)) {
          seen.add(tok.entry.id);
          ensure(tok.entry.id).dialogues.push({
            lineIdx,
            jp: jpWithFuri,
            vi: line.vi,
            speaker: line.w,
            audio: line.audio,
          });
        }
      }
      // Check whole phrase / spaced sentence entries too
      for (const entry of getCompiledMatcher(lesson).entries) {
        if (seen.has(entry.id)) continue;
        if (entry.patterns.some((p) => {
          const pc = p.replace(/[\s　]/g, "");
          return pc.length >= 2 && (linePlain.includes(p) || lineCompact.includes(pc));
        })) {
          seen.add(entry.id);
          ensure(entry.id).dialogues.push({
            lineIdx,
            jp: jpWithFuri,
            vi: line.vi,
            speaker: line.w,
            audio: line.audio,
          });
        }
      }
    });
  }

  const readings = lesson.readings?.length ? lesson.readings : [lesson.reading];
  readings.forEach((r, readingIdx) => {
    r.paragraphs.forEach((p, paragraphIdx) => {
      const pPlain = plainText(p);
      const pCompact = pPlain.replace(/[\s　]/g, "");
      const seen = new Set<string>();
      for (const tok of tokenizeFuriWithVocab(p, lesson)) {
        if (tok.kind === "vocab" && tok.entry && !seen.has(tok.entry.id)) {
          seen.add(tok.entry.id);
          ensure(tok.entry.id).readings.push({
            readingIdx,
            readingTitle: r.title,
            paragraphIdx,
            jp: p,
          });
        }
      }
      for (const entry of getCompiledMatcher(lesson).entries) {
        if (seen.has(entry.id)) continue;
        if (entry.patterns.some((pat) => {
          const pc = pat.replace(/[\s　]/g, "");
          return pc.length >= 2 && (pPlain.includes(pat) || pCompact.includes(pc));
        })) {
          seen.add(entry.id);
          ensure(entry.id).readings.push({
            readingIdx,
            readingTitle: r.title,
            paragraphIdx,
            jp: p,
          });
        }
      }
    });
  });

  appearanceCache.set(lesson, map);
  return map;
}

/**
 * Tìm các từ vựng/động từ của bài xuất hiện trong 1 cụm hội thoại (dùng cho `.dlg-explain`).
 */
export function findVocabEntriesInChunk(chunkPlain: string, lesson: LessonContent): VocabIndexEntry[] {
  const seen = new Set<string>();
  const out: VocabIndexEntry[] = [];
  for (const tok of tokenizeFuriWithVocab(chunkPlain, lesson)) {
    if (tok.kind === "vocab" && tok.entry && !seen.has(tok.entry.id)) {
      seen.add(tok.entry.id);
      out.push(tok.entry);
    }
  }
  return out;
}

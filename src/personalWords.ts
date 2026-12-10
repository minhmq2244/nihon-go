// personalWords.ts — Sổ từ của tôi, bản localStorage (không server)
// Chuẩn import: NIHONGO_WORDS_v1
//   JSON array, mỗi từ: jp, reading, vi, exampleJp, exampleVi, source, note
//   Chỉ jp và vi là bắt buộc, các trường còn lại thiếu thì = "".
// Key lưu trữ mới: "nihongo16-personal-words"
// Các key cũ giữ nguyên: nihongo16-marks, nihongo16-furigana,
// nihongo16-best-quiz, bai1-theme.

export const PERSONAL_WORDS_KEY = "nihongo16-personal-words";

// SRS: Đã nhớ dời xa dần, Chưa nhớ về mai.
export const SRS_INTERVALS_DAYS = [2, 5, 12, 30, 60] as const;
export const DAY_MS = 24 * 60 * 60 * 1000;

export type PersonalWordStatus = "known" | "unknown" | null;

export interface PersonalWord {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  exampleJp: string;
  exampleVi: string;
  source: string;
  note: string;
  createdAt: number; // ms epoch — dùng để gom theo ngày thêm
  reviewCount: number; // số lần bấm Đã nhớ liên tiếp
  dueAt: number; // ms epoch — đến hạn ôn lúc nào
  status: PersonalWordStatus;
}

export interface PersonalWordInput {
  jp: string;
  reading?: string;
  vi: string;
  exampleJp?: string;
  exampleVi?: string;
  source?: string;
  note?: string;
}

export function uid(): string {
  return (
    "pw-" +
    Date.now().toString(36) +
    "-" +
    Math.random().toString(36).slice(2, 8)
  );
}

export function normalizeJp(s: string): string {
  // Bỏ furigana dạng 学校《がっこう》, bỏ khoảng trắng.
  return (s || "").replace(/《[^》]*》/g, "").replace(/\s+/g, "").trim();
}

export function plainJp(s: string): string {
  return normalizeJp(s);
}

/** Hạn ôn tiếp theo sau n lần Đã nhớ liên tiếp. */
export function nextDueAt(reviewCount: number, fromMs: number): number {
  const idx = Math.min(
    Math.max(reviewCount - 1, 0),
    SRS_INTERVALS_DAYS.length - 1,
  );
  return fromMs + SRS_INTERVALS_DAYS[idx] * DAY_MS;
}

export function makeWord(input: PersonalWordInput, now = Date.now()): PersonalWord {
  return {
    id: uid(),
    jp: (input.jp || "").trim(),
    reading: (input.reading || "").trim(),
    vi: (input.vi || "").trim(),
    exampleJp: (input.exampleJp || "").trim(),
    exampleVi: (input.exampleVi || "").trim(),
    source: (input.source || "").trim(),
    note: (input.note || "").trim(),
    createdAt: now,
    reviewCount: 0,
    dueAt: now, // từ mới: đến hạn ôn ngay
    status: null,
  };
}

/** Đánh dấu Đã nhớ: reviewCount +1, dời hạn 2 → 5 → 12 → 30 → 60 ngày. */
export function markKnown(word: PersonalWord, now = Date.now()): PersonalWord {
  const reviewCount = word.reviewCount + 1;
  return { ...word, status: "known", reviewCount, dueAt: nextDueAt(reviewCount, now) };
}

/** Đánh dấu Chưa nhớ: về 0, mai ôn lại. */
export function markUnknown(word: PersonalWord, now = Date.now()): PersonalWord {
  return { ...word, status: "unknown", reviewCount: 0, dueAt: now + DAY_MS };
}

export function isDue(word: PersonalWord, now = Date.now()): boolean {
  return word.dueAt <= now;
}

export function dueToday(words: PersonalWord[], now = Date.now()): PersonalWord[] {
  return words.filter((w) => isDue(w, now));
}

// ---------------------------------------------------------------------------
// localStorage
// ---------------------------------------------------------------------------

export function loadPersonalWords(): PersonalWord[] {
  try {
    const raw = localStorage.getItem(PERSONAL_WORDS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as PersonalWord[];
    if (!Array.isArray(arr)) return [];
    return arr.filter((w) => w && typeof w.jp === "string" && typeof w.vi === "string");
  } catch {
    return [];
  }
}

export function savePersonalWords(words: PersonalWord[]): void {
  try {
    localStorage.setItem(PERSONAL_WORDS_KEY, JSON.stringify(words));
  } catch {
    // localStorage đầy / bị chặn: không làm crash app.
  }
}

// ---------------------------------------------------------------------------
// Đối chiếu với Bài 1–16 (kể cả thể ます/て của động từ)
// ---------------------------------------------------------------------------

export interface LessonLike {
  no?: number;
  id?: string;
  titleVi?: string;
  title?: string;
  vocabGroups?: Array<{ items?: Array<{ jp?: string }> }>;
  verbs?: Array<{ jp?: string; masu?: string; te?: string }>;
  kanji?: Array<{ compounds?: Array<{ jp?: string }> }>;
  allWords?: Array<{ jp?: string }>;
}

export interface LessonMatch {
  lessonNo: number;
  lessonTitle: string;
}

/** Index: chữ Nhật đã chuẩn hóa -> bài đầu tiên chứa nó. */
export function buildLessonIndex(
  lessons: LessonLike[],
): Map<string, LessonMatch> {
  const map = new Map<string, LessonMatch>();
  const add = (raw: string | undefined, lessonNo: number, title: string) => {
    const key = normalizeJp(raw || "");
    if (key && !map.has(key)) map.set(key, { lessonNo, lessonTitle: title });
  };
  lessons.forEach((lesson, i) => {
    const no = lesson.no ?? i + 1;
    const title = lesson.titleVi || lesson.title || `Bài ${no}`;
    (lesson.vocabGroups || []).forEach((g) =>
      (g.items || []).forEach((it) => add(it.jp, no, title)),
    );
    (lesson.verbs || []).forEach((v) => {
      add(v.jp, no, title);
      add(v.masu, no, title); // thể ます
      add(v.te, no, title); // thể て
    });
    (lesson.kanji || []).forEach((k) =>
      (k.compounds || []).forEach((c) => add(c.jp, no, title)),
    );
    (lesson.allWords || []).forEach((w) => add(w.jp, no, title));
  });
  return map;
}

export function findLessonForWord(
  word: PersonalWord | PersonalWordInput,
  index: Map<string, LessonMatch>,
): LessonMatch | null {
  return index.get(normalizeJp(word.jp)) ?? null;
}

// ---------------------------------------------------------------------------
// Gom theo ngày thêm (tính theo giờ địa phương, qua 00h là sang ngày mới)
// ---------------------------------------------------------------------------

export function dayKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function dayLabel(ms: number, now = Date.now()): string {
  const d = new Date(ms);
  const label = `Ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  const today = dayKey(now);
  const yesterday = dayKey(now - DAY_MS);
  if (dayKey(ms) === today) return `${label} · Hôm nay`;
  if (dayKey(ms) === yesterday) return `${label} · Hôm qua`;
  return label;
}

export function timeLabel(ms: number): string {
  const d = new Date(ms);
  return `Thêm lúc ${String(d.getHours()).padStart(2, "0")}:${String(
    d.getMinutes(),
  ).padStart(2, "0")}`;
}

export interface DayGroup {
  key: string;
  label: string;
  words: PersonalWord[];
  total: number;
  known: number;
  unknown: number;
  due: number;
}

export function groupWordsByDay(
  words: PersonalWord[],
  now = Date.now(),
): DayGroup[] {
  const map = new Map<string, PersonalWord[]>();
  words.forEach((w) => {
    const k = dayKey(w.createdAt);
    const list = map.get(k) || [];
    list.push(w);
    map.set(k, list);
  });
  // Ngày mới lên trên; trong ngày mới thêm lên trên.
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, list]) => {
      const sorted = [...list].sort((a, b) => b.createdAt - a.createdAt);
      return {
        key,
        label: dayLabel(sorted[0].createdAt, now),
        words: sorted,
        total: sorted.length,
        known: sorted.filter((w) => w.status === "known").length,
        unknown: sorted.filter((w) => w.status === "unknown").length,
        due: sorted.filter((w) => isDue(w, now)).length,
      };
    });
}

// ---------------------------------------------------------------------------
// Import NIHONGO_WORDS_v1 — JSON + CSV, xem trước, báo mới/trùng/lỗi
// ---------------------------------------------------------------------------

export interface ImportRow {
  input: PersonalWordInput;
  status: "new" | "duplicate-notebook" | "duplicate-file" | "error";
  error?: string;
}

export interface ImportPreview {
  rows: ImportRow[];
  newCount: number;
  duplicateCount: number;
  errorCount: number;
}

function cleanInput(raw: unknown): PersonalWordInput | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    jp: str(o.jp).trim(),
    reading: str(o.reading).trim(),
    vi: str(o.vi).trim(),
    exampleJp: str(o.exampleJp).trim(),
    exampleVi: str(o.exampleVi).trim(),
    source: str(o.source).trim(),
    note: str(o.note).trim(),
  };
}

function validate(
  input: PersonalWordInput,
  existingKeys: Set<string>,
  seenKeys: Set<string>,
): ImportRow {
  if (!input.jp || !input.vi) {
    return {
      input,
      status: "error",
      error: !input.jp ? "Thiếu jp" : "Thiếu vi",
    };
  }
  const key = normalizeJp(input.jp);
  if (existingKeys.has(key))
    return { input, status: "duplicate-notebook" };
  if (seenKeys.has(key)) return { input, status: "duplicate-file" };
  seenKeys.add(key);
  return { input, status: "new" };
}

function stripCodeFence(text: string): string {
  let t = text.trim();
  // Bỏ ```json ... ``` và chữ thừa quanh khối JSON.
  const fence = t.match(/```(?:json|csv)?\s*([\s\S]*?)```/);
  if (fence) t = fence[1].trim();
  if (!t.startsWith("[") && !t.startsWith("{")) {
    const start = t.indexOf("[");
    const end = t.lastIndexOf("]");
    if (start >= 0 && end > start) t = t.slice(start, end + 1);
  }
  return t;
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else inQuotes = false;
      } else cur += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

function parseCsv(text: string): PersonalWordInput[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const header = parseCsvLine(lines[0]).map((h) => h.trim());
  const idx = (name: string) => header.indexOf(name);
  return lines.slice(1).map((line) => {
    const cells = parseCsvLine(line);
    const get = (name: string) => cells[idx(name)] || "";
    return cleanInput({
      jp: get("jp"),
      reading: get("reading"),
      vi: get("vi"),
      exampleJp: get("exampleJp"),
      exampleVi: get("exampleVi"),
      source: get("source"),
      note: get("note"),
    }) as PersonalWordInput;
  });
}

export function previewImport(
  text: string,
  existingWords: PersonalWord[],
): ImportPreview {
  const existingKeys = new Set(existingWords.map((w) => normalizeJp(w.jp)));
  const seenKeys = new Set<string>();
  let inputs: PersonalWordInput[] = [];
  const cleaned = stripCodeFence(text);
  try {
    const parsed: unknown = JSON.parse(cleaned);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    inputs = arr
      .map((x) => cleanInput(x))
      .filter((x): x is PersonalWordInput => x !== null);
  } catch {
    // Không phải JSON -> thử CSV (header jp,reading,vi,...).
    if (/^jp\s*,/i.test(text.trim())) inputs = parseCsv(text);
    else inputs = [];
  }
  const rows = inputs.map((input) => validate(input, existingKeys, seenKeys));
  return {
    rows,
    newCount: rows.filter((r) => r.status === "new").length,
    duplicateCount: rows.filter((r) => r.status !== "new" && r.status !== "error").length,
    errorCount: rows.filter((r) => r.status === "error").length,
  };
}

/** Chỉ lấy các dòng "new" trong preview để import thật. */
export function importNewWords(
  preview: ImportPreview,
  now = Date.now(),
): PersonalWord[] {
  return preview.rows
    .filter((r) => r.status === "new")
    .map((r) => makeWord(r.input, now));
}

/** Xuất sổ ra JSON đúng chuẩn NIHONGO_WORDS_v1 để sao lưu. */
export function exportWordsJson(words: PersonalWord[]): string {
  const arr = words.map((w) => ({
    jp: w.jp,
    reading: w.reading,
    vi: w.vi,
    exampleJp: w.exampleJp,
    exampleVi: w.exampleVi,
    source: w.source,
    note: w.note,
  }));
  return JSON.stringify(arr, null, 2);
}

export const IMPORT_TEMPLATE_JSON = `[
  {
    "jp": "懐かしい",
    "reading": "なつかしい",
    "vi": "nhớ nhung, hoài niệm",
    "exampleJp": "昔の写真を見ると懐かしい気持ちになる。",
    "exampleVi": "Nhìn ảnh cũ, tôi thấy nhớ nhung.",
    "source": "Clip YouTube: ...",
    "note": ""
  }
]`;

export const IMPORT_TEMPLATE_CSV =
  "jp,reading,vi,exampleJp,exampleVi,source,note\n" +
  "懐かしい,なつかしい,\"nhớ nhung, hoài niệm\",昔の写真を見ると懐かしい気持ちになる。,Nhìn ảnh cũ tôi thấy nhớ nhung.,Clip YouTube: ...,";

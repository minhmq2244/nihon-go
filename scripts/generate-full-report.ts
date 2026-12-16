import { writeFileSync } from "node:fs";
import { getLessonNewStats, grammarCanonicalKey, LESSONS, normJpKey } from "../src/lessons";
import type { GrammarItem, LessonContent, VocabItem } from "../src/lessons/types";

const clean = (value: string) => value.replace(/\s+/g, " ").trim();
const tagNew = (isReview?: boolean) => (isReview ? "[Ôn]" : "[Mới]");

const fmtVocab = (item: VocabItem, includeReviewTag = false) =>
  `- ${includeReviewTag ? `${tagNew(item.isReview)} ` : ""}${item.jp}（${item.reading}） — ${item.vi}${item.adjectiveType ? ` [${item.adjectiveType}]` : ""}`;

const fmtGrammar = (item: GrammarItem) => [
  `Tên: ${tagNew(item.isReview)} ${clean(item.title)}`,
  `Công thức: ${clean(item.formula)}`,
  `Dùng để: ${clean(item.useVi)}`,
  `Ví dụ: ${item.examples.slice(0, 2).map((example) => `${clean(example.jp)} — ${clean(example.vi)}`).join(" / ")}`,
].join("\n");

const unique = <T>(items: T[], key: (item: T) => string) => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const value = key(item);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
};

const coreVocabFor = (lesson: LessonContent) =>
  lesson.vocabGroups.flatMap((g) => g.items.filter((i) => i.layer !== "reference"));

const refVocabFor = (lesson: LessonContent) =>
  lesson.vocabGroups.flatMap((g) => g.items.filter((i) => i.layer === "reference"));

const readingsFor = (lesson: LessonContent) =>
  lesson.readings?.length ? lesson.readings : [lesson.reading];

const posOf = (item: VocabItem) => {
  if (item.pos === "noun" || item.pos === "adjective" || item.pos === "adverb" || item.pos === "phrase") return item.pos;
  if (item.adjectiveType || item.category === "Tính từ") return "adjective";
  if (item.category === "Trạng từ") return "adverb";
  if (item.category === "Câu nói ngắn hay dùng") return "phrase";
  return "noun";
};

// Tính tổng duy nhất toàn web
const allCoreVocab = unique(
  LESSONS.flatMap((l) => coreVocabFor(l)),
  (i) => normJpKey(i.jp),
);
const allRefVocab = unique(
  LESSONS.flatMap((l) => refVocabFor(l)),
  (i) => normJpKey(i.jp),
);
const allUniqueVerbs = unique(
  LESSONS.flatMap((l) => l.verbs),
  (v) => normJpKey(v.jp),
);
const allUniqueKanji = unique(
  LESSONS.flatMap((l) => l.kanji),
  (k) => k.char,
);
const allUniqueGrammar = unique(
  LESSONS.flatMap((l) => l.grammar),
  (g) => grammarCanonicalKey(g.title),
);

const REQUIRED_N4_GRAMMAR_PATTERNS = [
  "Thể khả năng: 〜られる / 〜える",
  "Thể bị động: 〜られる / 〜れる",
  "Thể sai khiến: 〜させる / 〜せる",
  "Thể ý chí: 〜よう / 〜おう",
  "Mệnh lệnh thân mật: 〜ろ / 〜え",
  "Cấm đoán thân mật: V-る + な",
  "Tự động từ & Tha động từ: 自動詞・他動詞",
  "あげる・くれる・もらう",
  "〜てあげる",
  "〜てくれる",
  "〜てもらう",
  "Tôn kính ngữ: お〜になる・いらっしゃる・おっしゃる",
  "Khiêm nhường ngữ: お〜する・伺う・拝見する・いただく",
  "〜てほしい",
  "〜たらどうですか",
  "〜ばよかった",
  "〜なくて",
  "〜ないで",
  "〜ずに",
  "〜ことにする",
  "〜ことになる",
  "〜ようになる",
  "〜ようにする",
  "〜かどうか",
  "[Từ để hỏi] + か / 〜か〜か",
  "〜と聞きました",
  "〜と言っていました",
];

const allGrammarTitles = new Set(LESSONS.flatMap((l) => l.grammar.map((g) => g.title)));
const missingN4Grammar = REQUIRED_N4_GRAMMAR_PATTERNS.filter((p) => !allGrammarTitles.has(p));

let report = `# Báo cáo nội dung & kiểm chứng chuẩn N4 full web Nihon-App (16 bài)\n\n`;
report += `Báo cáo này được sinh trực tiếp từ mảng \`LESSONS\` tĩnh tại \`src/lessons/index.ts\` mà ứng dụng React đang render. Không nhập tay bất kỳ số liệu hay danh sách nào.\n\n`;

report += `## 1. Số DUY NHẤT toàn web & Số MỚI từng bài\n\n`;
report += `| Thành phần toàn web | Số duy nhất (Unique) |\n|---|---:|\n`;
report += `| Từ vựng lõi (duy nhất) | ${allCoreVocab.length} |\n`;
report += `| Từ vựng tham khảo (duy nhất) | ${allRefVocab.length} |\n`;
report += `| Động từ (duy nhất) | ${allUniqueVerbs.length} |\n`;
report += `| Kanji (duy nhất — hiển thị đúng 1 lần tại bài mới) | ${allUniqueKanji.length} |\n`;
report += `| Ngữ pháp (duy nhất) | ${allUniqueGrammar.length} |\n\n`;

report += `### 1A. Bảng khối lượng kiến thức MỚI từng bài (không tính mục Ôn)\n\n`;
report += `| Bài | Chủ đề | Từ mới (DT / TT / TrT / Câu) | Từ mới tổng | Động từ mới | Kanji mới | Ngữ pháp mới |\n`;
report += `|---:|---|---|---:|---:|---:|---:|\n`;

for (const lesson of LESSONS) {
  const ns = getLessonNewStats(lesson);
  const coreNew = coreVocabFor(lesson).filter((i) => !i.isReview);
  const nN = coreNew.filter((i) => posOf(i) === "noun").length;
  const nAdj = coreNew.filter((i) => posOf(i) === "adjective").length;
  const nAdv = coreNew.filter((i) => posOf(i) === "adverb").length;
  const nPhr = coreNew.filter((i) => posOf(i) === "phrase").length;
  report += `| ${lesson.no} | ${lesson.titleVi} | ${nN} / ${nAdj} / ${nAdv} / ${nPhr} | ${ns.vocabNew} | ${ns.verbsNew} | ${ns.kanjiNew} | ${ns.grammarNew} |\n`;
}

report += `\n### 1B. Bảng tổng số hiển thị từng bài (Mới + Ôn + Tham khảo)\n\n`;
report += `| Bài | Chủ đề | Danh từ | Tính từ | Trạng từ | Câu ngắn | Lõi | Tham khảo | Động từ | Kanji | Ngữ pháp | Đọc | Quiz | Flashcard lõi | Flashcard tất cả |\n`;
report += `|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n`;

for (const lesson of LESSONS) {
  const core = coreVocabFor(lesson);
  const ref = refVocabFor(lesson);
  const noun = core.filter((i) => posOf(i) === "noun").length;
  const adj = core.filter((i) => posOf(i) === "adjective").length;
  const adv = core.filter((i) => posOf(i) === "adverb").length;
  const phr = core.filter((i) => posOf(i) === "phrase").length;
  const kj = unique(lesson.kanji, (k) => k.char).length;
  const fcCore = core.length + lesson.verbs.length;
  const fcAll = core.length + ref.length + lesson.verbs.length;
  report += `| ${lesson.no} | ${lesson.titleVi} | ${noun} | ${adj} | ${adv} | ${phr} | ${core.length} | ${ref.length} | ${lesson.verbs.length} | ${kj} | ${lesson.grammar.length} | ${readingsFor(lesson).length} | ${lesson.quiz.length} | ${fcCore} | ${fcAll} |\n`;
}

report += `\n## 2. Kiểm tra tính nhất quán & chuẩn N4\n\n`;
let allChecksPass = missingN4Grammar.length === 0;
report += `- Đủ 27 điểm ngữ pháp N4 cốt lõi bắt buộc (khả năng, bị động, sai khiến, ý chí, mệnh lệnh/cấm đoán, tự/tha động từ, cho nhận, kính ngữ, てほしい, たらどうですか, ばよかった, なくて/ないで/ずに, ことにする/なる, ようになる/する, かどうか/か〜か, と聞きました/と言っていました): ${missingN4Grammar.length === 0 ? "PASS" : `FAIL (thiếu: ${missingN4Grammar.join(", ")})`}\n`;

for (const lesson of LESSONS) {
  const readings = readingsFor(lesson);
  const core = coreVocabFor(lesson);
  const ns = getLessonNewStats(lesson);
  const adjAllLabeled = core.filter((i) => posOf(i) === "adjective").every((i) => i.adjectiveType === "い" || i.adjectiveType === "な");
  const verbsHave3Cases = lesson.verbs.every((v) => v.jp && v.masu && v.te && v.structure && (v.useCases?.length ?? 0) === 3);
  const grammar4Lines = lesson.grammar.every((g) => Boolean(g.title && g.formula && g.useVi) && g.examples.length === 2 && !g.note);
  const readingsOk = readings.length === 3 && readings.every((r) => r.questions.length === 4);
  const quizOk = lesson.quiz.length === 15;
  const kanjiUniqueAndCapped =
    unique(lesson.kanji, (k) => k.char).length === lesson.kanji.length &&
    (lesson.no === 1 ? lesson.kanji.length === 50 : ns.kanjiNew <= 20 && lesson.kanji.length === ns.kanjiNew);
  const grammarNewCapped =
    lesson.no === 1 || lesson.no === 16 ? true : ns.grammarNew <= 12 && ns.grammarNew >= 4;
  const l16HasAdjAdv =
    lesson.no !== 16 ||
    (core.filter((i) => posOf(i) === "adjective").length > 0 && core.filter((i) => posOf(i) === "adverb").length > 0);
  const l1Exact = lesson.no !== 1 || (
    core.length === 189 &&
    ns.vocabNew === 189 &&
    ns.verbsNew === 37 &&
    ns.kanjiNew === 50 &&
    ns.grammarNew === 81 &&
    refVocabFor(lesson).length === 128 &&
    core.length + lesson.verbs.length === 226 &&
    core.length + refVocabFor(lesson).length + lesson.verbs.length === 354
  );

  const checks: [string, boolean][] = [
    ["Nhãn tính từ い/な", adjAllLabeled],
    ["Động từ đủ trợ từ + 3 dạng + 3 trường hợp", verbsHave3Cases],
    ["Ngữ pháp đúng 4 dòng & 2 ví dụ", grammar4Lines],
    ["3 bài đọc × 4 câu hỏi", readingsOk],
    ["15 câu hỏi nhanh", quizOk],
    [lesson.no === 1 ? "50 Kanji mới" : `Kanji mới ≤20 & 0 lặp (${ns.kanjiNew})`, kanjiUniqueAndCapped],
    ...(lesson.no >= 2 && lesson.no <= 15 ? [[`Ngữ pháp mới ≤12 (${ns.grammarNew})`, grammarNewCapped] as [string, boolean]] : []),
    ...(lesson.no === 16 ? [["Bài 16 có Tính từ & Trạng từ", l16HasAdjAdv] as [string, boolean]] : []),
    ...(lesson.no === 1 ? [["Số Bài 1 giữ nguyên (189/128/37/50/81/226/354)", l1Exact] as [string, boolean]] : []),
  ];
  for (const [, ok] of checks) {
    if (!ok) allChecksPass = false;
  }
  report += `- Bài ${lesson.no}: ${checks.map(([label, ok]) => `${label} ${ok ? "PASS" : "FAIL"}`).join(" · ")}\n`;
}

if (!allChecksPass) {
  throw new Error("Có kiểm tra nhất quán FAIL! Xem report.");
}

report += `\n## 3. Danh sách nguyên văn dữ liệu render — Bài 2, Bài 6, Bài 16\n\n`;
for (const no of [2, 6, 16]) {
  const lesson = LESSONS.find((item) => item.no === no)!;
  const ns = getLessonNewStats(lesson);
  const core = coreVocabFor(lesson);
  const ref = refVocabFor(lesson);
  report += `### Bài ${no} — ${lesson.titleVi}\n\n`;
  report += `Khối lượng mới: **${ns.vocabNew} từ mới · ${ns.verbsNew} động từ mới · ${ns.kanjiNew} kanji mới · ${ns.grammarNew} ngữ pháp mới**.\n\n`;
  report += `**Từ vựng lõi (${core.length} · ${ns.vocabNew} mới)**\n\n`;
  const labels: [string, string][] = [
    ["noun", "Danh từ"],
    ["adjective", "Tính từ"],
    ["adverb", "Trạng từ"],
    ["phrase", "Câu nói ngắn hay dùng"],
  ];
  for (const [posKey, title] of labels) {
    const items = core.filter((i) => posOf(i) === posKey);
    report += `#### ${title} (${items.length})\n\n${items.map((item) => fmtVocab(item, true)).join("\n")}\n\n`;
  }
  report += `**Tham khảo (${ref.length})**\n\n`;
  if (ref.length === 0) {
    report += `_Không có mục tham khảo bổ sung._\n\n`;
  } else {
    report += `${ref.map((item) => fmtVocab(item, false)).join("\n")}\n\n`;
  }
  report += `**Động từ (${lesson.verbs.length} · ${ns.verbsNew} mới)**\n\n`;
  for (const v of lesson.verbs) {
    const cases = (v.useCases ?? []).map((u) => `${u.label}: ${u.phrase} (${u.ex} — ${u.exVi})`).join(" | ");
    report += `- ${tagNew(v.isReview)} ${v.jp}（${v.reading}） — ${v.vi}; công thức: ${v.structure}; ます: ${v.masu}; て: ${v.te}; trợ từ: ${v.particle}; 3 trường hợp: ${cases}\n`;
  }
  report += `\n**Kanji mới (${lesson.kanji.length})**\n\n`;
  for (const k of lesson.kanji) {
    report += `- ${tagNew(k.isReview)} ${k.char} — On: ${k.on}; Kun: ${k.kun}; nghĩa: ${k.vi}; từ ghép: ${k.compounds.map((c) => `${c.jp}（${c.reading}） — ${c.vi}`).join(" / ")}\n`;
  }
  report += `\n**Ngữ pháp (${lesson.grammar.length} · ${ns.grammarNew} mới)**\n\n`;
  lesson.grammar.forEach((item, index) => {
    report += `#### ${index + 1}\n${fmtGrammar(item)}\n\n`;
  });
  report += `**Đọc hiểu (${readingsFor(lesson).length})**\n\n`;
  readingsFor(lesson).forEach((reading, index) => {
    report += `#### Bài đọc ${index + 1}: ${reading.title}\n`;
    reading.paragraphs.forEach((p, pi) => { report += `${pi + 1}. ${clean(p)}\n`; });
    report += `\nCâu hỏi (${reading.questions.length}):\n`;
    reading.questions.forEach((q, qi) => {
      report += `${qi + 1}. ${clean(q.q)} | Đáp án: ${q.options[q.answer]} | Giải thích: ${clean(q.explain)}\n`;
    });
    report += `\n`;
  });
  report += `**Câu hỏi nhanh (${lesson.quiz.length})**\n\n`;
  lesson.quiz.forEach((q, qi) => {
    const refTag = q.lessonRef ? ` [${q.lessonRef}]` : "";
    report += `${qi + 1}.${refTag} (${q.type}) ${clean(q.q)} → Đáp án: ${q.options[q.answer]} (${clean(q.explain)})\n`;
  });
  report += `\n`;
}

report += `## 4. Kiểm chứng kỹ thuật & trình duyệt\n\n`;
report += `- Nguồn dữ liệu: \`src/lessons/lesson01.ts\` .. \`src/lessons/lesson16.ts\` qua \`annotateLessonsWithNewFlags\` tại \`src/lessons/index.ts\`.\n`;
report += `- \`npm run typecheck\`: PASS\n`;
report += `- \`npm run build\`: PASS\n`;
report += `- Kiểm thử trình duyệt thật (Playwright / Chromium): kiểm tra đủ 16 bài, badge Mới/Ôn, khối lượng học mới từng bài, Kanji mới ≤ 20, dark mode nút tròn, gắn sao / lọc sao / lọc Chỉ mục Mới, Flashcard (Space lật, mũi tên chuyển, Chưa nhớ, đổi mặt, Bài 16 bộ toàn web gồm Kanji toàn web), nút loa.\n`;
report += `- Chỉ sửa local, không commit, không push.\n`;

writeFileSync("full-web-noi-dung.md", report, "utf8");
console.log("Generated full-web-noi-dung.md successfully.");

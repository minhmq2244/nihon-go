export type {
  Dialogue,
  DialogueLine,
  GrammarAnswer,
  GrammarComparisonRow,
  GrammarComparisonTable,
  GrammarExample,
  GrammarItem,
  GrammarPractice,
  KanjiCompound,
  KanjiItem,
  Lesson1Layer,
  LessonContent,
  ListeningItem,
  NumberTableData,
  QuizQuestion,
  ReadingData,
  ReadingQuestion,
  VerbItem,
  VerbUseCase,
  VocabGroup,
  VocabItem,
} from "../data";
export {
  FORMAT_CHECKLIST,
  N4_COVERAGE,
  REPO_GUIDE_STEPS,
  REPO_KEEP,
  ROADMAP_LESSONS,
  ROADMAP_TOTALS,
} from "../data";

import type { LessonContent, VerbItem, VocabGroup, VocabItem } from "../data";

export function buildAllWords(
  groups: VocabGroup[],
  verbs: VerbItem[],
): { id: string; jp: string; reading: string; vi: string }[] {
  return [
    ...groups.flatMap((g) => g.items),
    ...verbs.map((v) => ({ id: v.id, jp: v.jp, reading: v.reading, vi: v.vi })),
  ];
}

export function makeLesson(
  data: Omit<LessonContent, "allWords">,
): LessonContent {
  return {
    ...data,
    allWords: buildAllWords(data.vocabGroups, data.verbs),
  };
}

export function normJpKey(jp: string): string {
  return jp.replace(/[\s　]/g, "").replace(/な$/, "").trim();
}

const GRAMMAR_ALIAS_MAP: Record<string, string> = {
  "〜は〜です": "〜は〜です",
  "〜てください": "〜てください",
  "〜ましょう": "〜ましょう",
  "〜ので": "〜ので",
  "〜から": "〜から",
  "〜けど": "〜けど",
  "〜のに": "〜のに",
  "〜たら": "〜たら",
  "〜てもいい": "〜てもいい",
  "〜てもいいですか": "〜てもいい",
  "xinphéplàmgì:〜てもいいですか": "〜てもいい",
  "〜てはいけない": "〜てはいけない",
  "〜てはいけません": "〜てはいけない",
  "〜なければならない": "〜なければなりません",
  "〜なければなりません": "〜なければなりません",
  "bắtbuộcphảilàm:〜なければなりません": "〜なければなりません",
  "〜たほうがいい": "〜たほうがいい",
  "〜たほうがいいです": "〜たほうがいい",
  "lờikhuyênnênlàm:〜たほうがいいです": "〜たほうがいい",
  "〜と思う": "〜と思います",
  "〜と思います": "〜と思います",
  "〜と言いました": "〜と言いました",
  "〜と言っていました": "〜と言っていました",
  "〜たい": "〜たい",
  "〜たいです": "〜たい",
  "〜たくない": "〜たくない",
  "〜たくないです": "〜たくない",
  "〜ことができる": "〜ことができます",
  "〜ことができます": "〜ことができます",
  "〜ながら": "〜ながら",
  "〜あとで": "〜あとで",
  "〜後で": "〜あとで",
  "〜まえに": "〜まえに",
  "〜前に": "〜まえに",
  "〜てから": "〜てから",
  "saukhilàmgì:〜てから": "〜てから",
  "〜たり〜たり": "〜たり〜たり",
  "〜たりたり": "〜たり〜たり",
  "〜たり": "〜たり〜たり",
  "〜てる": "〜てる",
  "〜ています": "〜ています",
  "〜ちゃう": "〜ちゃう",
  "〜てしまいます": "〜てしまいます",
  "〜なきゃ": "〜なきゃ",
  "〜ないでください": "〜ないでください",
  "nhờđừnglàmgì:〜ないでください": "〜ないでください",
  "soSánh:より・のほうが・いちばん": "comparison-yori-houga",
  "sosánh:より・のほうが・いちばん": "comparison-yori-houga",
  "〜より": "〜より",
  "〜のほうが": "〜のほうが",
  "〜より〜のほうが": "〜より〜のほうが",
  "〜の中で一番": "〜の中で一番",
  "chovànhận:あげる・もらう・くれる": "ageru-morau-kureru",
  "あげる・くれる・もらう": "ageru-morau-kureru",
  "nốivếcâubằngがvàから": "〜から",
  "からvàで—haicáchnêulýdo": "〜から",
  "đốichiếuthânmậtvớiけど": "〜けど",
  "cáchnốicácloạitừvớiとき": "〜とき",
  "〜とき": "〜とき",
  "くらい/ぐらい": "〜ぐらい",
  "ぐらい/くらい—khoảngchừng": "〜ぐらい",
  "〜ぐらい": "〜ぐらい",
  "から・まで—điểmđầuvàđiểmcuối": "〜から〜まで",
  "〜から〜まで": "〜から〜まで",
  "hỏigiá&gọimón:いくら・をください・にします": "kudasai-nishimasu",
  "〜をください": "〜をください",
  "〜にします": "〜にします",
  "〜へ行きます": "〜へ行きます",
  "trợ từへ・から・まで": "〜へ行きます",
  "〜がほしいです": "〜がほしいです",
  "〜ましょうか": "〜ましょうか",
  "〜ませんか": "〜ませんか",
};

export function grammarCanonicalKey(title: string): string {
  const clean = title.replace(/[\s　]/g, "").toLowerCase();
  if (GRAMMAR_ALIAS_MAP[clean]) return GRAMMAR_ALIAS_MAP[clean]!;
  // Strip Vietnamese label prefixes like "Mở rộng:" or "Củng cố:" before "〜"
  const tildeIdx = clean.indexOf("〜");
  if (tildeIdx > 0 && clean.includes(":")) {
    const sub = clean.slice(tildeIdx);
    if (GRAMMAR_ALIAS_MAP[sub]) return GRAMMAR_ALIAS_MAP[sub]!;
    return sub;
  }
  return clean;
}

export function classifyVocabPos(item: VocabItem, groupTitle = ""): "noun" | "adjective" | "adverb" | "phrase" {
  if (item.pos === "noun" || item.pos === "adjective" || item.pos === "adverb" || item.pos === "phrase") {
    return item.pos;
  }
  if (item.adjectiveType || item.category === "Tính từ") return "adjective";
  if (item.category === "Trạng từ") return "adverb";
  if (item.category === "Câu nói ngắn hay dùng" || groupTitle === "Câu cứu nguy" || groupTitle === "Nghe hiểu") return "phrase";
  return "noun";
}

export interface LessonNewStats {
  vocabNew: number;
  vocabTotal: number;
  verbsNew: number;
  verbsTotal: number;
  kanjiNew: number;
  kanjiTotal: number;
  grammarNew: number;
  grammarTotal: number;
}

export function annotateLessonsWithNewFlags(rawLessons: LessonContent[]): LessonContent[] {
  const seenVocab = new Set<string>();
  const seenVerbs = new Set<string>();
  const seenKanji = new Set<string>();
  const seenGrammar = new Set<string>();

  return rawLessons.map((lesson) => {
    const isLesson1 = lesson.no === 1;
    const vocabGroups = lesson.vocabGroups.map((g) => ({
      ...g,
      items: g.items.map((item) => {
        if (item.layer === "reference") {
          return { ...item, isReview: isLesson1 ? false : seenVocab.has(normJpKey(item.jp)) };
        }
        const k = normJpKey(item.jp);
        const isRev = isLesson1 ? false : seenVocab.has(k);
        seenVocab.add(k);
        return { ...item, isReview: isRev };
      }),
    }));

    const verbs = lesson.verbs.map((v) => {
      const k = normJpKey(v.jp);
      const isRev = isLesson1 ? false : seenVerbs.has(k);
      seenVerbs.add(k);
      return { ...v, isReview: isRev };
    });

    const kanji = lesson.kanji.map((kItem) => {
      const isRev = isLesson1 ? false : seenKanji.has(kItem.char);
      seenKanji.add(kItem.char);
      return { ...kItem, isReview: isRev };
    });

    const grammar = lesson.grammar
      .map((gItem) => {
        const gk = grammarCanonicalKey(gItem.title);
        const isRev = isLesson1 ? false : seenGrammar.has(gk);
        seenGrammar.add(gk);
        return { ...gItem, priority: gItem.priority ?? (2 as const), isReview: isRev };
      })
      .sort((a, b) => (a.priority ?? 2) - (b.priority ?? 2));

    return {
      ...lesson,
      vocabGroups,
      verbs,
      kanji,
      grammar,
    };
  });
}

export function getLessonNewStats(lesson: LessonContent): LessonNewStats {
  const coreItems = lesson.vocabGroups.flatMap((g) => g.items.filter((i) => i.layer !== "reference"));
  return {
    vocabNew: coreItems.filter((i) => !i.isReview).length,
    vocabTotal: coreItems.length,
    verbsNew: lesson.verbs.filter((v) => !v.isReview).length,
    verbsTotal: lesson.verbs.length,
    kanjiNew: lesson.kanji.filter((k) => !k.isReview).length,
    kanjiTotal: lesson.kanji.length,
    grammarNew: lesson.grammar.filter((g) => !g.isReview).length,
    grammarTotal: lesson.grammar.length,
  };
}

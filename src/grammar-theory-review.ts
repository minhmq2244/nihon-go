import type { GrammarExample, GrammarItem } from "./data";
import type { LessonContent } from "./lessons";
import { grammarCanonicalKey } from "./lessons";
import { plainText } from "./furi";
import ttsManifest from "./tts-manifest.json";
import {
  CONJUGATION_BY_CANON,
  CONFUSABLE_BY_CANON,
  type ConjugationEntry,
} from "./grammar-theory-conjugation";

export type TheoryQuestionKind = "usage" | "conjugation" | "examples" | "confusable";

export interface TheoryQuestion {
  /** Mã câu hỏi ổn định theo bài + mẫu + dạng câu hỏi để lưu trạng thái localStorage */
  id: string;
  grammarId: string;
  grammarTitle: string;
  priority: 1 | 2 | 3;
  isReview?: boolean;
  kind: TheoryQuestionKind;
  question: string;
  /** Trình bày cho câu cách dùng / câu dễ nhầm */
  shortAnswer?: string;
  /** Trình bày cho câu thể đi kèm & cách chia 4 loại từ */
  conjugation?: ConjugationEntry;
  /** Đúng 2 ví dụ cho câu ví dụ */
  examples?: GrammarExample[];
}

const TTS_MANIFEST = ttsManifest as Record<string, string>;
let activeReviewAudio: HTMLAudioElement | null = null;

/** Kiểm tra câu ví dụ có file MP3 thu sẵn thật hay không (tuyệt đối không dùng giọng máy). */
export function hasRecordedExampleAudio(jpWithFuri: string): boolean {
  const spoken = plainText(jpWithFuri).replace(/\s+/g, "");
  return !!TTS_MANIFEST[spoken] || !!TTS_MANIFEST[plainText(jpWithFuri)];
}

/** Chỉ phát file audio MP3 thu sẵn từ `public/assets/tts/`; không gọi `speechSynthesis`. */
export function playRecordedExampleAudio(jpWithFuri: string): void {
  const raw = plainText(jpWithFuri);
  const hash = TTS_MANIFEST[raw.replace(/\s+/g, "")] ?? TTS_MANIFEST[raw];
  if (!hash || typeof Audio === "undefined") return;
  if (activeReviewAudio) {
    try {
      activeReviewAudio.pause();
      activeReviewAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    activeReviewAudio = null;
  }
  const base =
    typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : "./";
  const audio = new Audio(`${base}assets/tts/${hash}.mp3`);
  activeReviewAudio = audio;
  audio.onended = () => {
    if (activeReviewAudio === audio) activeReviewAudio = null;
  };
  audio.onerror = () => {
    if (activeReviewAudio === audio) activeReviewAudio = null;
  };
  audio.play().catch(() => {
    if (activeReviewAudio === audio) activeReviewAudio = null;
  });
}

function getConjugationForGrammar(g: GrammarItem): ConjugationEntry {
  const key = grammarCanonicalKey(g.title);
  const hit = CONJUGATION_BY_CANON[key];
  if (hit) return hit;
  return {
    baseForm: g.formula,
    verb: "không dùng",
    adjI: "không dùng",
    adjNa: "không dùng",
    noun: "không dùng",
    supplemented: false,
  };
}

/** Rút gọn phần giải thích cách dùng thành 1 câu tiếng Việt ngắn rõ sắc thái. */
function cleanUsageAnswer(g: GrammarItem): string {
  const raw = g.useVi.trim();
  if (/^dùng để\s+/i.test(raw)) {
    const rest = raw.replace(/^dùng để\s+/i, "");
    return rest.charAt(0).toUpperCase() + rest.slice(1);
  }
  return raw;
}

export function buildLessonTheoryQuestions(lesson: LessonContent): {
  questions: TheoryQuestion[];
  patternCount: number;
  supplementedPatterns: { id: string; title: string }[];
} {
  // Ưu tiên 1 -> Ưu tiên 2 -> Ưu tiên 3 (giữ nguyên thứ tự gốc trong cùng mức ưu tiên)
  const orderedGrammar = [...lesson.grammar].sort((a, b) => (a.priority ?? 2) - (b.priority ?? 2));
  const questions: TheoryQuestion[] = [];
  const supplementedPatterns: { id: string; title: string }[] = [];

  for (const g of orderedGrammar) {
    const priority = (g.priority ?? 2) as 1 | 2 | 3;
    const key = grammarCanonicalKey(g.title);
    const conj = getConjugationForGrammar(g);
    if (conj.supplemented) {
      supplementedPatterns.push({ id: g.id, title: g.title });
    }

    // 1. Câu hỏi cách dùng
    questions.push({
      id: `${g.id}::usage`,
      grammarId: g.id,
      grammarTitle: g.title,
      priority,
      isReview: g.isReview,
      kind: "usage",
      question: `${g.title} dùng để làm gì?`,
      shortAnswer: cleanUsageAnswer(g),
    });

    // 2. Câu hỏi thể đi kèm & cách chia 4 loại từ
    questions.push({
      id: `${g.id}::conj`,
      grammarId: g.id,
      grammarTitle: g.title,
      priority,
      isReview: g.isReview,
      kind: "conjugation",
      question: `${g.title} đi với thể nào? Cách chia ra sao?`,
      conjugation: conj,
    });

    // 3. Câu hỏi ví dụ (đúng 2 câu ngắn, furigana + dịch Việt)
    questions.push({
      id: `${g.id}::ex`,
      grammarId: g.id,
      grammarTitle: g.title,
      priority,
      isReview: g.isReview,
      kind: "examples",
      question: `Cho ví dụ dùng ${g.title}.`,
      examples: g.examples.slice(0, 2),
    });

    // 4. Câu hỏi dễ nhầm (chỉ tạo khi có mẫu dễ nhầm thật sự)
    const confusable = CONFUSABLE_BY_CANON[key];
    if (confusable) {
      questions.push({
        id: `${g.id}::diff`,
        grammarId: g.id,
        grammarTitle: g.title,
        priority,
        isReview: g.isReview,
        kind: "confusable",
        question: `${g.title} khác ${confusable.other} ở điểm nào?`,
        shortAnswer: confusable.diff,
      });
    }
  }

  return {
    questions,
    patternCount: orderedGrammar.length,
    supplementedPatterns,
  };
}

import {
createContext,
useCallback,
useContext,
useEffect,
useMemo,
useRef,
useState,
type CSSProperties,
type MouseEvent as ReactMouseEvent,
type ReactNode,
} from "react";
import {
ArrowRight,
BookOpen,
BookmarkPlus,
CalendarClock,
CalendarDays,
ChevronDown,
Check,
CheckCircle2,
ChevronLeft,
ChevronRight,
Clapperboard,
ClipboardList,
Copy,
Download,
Eye,
EyeOff,
Flag,
GitBranch,
Headphones,
Home,
LayoutGrid,
Lightbulb,
MessagesSquare,
ListChecks,
Map as MapIcon,
Mic,
Moon,
NotebookPen,
Pencil,
Plus,
RotateCcw,
Search,
ShieldCheck,
Square,
SquarePen,
Sun,
Shuffle,
Table2,
Target,
Trash2,
Upload,
Volume2,
X
} from "lucide-react";
import {
  FORMAT_CHECKLIST,
  getLessonNewStats,
  grammarCanonicalKey,
  LESSONS,
  N4_COVERAGE,
  REPO_GUIDE_STEPS,
  REPO_KEEP,
  ROADMAP_LESSONS,
  ROADMAP_TOTALS,
  type Dialogue,
  type GrammarComparisonTable,
  type GrammarItem,
  type KanjiItem,
  type LessonContent,
  type VerbItem,
  type VocabItem,
} from "./lessons";
import { COMPARISON_TABLES } from "./lessons/comparisons";
import {
  getGrammarComparisonHint,
  getGrammarViPrompt,
  type GrammarComparisonHint,
} from "./grammar-flashcard";

import { parseFuri, plainText } from "./furi";
import { FILM_LESSONS } from "./dialogue-film/lessons-data";
import {
  getLessonAppearanceMap,
  tokenizeFuriWithVocab,
  type VocabAppearanceList,
  type VocabIndexEntry,
} from "./vocab-crossref";
import {
friendlyVoiceName,
japaneseVoices,
setPreferredVoice,
speak,
speakQueue,
stopSpeak,
turnGapMs,
unlockSpeechOnFirstTap,
} from "./speech";
import teacherImg from "./assets/teacher.webp";
import studentImg from "./assets/student.webp";
import { DialogueFilmPlayer } from "./dialogue-film/DialogueFilmPlayer";
import { GrammarTheoryReviewSection } from "./GrammarTheoryReviewSection";

/* Ban standalone chay local: khong con server cua ban demo Muse.
   PersonalWord la kieu du lieu cua So tu, luu bang localStorage
   (khoa "nihongo16-personal-words"). FIELDS chi con name + maxLength
   cua tung o nhap, khop gioi han cua ban server goc:
   jp/reading 80, vi 200, exampleJp/exampleVi 300, source 200, note 500. */
interface PersonalWord {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  exampleJp: string;
  exampleVi: string;
  source: string;
  note: string;
  status: "known" | "unknown" | null;
  reviewCount: number;
  lastReviewedAt: number | null;
  dueAt: number | null;
  createdAt: number;
}

const FIELDS = {
  addPersonalWord: {
    jp: { name: "jp", maxLength: 80 },
    reading: { name: "reading", maxLength: 80 },
    vi: { name: "vi", maxLength: 200 },
    exampleJp: { name: "exampleJp", maxLength: 300 },
    exampleVi: { name: "exampleVi", maxLength: 300 },
    source: { name: "source", maxLength: 200 },
    note: { name: "note", maxLength: 500 },
  },
} as const;

type Mark = "known" | "unknown";

interface LessonState {
  marks: Record<string, Mark>;
  setMark: (id: string, status: Mark | null) => void;
  clearUnknownMarks: (ids?: string[]) => void;
  selectedVocabIds: Set<string>;
  toggleSelectedVocab: (id: string) => void;
  clearSelectedVocabIds: (ids: string[]) => void;
  selectedKanjiChars: Set<string>;
  toggleSelectedKanjiChar: (char: string) => void;
  clearSelectedKanjiKeys: (keys: string[]) => void;
  starredVocab: Set<string>;
  toggleStarredVocab: (id: string) => void;
  starredVerbs: Set<string>;
  toggleStarredVerb: (id: string) => void;
  furigana: boolean;
  lesson: LessonContent;
  appearanceMap: Map<string, VocabAppearanceList>;
  openContext: (target: { section: "doc" | "hoithoai"; readingIdx?: number; lineIdx?: number }) => void;
}

const LessonCtx = createContext<LessonState>({
  marks: {},
  setMark: () => {},
  clearUnknownMarks: () => {},
  selectedVocabIds: new Set(),
  toggleSelectedVocab: () => {},
  clearSelectedVocabIds: () => {},
  selectedKanjiChars: new Set(),
  toggleSelectedKanjiChar: () => {},
  clearSelectedKanjiKeys: () => {},
  starredVocab: new Set(),
  toggleStarredVocab: () => {},
  starredVerbs: new Set(),
  toggleStarredVerb: () => {},
  furigana: true,
  lesson: LESSONS[0]!,
  appearanceMap: new Map(),
  openContext: () => {},
});

function useLesson() {
  return useContext(LessonCtx);
}

/** Hiển thị 1 chuỗi tiếng Nhật có furigana dạng 漢字《かんじ》. */
export function Furi({ text, className }: { text: string; className?: string }) {
  const { furigana } = useLesson();
  const segs = useMemo(() => parseFuri(text), [text]);
  return (
    <span className={`jp ${className ?? ""}`}>
      {segs.map((s, i) =>
        s.reading && furigana ? (
          <ruby key={i}>
            {s.base}
            <rt>{s.reading}</rt>
          </ruby>
        ) : (
          <span key={i}>{s.base}</span>
        ),
      )}
    </span>
  );
}

function WordJp({ jp, reading, className }: { jp: string; reading: string; className?: string }) {
  const { furigana } = useLesson();
  if (!furigana || jp === reading) {
    return <span className={`jp ${className ?? ""}`}>{jp}</span>;
  }
  return (
    <ruby className={`jp ${className ?? ""}`}>
      {jp}
      <rt>{reading}</rt>
    </ruby>
  );
}

/**
 * Bấm xong một nút trong khu vực flashcard là nhả focus khỏi nút đó ngay
 * (chạy ở pha capture, trước cả onClick của nút — kể cả các nút có
 * stopPropagation như nút loa / Đã nhớ / Chưa nhớ). Nhờ vậy nút không còn
 * “nhớ” trỏ chuột nữa: sau khi bấm Trộn thẻ, Đổi chiều, thẻ trước/sau…,
 * nhấn Space sẽ lật thẻ thay vì kích hoạt lại đúng nút vừa bấm.
 */
function blurClickedButton(e: ReactMouseEvent<HTMLElement>) {
  const t = e.target as HTMLElement | null;
  const btn =
    t && typeof t.closest === "function" ? t.closest("button") : null;
  if (btn instanceof HTMLElement) btn.blur();
}

function SpeakBtn({
  text,
  label,
  rate = 1,
  size = 18,
  role,
}: {
  text: string;
  label: string;
  rate?: number;
  size?: number;
  role?: "A" | "B";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        void speak(text, rate, { role });
      }}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--peach)] transition hover:bg-[var(--border)]"
    >
      <Volume2 size={size} />
    </button>
  );
}

function MarkBtns({
  wordId,
  labeled,
  compact,
  onMark,
}: {
  wordId: string;
  labeled?: boolean;
  compact?: boolean;
  onMark?: (status: "known" | "unknown") => void;
}) {
  const { marks, setMark } = useLesson();
  const cur = marks[wordId];
  const base =
    "inline-flex items-center justify-center gap-1 rounded-full font-semibold transition";
  const sizeCls = labeled ? "px-4 py-2 text-sm min-h-10" : compact ? "h-8 w-8" : "h-9 w-9";
  return (
    <span className="inline-flex shrink-0 items-center gap-2">
      <button
        type="button"
        aria-label={`Đánh dấu đã nhớ: ${wordId}`}
        aria-pressed={cur === "known"}
        onClick={(e) => {
          e.stopPropagation();
          if (cur === "known") {
            setMark(wordId, null);
          } else {
            setMark(wordId, "known");
            onMark?.("known");
          }
        }}
        className={`${base} ${sizeCls} ${
          cur === "known"
            ? "bg-[var(--good)] text-white"
            : "bg-[var(--surface2)] text-[var(--good)] hover:bg-[var(--border)]"
        }`}
      >
        <Check size={17} />
        {labeled ? "Đã nhớ" : null}
      </button>
      <button
        type="button"
        aria-label={`Đánh dấu chưa nhớ: ${wordId}`}
        aria-pressed={cur === "unknown"}
        onClick={(e) => {
          e.stopPropagation();
          if (cur === "unknown") {
            setMark(wordId, null);
          } else {
            setMark(wordId, "unknown");
            onMark?.("unknown");
          }
        }}
        className={`${base} ${sizeCls} ${
          cur === "unknown"
            ? "bg-[var(--bad)] text-white"
            : "bg-[var(--surface2)] text-[var(--bad)] hover:bg-[var(--border)]"
        }`}
      >
        <X size={17} />
        {labeled ? "Chưa nhớ" : null}
      </button>
    </span>
  );
}

function SectionTitle({ no, title }: { no: string; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-baseline gap-2 text-xl font-bold">
        {no ? <span className="text-[var(--accent)]">{no}</span> : null}
        <span>{title}</span>
      </h2>
    </div>
  );
}

/* ------------------------------ Mục tiêu ------------------------------ */

function CanDoSection() {
  const { lesson } = useLesson();
  return (
    <section aria-label="Mục tiêu bài học">
      <SectionTitle no="1" title="Mục tiêu" sub="Học xong bài này, bạn làm được những việc sau:" />
      <ul className="space-y-3">
        {lesson.cando.map((c, i) => (
          <li
            key={i}
            className="flex gap-3 rounded-[var(--radius)] bg-[var(--surface)] p-4"
          >
            <Target className="mt-1 shrink-0 text-[var(--accent)]" size={20} />
            <div>
              <p className="text-base leading-relaxed">
                <Furi text={c.jp} />
              </p>
              <p className="mt-1 text-sm text-[var(--dim)]">{c.vi}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------ Từ vựng ------------------------------ */

function ReviewBadge({ isReview }: { isReview?: boolean }) {
  return isReview ? (
    <span className="rounded-full border border-[var(--peach)]/50 bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--peach)]">
      Ôn
    </span>
  ) : (
    <span className="rounded-full border border-[var(--teal)]/40 bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--teal)]">
      Mới
    </span>
  );
}

type VocabPosFilter = "all" | "noun" | "adjective" | "adverb" | "phrase";

function classifyVocabPos(item: VocabItem, groupTitle: string): Exclude<VocabPosFilter, "all"> {
  if (item.pos === "noun" || item.pos === "adjective" || item.pos === "adverb" || item.pos === "phrase") {
    return item.pos;
  }
  if (item.adjectiveType || item.category === "Tính từ") return "adjective";
  if (item.category === "Trạng từ") return "adverb";
  if (item.category === "Câu nói ngắn hay dùng" || groupTitle === "Câu cứu nguy" || groupTitle === "Nghe hiểu") return "phrase";
  return "noun";
}

function VocabRefBadges({ wordId }: { wordId: string }) {
  const { appearanceMap, openContext } = useLesson();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const refs = appearanceMap.get(wordId);
  if (!refs || (refs.dialogues.length === 0 && refs.readings.length === 0)) return null;

  const shownDialogues = refs.dialogues.slice(0, 2);
  const shownReadings = refs.readings
    .filter((r, i, arr) => arr.findIndex((x) => x.readingIdx === r.readingIdx) === i)
    .slice(0, 2);
  const activeDlg = shownDialogues.find((d) => `d:${d.lineIdx}` === openKey);
  const activeRead = shownReadings.find((r) => `r:${r.readingIdx}:${r.paragraphIdx}` === openKey);

  const playDialogueMp3 = (audioPath: string) => {
    const base =
      typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
        ? import.meta.env.BASE_URL
        : "./";
    const audio = new Audio(`${base}${audioPath}`);
    audio.play().catch(() => undefined);
  };

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        {shownDialogues.map((d) => {
          const key = `d:${d.lineIdx}`;
          const active = openKey === key;
          return (
            <button
              key={key}
              type="button"
              aria-expanded={active}
              onClick={() => setOpenKey((cur) => (cur === key ? null : key))}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition ${
                active
                  ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                  : "border-[var(--teal)]/35 bg-[var(--teal-soft)] text-[var(--teal)] hover:bg-[var(--teal)]/15"
              }`}
            >
              Hội thoại #{d.lineIdx + 1}
            </button>
          );
        })}
        {shownReadings.map((r) => {
          const key = `r:${r.readingIdx}:${r.paragraphIdx}`;
          const active = openKey === key;
          return (
            <button
              key={key}
              type="button"
              aria-expanded={active}
              onClick={() => setOpenKey((cur) => (cur === key ? null : key))}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                  : "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)]/15"
              }`}
            >
              Bài đọc {r.readingIdx + 1}
            </button>
          );
        })}
      </div>

      {activeDlg ? (
        <div className="mt-2 rounded-[var(--radius)] border border-[var(--teal)]/35 bg-[var(--surface2)] p-2.5 text-xs leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[var(--teal)]">
              Hội thoại · Câu {activeDlg.lineIdx + 1} ({activeDlg.speaker === "y" ? "Yui" : "Ren"})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={`Nghe câu hội thoại ${activeDlg.lineIdx + 1}`}
                onClick={() => playDialogueMp3(activeDlg.audio)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--peach)]"
              >
                <Volume2 size={14} />
              </button>
              <button
                type="button"
                onClick={() => openContext({ section: "hoithoai", lineIdx: activeDlg.lineIdx })}
                className="rounded-full bg-[var(--surface)] px-2 py-0.5 font-semibold text-[var(--teal)] underline"
              >
                Mở câu này
              </button>
            </div>
          </div>
          <p className="jp mt-1 text-sm font-medium"><Furi text={activeDlg.jp} /></p>
          <p className="mt-0.5 text-[var(--dim)]">{activeDlg.vi}</p>
        </div>
      ) : null}

      {activeRead ? (
        <div className="mt-2 rounded-[var(--radius)] border border-[var(--accent)]/30 bg-[var(--surface2)] p-2.5 text-xs leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[var(--accent)]">
              Bài đọc {activeRead.readingIdx + 1} · {activeRead.readingTitle}
            </span>
            <div className="flex items-center gap-1.5">
              <SpeakBtn text={activeRead.jp} label={`Nghe đoạn ${activeRead.paragraphIdx + 1} bài đọc ${activeRead.readingIdx + 1}`} size={14} />
              <button
                type="button"
                onClick={() => openContext({ section: "doc", readingIdx: activeRead.readingIdx })}
                className="rounded-full bg-[var(--surface)] px-2 py-0.5 font-semibold text-[var(--accent)] underline"
              >
                Mở bài đọc
              </button>
            </div>
          </div>
          <p className="jp mt-1 text-sm font-medium"><Furi text={activeRead.jp} /></p>
        </div>
      ) : null}
    </div>
  );
}

function VocabSection({ reference = false }: { reference?: boolean }) {
  const { lesson, selectedVocabIds, toggleSelectedVocab, starredVocab, toggleStarredVocab } = useLesson();
  const [hideJp, setHideJp] = useState(false);
  const [hideVi, setHideVi] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<VocabPosFilter>("all");
  const [starredOnly, setStarredOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "card">(() => {
    try {
      return localStorage.getItem("nihongo16-vocab-view") === "card" ? "card" : "table";
    } catch {
      return "table";
    }
  });

  const changeViewMode = (mode: "table" | "card") => {
    setViewMode(mode);
    try {
      localStorage.setItem("nihongo16-vocab-view", mode);
    } catch {
      /* ignore */
    }
  };

  const toggleReveal = (id: string) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesQuery = (item: VocabItem) =>
    !normalizedQuery ||
    item.jp.toLowerCase().includes(normalizedQuery) ||
    item.reading.toLowerCase().includes(normalizedQuery) ||
    item.vi.toLowerCase().includes(normalizedQuery);

  const renderWordCell = (item: VocabItem, groupTitle: string) => {
    const jpHidden = hideJp && !revealed.has(`${item.id}:jp`);
    const pos = classifyVocabPos(item, groupTitle);
    return (
      <div>
        <button
          type="button"
          aria-label={jpHidden ? `Hiện từ: ${item.jp}` : undefined}
          onClick={() => jpHidden && toggleReveal(`${item.id}:jp`)}
          className="text-left"
        >
          {jpHidden ? (
            <span className="jp text-lg tracking-widest text-[var(--dim)]">・・・・</span>
          ) : (
            <WordJp jp={item.jp} reading={item.reading} className="text-base font-medium md:text-lg" />
          )}
        </button>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {!reference ? <ReviewBadge isReview={item.isReview} /> : null}
          {!reference && (item.layer === "n4" || item.label === "N4") ? (
            <span className="rounded-full bg-[var(--teal-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--teal)]">
              N4
            </span>
          ) : null}
          {pos === "adjective" && item.adjectiveType ? (
            <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-bold text-[var(--accent)]">
              {item.adjectiveType}
            </span>
          ) : null}
          {!reference && pos === "phrase" && (groupTitle === "Câu cứu nguy" || groupTitle === "Nghe hiểu") ? (
            <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-xs font-semibold text-[var(--dim)]">
              {groupTitle}
            </span>
          ) : null}
        </div>
      </div>
    );
  };

  const renderMeaningCell = (item: VocabItem) => {
    const viHidden = hideVi && !revealed.has(`${item.id}:vi`);
    return (
      <button
        type="button"
        aria-label={viHidden ? `Hiện nghĩa: ${item.jp}` : undefined}
        onClick={() => viHidden && toggleReveal(`${item.id}:vi`)}
        className="block text-left"
      >
        {viHidden ? (
          <span className="text-sm tracking-widest text-[var(--dim)]">・・・・・・</span>
        ) : (
          <span className="text-sm font-medium text-[var(--peach)]">{item.vi}</span>
        )}
      </button>
    );
  };

  const renderActionCell = (item: VocabItem) => {
    const isStarred = starredVocab.has(item.id);
    const isSelected = selectedVocabIds.has(item.id);
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          aria-label={isStarred ? `Bỏ sao ${item.jp}` : `Gắn sao ${item.jp}`}
          aria-pressed={isStarred}
          onClick={() => toggleStarredVocab(item.id)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface2)] text-lg text-[var(--peach)]"
        >
          {isStarred ? "★" : "☆"}
        </button>
        <SpeakBtn text={item.jp} label={`Nghe từ ${item.jp}`} />
        <MarkBtns wordId={item.id} />
        <button
          type="button"
          aria-pressed={isSelected}
          onClick={() => toggleSelectedVocab(item.id)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${isSelected ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface2)] text-[var(--text)] hover:bg-[var(--border)]"}`}
        >
          {isSelected ? "Đã thêm" : "＋ Flashcard"}
        </button>
      </div>
    );
  };

  const renderExampleCell = (item: VocabItem) => (
    <div className="space-y-1">
      {item.ex ? (
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 text-sm leading-relaxed">
            <Furi text={item.ex} />
            {item.exVi ? <span className="mt-0.5 block text-xs text-[var(--dim)]">{item.exVi}</span> : null}
          </p>
          <SpeakBtn text={item.ex} label={`Nghe ví dụ của ${item.jp}`} size={15} />
        </div>
      ) : (
        <span className="text-xs text-[var(--dim)]">—</span>
      )}
      <VocabRefBadges wordId={item.id} />
    </div>
  );

  const renderVocabCard = (item: VocabItem, groupTitle: string) => (
    <li key={item.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
      <div className="flex flex-wrap items-start gap-2">
        <div className="min-w-0 flex-1">
          {renderWordCell(item, groupTitle)}
          <div className="mt-1">{renderMeaningCell(item)}</div>
        </div>
        {renderActionCell(item)}
      </div>
      {item.ex ? (
        <div className="mt-2 border-t border-[var(--border)] pt-2">{renderExampleCell(item)}</div>
      ) : null}
    </li>
  );

  const renderVocabCollection = (entries: { item: VocabItem; groupTitle: string }[]) => {
    if (viewMode === "card") {
      return (
        <ul className="space-y-2.5">
          {entries.map((entry) => renderVocabCard(entry.item, entry.groupTitle))}
        </ul>
      );
    }
    return (
      <>
        <div className="hidden overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface2)] text-xs font-bold uppercase tracking-wide text-[var(--dim)]">
                <th className="w-[26%] px-3.5 py-2.5">Từ vựng</th>
                <th className="w-[20%] px-3.5 py-2.5">Nghĩa</th>
                <th className="w-[34%] px-3.5 py-2.5">Ví dụ</th>
                <th className="w-[20%] px-3.5 py-2.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {entries.map(({ item, groupTitle }) => (
                <tr key={item.id} className="align-top transition-colors hover:bg-[var(--surface2)]/45">
                  <td className="px-3.5 py-3">{renderWordCell(item, groupTitle)}</td>
                  <td className="px-3.5 py-3">{renderMeaningCell(item)}</td>
                  <td className="px-3.5 py-3">{renderExampleCell(item)}</td>
                  <td className="px-3.5 py-3">
                    <div className="flex justify-end">{renderActionCell(item)}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] md:hidden">
          {entries.map(({ item, groupTitle }) => (
            <li key={item.id} className="p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">{renderWordCell(item, groupTitle)}</div>
                {renderActionCell(item)}
              </div>
              <div className="mt-1.5">{renderMeaningCell(item)}</div>
              {item.ex ? (
                <div className="mt-2 border-t border-dashed border-[var(--border)] pt-2">
                  {renderExampleCell(item)}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </>
    );
  };

  const renderToggleBar = (starredCount: number, newCount?: number, totalCount?: number) => (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5" role="group" aria-label="Chế độ hiển thị từ vựng">
        <button
          type="button"
          aria-pressed={viewMode === "table"}
          onClick={() => changeViewMode("table")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${viewMode === "table" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--text)]"}`}
        >
          <Table2 size={15} /> Dạng bảng
        </button>
        <button
          type="button"
          aria-pressed={viewMode === "card"}
          onClick={() => changeViewMode("card")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${viewMode === "card" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--text)]"}`}
        >
          <LayoutGrid size={15} /> Dạng thẻ
        </button>
      </div>
      <button
        type="button"
        aria-pressed={hideJp}
        onClick={() => setHideJp((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideJp ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
      >
        {hideJp ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn từ
      </button>
      <button
        type="button"
        aria-pressed={hideVi}
        onClick={() => setHideVi((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideVi ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
      >
        {hideVi ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn nghĩa
      </button>
      <button
        type="button"
        aria-pressed={starredOnly}
        onClick={() => setStarredOnly((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${starredOnly ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
      >
        {starredOnly ? "★" : "☆"} Chỉ học đã gắn sao ({starredCount})
      </button>
      {typeof newCount === "number" && typeof totalCount === "number" && newCount < totalCount ? (
        <button
          type="button"
          aria-pressed={newOnly}
          onClick={() => setNewOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${newOnly ? "bg-[var(--teal)] text-white" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          Chỉ mục Mới ({newCount})
        </button>
      ) : null}
      <label className="relative flex min-w-[200px] flex-1 items-center sm:max-w-xs">
        <Search size={15} className="pointer-events-none absolute left-3 text-[var(--dim)]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Tìm từ, cách đọc, nghĩa..."
          aria-label="Tìm từ vựng nhanh"
          className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-9 pr-3.5 text-sm text-[var(--text)] placeholder:text-[var(--dim)] focus:border-[var(--accent)] focus:outline-none"
        />
      </label>
    </div>
  );

  if (reference) {
    const allRefGroups = lesson.vocabGroups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => item.layer === "reference"),
      }))
      .filter((g) => g.items.length > 0);
    const totalRef = allRefGroups.reduce((n, g) => n + g.items.length, 0);
    const refStarredCount = allRefGroups.reduce(
      (n, g) => n + g.items.filter((item) => starredVocab.has(item.id)).length,
      0,
    );
    const visibleGroups = allRefGroups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => (!starredOnly || starredVocab.has(item.id)) && matchesQuery(item)),
      }))
      .filter((g) => g.items.length > 0);

    return (
      <section id="thamkhao" aria-label="Tham khảo">
        <SectionTitle no="2" title={`Tham khảo (${totalRef})`} />
        {totalRef > 0 ? renderToggleBar(refStarredCount) : null}
        {totalRef === 0 ? (
          <p className="rounded-[var(--radius)] bg-[var(--surface)] p-5 text-sm text-[var(--dim)]">
            Không có từ tham khảo bổ sung trong bài này.
          </p>
        ) : visibleGroups.length === 0 ? (
          <p role="status" className="rounded-[var(--radius)] bg-[var(--surface)] p-5 text-sm">
            {starredOnly ? "Chưa gắn sao từ tham khảo nào. Bấm ☆ ở từ muốn học riêng." : "Không tìm thấy từ tham khảo phù hợp."}
          </p>
        ) : (
          <div className="space-y-3">
            {visibleGroups.map((g) => (
              <details
                key={g.id}
                open={starredOnly || Boolean(normalizedQuery) || undefined}
                className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <summary className="cursor-pointer font-bold text-[var(--peach)]">
                  {g.title} <span className="text-sm font-normal text-[var(--dim)]">({g.items.length})</span>
                </summary>
                <div className="mt-3">
                  {renderVocabCollection(g.items.map((item) => ({ item, groupTitle: g.title })))}
                </div>
              </details>
            ))}
          </div>
        )}
      </section>
    );
  }

  const coreEntries = lesson.vocabGroups.flatMap((g) =>
    g.items
      .filter((item) => item.layer !== "reference")
      .map((item) => ({ item, groupTitle: g.title, pos: classifyVocabPos(item, g.title) })),
  );
  const categoryTabs: { id: VocabPosFilter; label: string; count: number }[] = [
    { id: "all", label: "Tất cả", count: coreEntries.length },
    { id: "noun", label: "Danh từ", count: coreEntries.filter((e) => e.pos === "noun").length },
    { id: "adjective", label: "Tính từ", count: coreEntries.filter((e) => e.pos === "adjective").length },
    { id: "adverb", label: "Trạng từ", count: coreEntries.filter((e) => e.pos === "adverb").length },
    { id: "phrase", label: "Câu nói ngắn hay dùng", count: coreEntries.filter((e) => e.pos === "phrase").length },
  ];
  const coreStarredCount = coreEntries.filter((e) => starredVocab.has(e.item.id)).length;
  const coreNewCount = coreEntries.filter((e) => !e.item.isReview).length;
  const visibleEntries = coreEntries.filter(
    (e) =>
      (selectedCategory === "all" || e.pos === selectedCategory) &&
      (!starredOnly || starredVocab.has(e.item.id)) &&
      (!newOnly || !e.item.isReview) &&
      matchesQuery(e.item),
  );

  return (
    <section id="tuvung" aria-label="Từ vựng lõi">
      <SectionTitle
        no="1"
        title={coreNewCount < coreEntries.length ? `Từ vựng lõi (${coreEntries.length} · ${coreNewCount} mới)` : `Từ vựng lõi (${coreEntries.length})`}
      />
      <div className="word-type-bar mb-3 flex flex-wrap gap-2 border-b border-[var(--border)] py-2" role="group" aria-label="Lọc theo loại từ">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selectedCategory === tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold ${selectedCategory === tab.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>
      {renderToggleBar(coreStarredCount, coreNewCount, coreEntries.length)}
      {visibleEntries.length === 0 ? (
        <p role="status" className="rounded-[var(--radius)] bg-[var(--surface)] p-5 text-sm">
          {starredOnly ? "Chưa gắn sao từ nào trong nhóm này. Bấm ☆ để chọn từ." : "Chưa có từ phù hợp."}
        </p>
      ) : (
        renderVocabCollection(visibleEntries)
      )}
    </section>
  );
}

/* ------------------------------ Động từ ------------------------------ */

function VerbsSection() {
  const { lesson, selectedVocabIds, toggleSelectedVocab, starredVerbs, toggleStarredVerb } = useLesson();
  const [starredOnly, setStarredOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [hideJp, setHideJp] = useState(false);
  const [hideVi, setHideVi] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const toggleReveal = (id: string) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const newVerbsCount = lesson.verbs.filter((v) => !v.isReview).length;
  const visibleVerbs = lesson.verbs.filter(
    (v) => (!starredOnly || starredVerbs.has(v.id)) && (!newOnly || !v.isReview),
  );

  return (
    <section aria-label="Động từ">
      <SectionTitle
        no="4"
        title={newVerbsCount < lesson.verbs.length ? `Động từ (${lesson.verbs.length} · ${newVerbsCount} mới)` : `Động từ (${lesson.verbs.length})`}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={hideJp}
          onClick={() => setHideJp((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideJp ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          {hideJp ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn từ
        </button>
        <button
          type="button"
          aria-pressed={hideVi}
          onClick={() => setHideVi((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideVi ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          {hideVi ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn nghĩa
        </button>
        <button
          type="button"
          aria-pressed={starredOnly}
          onClick={() => setStarredOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${starredOnly ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          {starredOnly ? "★" : "☆"} Chỉ học đã gắn sao ({starredVerbs.size})
        </button>
        {newVerbsCount < lesson.verbs.length ? (
          <button
            type="button"
            aria-pressed={newOnly}
            onClick={() => setNewOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${newOnly ? "bg-[var(--teal)] text-white" : "bg-[var(--surface)] text-[var(--text)]"}`}
          >
            Chỉ mục Mới ({newVerbsCount})
          </button>
        ) : null}
      </div>
      {visibleVerbs.length === 0 ? (
        <p role="status" className="rounded-[var(--radius)] bg-[var(--surface)] p-5 text-sm">
          {starredOnly ? "Chưa gắn sao động từ nào. Bấm ☆ ở động từ muốn học riêng." : "Không có động từ phù hợp bộ lọc."}
        </p>
      ) : (
        <ul className="space-y-3">
          {visibleVerbs.map((v) => {
            const jpHidden = hideJp && !revealed.has(v.id + ":jp");
            const viHidden = hideVi && !revealed.has(v.id + ":vi");
            const isStarred = starredVerbs.has(v.id);
            const isSelected = selectedVocabIds.has(v.id);
            const cases = v.useCases?.length
              ? v.useCases
              : [
                  { label: "Dạng ます", phrase: v.masu, meaning: v.usage, ex: v.ex, exVi: v.exVi },
                  { label: "Thể て", phrase: v.te, meaning: v.vi, ex: v.ex, exVi: v.exVi },
                  { label: "Trợ từ", phrase: v.particle, meaning: v.structure, ex: v.ex, exVi: v.exVi },
                ];
            return (
              <li key={v.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
                <div className="flex flex-wrap items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        aria-label={jpHidden ? `Hiện động từ: ${v.jp}` : undefined}
                        onClick={() => jpHidden && toggleReveal(v.id + ":jp")}
                        className="text-left"
                      >
                        {jpHidden ? (
                          <span className="jp text-lg tracking-widest text-[var(--dim)]">・・・・</span>
                        ) : (
                          <WordJp jp={v.jp} reading={v.reading} className="text-lg font-medium" />
                        )}
                      </button>
                      <ReviewBadge isReview={v.isReview} />
                      <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-xs font-bold text-[var(--accent)]">
                        Nhóm {v.group}
                      </span>
                      <span className="jp text-sm text-[var(--peach)]">{v.particle}</span>
                    </p>
                      <button
                        type="button"
                        aria-label={viHidden ? `Hiện nghĩa: ${v.jp}` : undefined}
                        onClick={() => viHidden && toggleReveal(v.id + ":vi")}
                        className="mt-0.5 block text-left"
                      >
                        {viHidden ? (
                          <span className="text-sm tracking-widest text-[var(--dim)]">・・・・・・</span>
                        ) : (
                          <span className="text-sm text-[var(--peach)]">{v.vi}</span>
                        )}
                      </button>
                      <VocabRefBadges wordId={v.id} />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={isStarred ? `Bỏ sao ${v.jp}` : `Gắn sao ${v.jp}`}
                      aria-pressed={isStarred}
                      onClick={() => toggleStarredVerb(v.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface2)] text-lg text-[var(--peach)]"
                    >
                      {isStarred ? "★" : "☆"}
                    </button>
                    <SpeakBtn text={v.jp} label={`Nghe động từ ${v.jp}`} />
                    <MarkBtns wordId={v.id} />
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleSelectedVocab(v.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${isSelected ? "bg-[var(--teal)] text-white" : "bg-[var(--surface2)]"}`}
                    >
                      {isSelected ? "Đã thêm" : "＋ Flashcard"}
                    </button>
                  </div>
                </div>
                <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface2)] p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">Công thức trợ từ &amp; 3 dạng</p>
                  <p className="jp mt-1 text-base font-semibold">{v.structure}</p>
                  <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <span>Từ điển: <span className="jp font-semibold text-[var(--peach)]">{v.jp}</span></span>
                    <span>ます: <span className="jp font-semibold text-[var(--peach)]">{v.masu}</span></span>
                    <span>て: <span className="jp font-semibold text-[var(--peach)]">{v.te}</span></span>
                  </p>
                </div>
                <div className="mt-3 grid gap-2 md:grid-cols-3">
                  {cases.slice(0, 3).map((useCase, idx) => (
                    <article key={idx} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface2)] p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--peach)]">{useCase.label}</p>
                      <p className="jp mt-1 font-semibold">{useCase.phrase}</p>
                      <p className="mt-1 text-sm text-[var(--dim)]">{useCase.meaning}</p>
                      <div className="mt-2 flex items-start gap-2 border-t border-[var(--border)] pt-2">
                        <div className="min-w-0 flex-1 text-sm">
                          <p className="jp"><Furi text={useCase.ex} /></p>
                          <p className="mt-0.5 text-xs text-[var(--dim)]">{useCase.exVi}</p>
                        </div>
                        <SpeakBtn text={useCase.ex} label={`Nghe ví dụ ${useCase.label} của ${v.jp}`} size={15} />
                      </div>
                    </article>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------ Flashcard ------------------------------ */

type FlashCardItem = {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  kind: "vocab" | "verb" | "kanji" | "grammar";
  ex: string;
  exVi: string;
  groupId?: string;
  groupTitle?: string;
  layer?: "core" | "n4" | "reference";
  pos?: Exclude<VocabPosFilter, "all">;
  verb?: VerbItem;
  kanjiChar?: string;
  kanjiOn?: string;
  kanjiKun?: string;
  kanjiVi?: string;
  inLesson?: boolean;
  grammar?: GrammarItem;
  grammarPromptVi?: string;
  grammarHint?: GrammarComparisonHint | null;
  lessonNo?: number;
};

type FlashSource =
  | "all"
  | "noun"
  | "adjective"
  | "adverb"
  | "phrase"
  | "verb"
  | "reference"
  | "grammar"
  | "selectedVocab"
  | "selectedVerb"
  | "selectedKanji"
  | "selectedGrammar"
  | "webAll"
  | "webKanji"
  | "webGrammar"
  | "webStarred";

function kanjiCompoundKey(kanjiChar: string, jp: string): string {
  return `${kanjiChar}:${jp.replace(/[\s　]/g, "")}`;
}

function buildKanjiCompoundData(lesson: LessonContent) {
  const norm = (s: string) => s.replace(/[\s　]/g, "");
  const kanjiCards: FlashCardItem[] = [];
  const idByKey = new Map<string, string>();
  const seenKanjiKey = new Set<string>();
  let kjIndex = 0;
  for (const k of lesson.kanji) {
    const compounds = k.compounds.length
      ? k.compounds
      : [{ jp: k.char, reading: k.kun || k.on, vi: k.vi, inLesson: true }];
    for (const c of compounds) {
      const key = kanjiCompoundKey(k.char, c.jp);
      if (!norm(c.jp) || seenKanjiKey.has(key)) continue;
      seenKanjiKey.add(key);
      const id = `${lesson.id}-kj-${kjIndex}`;
      idByKey.set(key, id);
      kanjiCards.push({
        id,
        jp: c.jp,
        reading: c.reading,
        vi: c.vi,
        kind: "kanji" as const,
        ex: "",
        exVi: "",
        kanjiChar: k.char,
        kanjiOn: k.on,
        kanjiKun: k.kun,
        kanjiVi: k.vi,
        inLesson: c.inLesson,
      });
      kjIndex += 1;
    }
  }
  return { kanjiCards, idByKey };
}

function buildLessonFlashCards(lesson: LessonContent, includeKanji: boolean): FlashCardItem[] {
  const vocabCards: FlashCardItem[] = lesson.vocabGroups.flatMap((g) =>
    g.items.map((item) => ({
      id: item.id,
      jp: item.jp,
      reading: item.reading,
      vi: item.vi,
      kind: "vocab" as const,
      ex: item.ex,
      exVi: item.exVi,
      groupId: g.id,
      groupTitle: g.title,
      layer: item.layer ?? "core",
      pos: classifyVocabPos(item, g.title),
    })),
  );
  const verbCards: FlashCardItem[] = lesson.verbs.map((v) => ({
    id: v.id,
    jp: v.jp,
    reading: v.reading,
    vi: v.vi,
    kind: "verb" as const,
    ex: v.ex,
    exVi: v.exVi,
    layer: "core",
    verb: v,
  }));
  if (!includeKanji) return [...vocabCards, ...verbCards];
  return [...vocabCards, ...verbCards, ...buildKanjiCompoundData(lesson).kanjiCards];
}

function readLocalSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

const ALL_COMPARISON_TABLES = Object.values(COMPARISON_TABLES);

function buildLessonGrammarCards(lesson: LessonContent, useGlobalTables = false): FlashCardItem[] {
  const tables = useGlobalTables
    ? ALL_COMPARISON_TABLES
    : lesson.comparisonTables?.length
      ? lesson.comparisonTables
      : ALL_COMPARISON_TABLES;
  return lesson.grammar.map((g) => ({
    id: g.id,
    jp: g.title,
    reading: g.title,
    vi: g.useVi,
    kind: "grammar" as const,
    ex: g.examples[0]?.jp ?? "",
    exVi: g.examples[0]?.vi ?? "",
    layer: "core" as const,
    grammar: g,
    grammarPromptVi: getGrammarViPrompt(g),
    grammarHint: getGrammarComparisonHint(g, tables),
    lessonNo: lesson.no,
  }));
}

function Flashcards() {
  const {
    marks,
    setMark,
    clearUnknownMarks,
    selectedVocabIds,
    toggleSelectedVocab,
    clearSelectedVocabIds,
    selectedKanjiChars,
    toggleSelectedKanjiChar,
    clearSelectedKanjiKeys,
    starredVocab,
    starredVerbs,
    lesson,
  } = useLesson();
  const allCards = useMemo<FlashCardItem[]>(() => buildLessonFlashCards(lesson, true), [lesson]);
  const grammarCards = useMemo<FlashCardItem[]>(() => buildLessonGrammarCards(lesson, false), [lesson]);

  const webAllCards = useMemo<FlashCardItem[]>(() => {
    if (lesson.no !== 16) return [];
    const norm = (s: string) => s.replace(/[\s　]/g, "");
    const seenIds = new Set<string>();
    const seenJpWord = new Set<string>();
    const seenKj = new Set<string>();
    const list: FlashCardItem[] = [];
    for (const l of LESSONS) {
      for (const c of buildLessonFlashCards(l, true)) {
        if (seenIds.has(c.id)) continue;
        if (c.kind === "kanji") {
          const kjKey = `${c.kanjiChar ?? ""}:${norm(c.jp)}`;
          if (seenKj.has(kjKey)) continue;
          seenKj.add(kjKey);
        } else {
          const wKey = `${c.kind}:${norm(c.jp)}`;
          if (seenJpWord.has(wKey)) continue;
          seenJpWord.add(wKey);
        }
        seenIds.add(c.id);
        list.push(c);
      }
    }
    return list;
  }, [lesson.no]);

  const webGrammarCards = useMemo<FlashCardItem[]>(() => {
    if (lesson.no !== 16) return [];
    const seenCanon = new Set<string>();
    const list: FlashCardItem[] = [];
    for (const l of LESSONS) {
      for (const c of buildLessonGrammarCards(l, true)) {
        const key = grammarCanonicalKey(c.jp);
        if (seenCanon.has(key)) continue;
        seenCanon.add(key);
        list.push(c);
      }
    }
    return list;
  }, [lesson.no]);

  const webStarredIds = useMemo(() => {
    if (lesson.no !== 16) return new Set<string>();
    const out = new Set<string>();
    for (const l of LESSONS) {
      if (l.id === lesson.id) {
        starredVocab.forEach((id) => out.add(id));
        starredVerbs.forEach((id) => out.add(id));
      } else {
        readLocalSet(`nihongo16-starred-vocab-${l.id}`).forEach((id) => out.add(id));
        readLocalSet(`nihongo16-starred-verbs-${l.id}`).forEach((id) => out.add(id));
      }
    }
    return out;
  }, [lesson.no, lesson.id, starredVocab, starredVerbs]);

  const [source, setSource] = useState<FlashSource>("noun");
  const [direction, setDirection] = useState<"jp-vi" | "vi-jp">("jp-vi");
  const [grammarPriority, setGrammarPriority] = useState<0 | 1 | 2 | 3>(0);
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [onlyUnknown, setOnlyUnknown] = useState(false);

  const resetPosition = useCallback(() => {
    setIndex(0);
    setFlipped(false);
  }, []);

  useEffect(() => {
    if (!confirmClear) return;
    const t = window.setTimeout(() => setConfirmClear(false), 3500);
    return () => window.clearTimeout(t);
  }, [confirmClear]);

  const isInSelectedVocab = useCallback(
    (c: FlashCardItem) => c.kind === "vocab" && (selectedVocabIds.has(c.id) || marks[c.id] === "unknown"),
    [selectedVocabIds, marks],
  );
  const isInSelectedVerb = useCallback(
    (c: FlashCardItem) => c.kind === "verb" && (selectedVocabIds.has(c.id) || marks[c.id] === "unknown"),
    [selectedVocabIds, marks],
  );
  const isInSelectedKanji = useCallback(
    (c: FlashCardItem) =>
      c.kind === "kanji" &&
      !!c.kanjiChar &&
      (selectedKanjiChars.has(kanjiCompoundKey(c.kanjiChar, c.jp)) || marks[c.id] === "unknown"),
    [selectedKanjiChars, marks],
  );
  const isInSelectedGrammar = useCallback(
    (c: FlashCardItem) => c.kind === "grammar" && (selectedVocabIds.has(c.id) || marks[c.id] === "unknown"),
    [selectedVocabIds, marks],
  );

  const isSelectedTab =
    source === "selectedVocab" ||
    source === "selectedVerb" ||
    source === "selectedKanji" ||
    source === "selectedGrammar";
  const isGrammarSource =
    source === "grammar" || source === "selectedGrammar" || source === "webGrammar";

  const grammarDeckUnfiltered = useMemo<FlashCardItem[]>(() => {
    if (source === "grammar") return grammarCards;
    if (source === "selectedGrammar") return grammarCards.filter(isInSelectedGrammar);
    if (source === "webGrammar") return webGrammarCards;
    return [];
  }, [source, grammarCards, webGrammarCards, isInSelectedGrammar]);

  const grammarPriorityCounts = useMemo(() => {
    if (!isGrammarSource) return { total: 0, p1: 0, p2: 0, p3: 0 };
    let p1 = 0;
    let p2 = 0;
    let p3 = 0;
    for (const c of grammarDeckUnfiltered) {
      const p = c.grammar?.priority ?? 2;
      if (p === 1) p1 += 1;
      else if (p === 2) p2 += 1;
      else p3 += 1;
    }
    return { total: grammarDeckUnfiltered.length, p1, p2, p3 };
  }, [isGrammarSource, grammarDeckUnfiltered]);

  useEffect(() => {
    if (!isGrammarSource || grammarPriority === 0) return;
    const count =
      grammarPriority === 1
        ? grammarPriorityCounts.p1
        : grammarPriority === 2
          ? grammarPriorityCounts.p2
          : grammarPriorityCounts.p3;
    if (count === 0) setGrammarPriority(0);
  }, [isGrammarSource, grammarPriority, grammarPriorityCounts]);

  const deckBeforeFilter = useMemo<FlashCardItem[]>(() => {
    switch (source) {
      case "all":
        return allCards.filter((c) => c.kind !== "kanji");
      case "noun":
      case "adjective":
      case "adverb":
      case "phrase":
        return allCards.filter(
          (c) => c.kind === "vocab" && c.layer !== "reference" && c.pos === source,
        );
      case "verb":
        return allCards.filter((c) => c.kind === "verb");
      case "reference":
        return allCards.filter((c) => c.kind === "vocab" && c.layer === "reference");
      case "grammar":
      case "selectedGrammar":
      case "webGrammar":
        return grammarPriority === 0
          ? grammarDeckUnfiltered
          : grammarDeckUnfiltered.filter((c) => (c.grammar?.priority ?? 2) === grammarPriority);
      case "selectedVocab":
        return allCards.filter(isInSelectedVocab);
      case "selectedVerb":
        return allCards.filter(isInSelectedVerb);
      case "selectedKanji":
        return allCards.filter(isInSelectedKanji);
      case "webAll":
        return webAllCards.filter((c) => c.kind === "verb" || c.kind === "kanji" || (c.kind === "vocab" && c.layer !== "reference"));
      case "webKanji":
        return webAllCards.filter((c) => c.kind === "kanji");
      case "webStarred":
        return webAllCards.filter((c) => webStarredIds.has(c.id));
      default:
        return allCards;
    }
  }, [
    allCards,
    webAllCards,
    source,
    grammarDeckUnfiltered,
    grammarPriority,
    isInSelectedVocab,
    isInSelectedVerb,
    isInSelectedKanji,
    webStarredIds,
  ]);

  const unknownInDeckCount = useMemo(
    () => deckBeforeFilter.filter((c) => marks[c.id] === "unknown").length,
    [deckBeforeFilter, marks],
  );

  useEffect(() => {
    if (onlyUnknown && unknownInDeckCount === 0) setOnlyUnknown(false);
  }, [onlyUnknown, unknownInDeckCount]);

  const deckBase = useMemo<FlashCardItem[]>(() => {
    if (onlyUnknown && unknownInDeckCount > 0) {
      return deckBeforeFilter.filter((c) => marks[c.id] === "unknown");
    }
    return deckBeforeFilter;
  }, [onlyUnknown, unknownInDeckCount, deckBeforeFilter, marks]);

  const deck = useMemo(() => {
    if (!shuffledIds) return deckBase;
    const byId = new Map(deckBase.map((w) => [w.id, w]));
    const ordered = shuffledIds
      .map((id) => byId.get(id))
      .filter((w): w is FlashCardItem => !!w);
    const rest = deckBase.filter((w) => !shuffledIds.includes(w.id));
    return [...ordered, ...rest];
  }, [deckBase, shuffledIds]);

  useEffect(() => {
    if (index >= deck.length) setIndex(Math.max(0, deck.length - 1));
  }, [deck.length, index]);

  const current = deck[Math.min(index, Math.max(0, deck.length - 1))];

  const go = useCallback(
    (dir: 1 | -1) => {
      if (deck.length === 0) return;
      setFlipped(false);
      setIndex((i) => (i + dir + deck.length) % deck.length);
    },
    [deck.length],
  );

  const advanceAfterMark = useCallback(
    (status: "known" | "unknown") => {
      setFlipped(false);
      if (deck.length <= 1) return;
      if (status === "known") {
        if (onlyUnknown) return;
        if (isSelectedTab && current) {
          const wasPinned =
            source === "selectedKanji"
              ? !!current.kanjiChar && selectedKanjiChars.has(kanjiCompoundKey(current.kanjiChar, current.jp))
              : selectedVocabIds.has(current.id);
          if (!wasPinned) return;
        }
      }
      setIndex((i) => (i + 1) % deck.length);
    },
    [deck.length, isSelectedTab, source, onlyUnknown, current, selectedVocabIds, selectedKanjiChars],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowUp" || e.key === "2") {
        e.preventDefault();
        if (current) { setMark(current.id, "known"); advanceAfterMark("known"); }
      } else if (e.key === "ArrowDown" || e.key === "1") {
        e.preventDefault();
        if (current) { setMark(current.id, "unknown"); advanceAfterMark("unknown"); }
      } else if (e.code === "Space") {
        const t = e.target as HTMLElement | null;
        if (t && (t.tagName === "BUTTON" || t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, current, setMark, advanceAfterMark]);

  const shuffle = () => {
    const ids = deck.map((w) => w.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    }
    setShuffledIds(ids);
    setIndex(0);
    setFlipped(false);
  };

  const allCount = allCards.filter((c) => c.kind !== "kanji").length;
  const nounCount = allCards.filter((c) => c.kind === "vocab" && c.layer !== "reference" && c.pos === "noun").length;
  const adjCount = allCards.filter((c) => c.kind === "vocab" && c.layer !== "reference" && c.pos === "adjective").length;
  const advCount = allCards.filter((c) => c.kind === "vocab" && c.layer !== "reference" && c.pos === "adverb").length;
  const phraseCount = allCards.filter((c) => c.kind === "vocab" && c.layer !== "reference" && c.pos === "phrase").length;
  const verbCount = allCards.filter((c) => c.kind === "verb").length;
  const refCount = allCards.filter((c) => c.kind === "vocab" && c.layer === "reference").length;
  const grammarCount = grammarCards.length;
  const selectedVocabCount = allCards.filter(isInSelectedVocab).length;
  const selectedVerbCount = allCards.filter(isInSelectedVerb).length;
  const selectedKanjiCardsCount = allCards.filter(isInSelectedKanji).length;
  const selectedGrammarCount = grammarCards.filter(isInSelectedGrammar).length;

  const frontIsJp = direction === "jp-vi";

  const sourceButtons: { id: FlashSource; label: string }[] = [
    { id: "all", label: `Tất cả (${allCount})` },
    { id: "noun", label: `Danh từ (${nounCount})` },
    { id: "adjective", label: `Tính từ (${adjCount})` },
    { id: "adverb", label: `Trạng từ (${advCount})` },
    { id: "phrase", label: `Câu nói ngắn hay dùng (${phraseCount})` },
    { id: "verb", label: `Động từ (${verbCount})` },
    { id: "reference", label: `Tham khảo (${refCount})` },
    { id: "grammar", label: `Ngữ pháp (${grammarCount})` },
    { id: "selectedVocab", label: `Từ đã chọn (${selectedVocabCount})` },
    { id: "selectedVerb", label: `Động từ đã chọn (${selectedVerbCount})` },
    { id: "selectedKanji", label: `Kanji đã chọn (${selectedKanjiCardsCount})` },
    { id: "selectedGrammar", label: `Ngữ pháp đã chọn (${selectedGrammarCount})` },
    ...(lesson.no === 16
      ? ([
          { id: "webAll", label: `Hỗn hợp toàn web (${webAllCards.filter((c) => c.kind === "verb" || c.kind === "kanji" || (c.kind === "vocab" && c.layer !== "reference")).length})` },
          { id: "webKanji", label: `Kanji toàn web (${webAllCards.filter((c) => c.kind === "kanji").length})` },
          { id: "webGrammar", label: `Ngữ pháp toàn web (${webGrammarCards.length})` },
          { id: "webStarred", label: `Đã gắn sao toàn web (${webAllCards.filter((c) => webStarredIds.has(c.id)).length})` },
        ] satisfies { id: FlashSource; label: string }[])
      : []),
  ];

  const renderVerbDetail = (card: FlashCardItem) => {
    if (!card.verb) return null;
    const v = card.verb;
    return (
      <div className="mt-3 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
          Cấu trúc · Nhóm {v.group}
        </p>
        <p className="jp mt-1 text-base font-semibold leading-relaxed">{v.structure}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
          <span>Thể ます: <span className="jp font-semibold text-[var(--peach)]">{v.masu}</span></span>
          <span>Thể て: <span className="jp font-semibold text-[var(--peach)]">{v.te}</span></span>
          <span>Trợ từ: <span className="jp font-semibold text-[var(--peach)]">{v.particle}</span></span>
        </p>
      </div>
    );
  };

  const renderKanjiDetail = (card: FlashCardItem) => {
    if (card.kind !== "kanji") return null;
    return (
      <div className="mt-3 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <div className="flex items-start gap-3">
          <span className="jp shrink-0 text-4xl font-bold leading-none">{card.kanjiChar ?? ""}</span>
          <div className="min-w-0 text-xs leading-relaxed">
            <p>
              <span className="font-semibold text-[var(--peach)]">Âm On: </span>
              <span className="jp">{card.kanjiOn ?? ""}</span>
              {" · "}
              <span className="font-semibold text-[var(--peach)]">Âm Kun: </span>
              <span className="jp">{card.kanjiKun ?? ""}</span>
            </p>
            <p className="mt-0.5">
              <span className="font-semibold text-[var(--peach)]">Nghĩa chữ: </span>
              {card.kanjiVi ?? ""}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderExample = (card: FlashCardItem) => {
    if (!card.ex) return null;
    return (
      <div className="mt-2.5 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 text-sm leading-relaxed">
            <Furi text={card.ex} />
            <span className="mt-0.5 block text-xs text-[var(--dim)]">{card.exVi}</span>
          </p>
          <SpeakBtn text={card.ex} label={`Nghe ví dụ của ${card.jp}`} size={15} />
        </div>
      </div>
    );
  };

  const renderGrammarFront = (card: FlashCardItem) => {
    const g = card.grammar;
    if (!g) return null;
    if (frontIsJp) {
      return (
        <div className="flex w-full flex-col items-center justify-center text-center">
          <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5">
            <PriorityBadge priority={g.priority} />
            <ReviewBadge isReview={g.isReview} />
            {source === "webGrammar" && card.lessonNo ? (
              <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">
                Bài {card.lessonNo}
              </span>
            ) : null}
          </div>
          <p className="text-2xl font-bold leading-snug text-[var(--accent)] sm:text-3xl">
            <Furi text={g.title} />
          </p>
          <div className="mt-3 w-full max-w-sm rounded-[var(--radius)] bg-[var(--surface2)] px-3.5 py-2.5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">Công thức nối</p>
            <p className="jp mt-1 text-sm font-semibold leading-relaxed sm:text-base">{g.formula}</p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex w-full flex-col items-center justify-center text-center">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5">
          <PriorityBadge priority={g.priority} />
          <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">
            Đoán cấu trúc tiếng Nhật
          </span>
          {source === "webGrammar" && card.lessonNo ? (
            <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">
              Bài {card.lessonNo}
            </span>
          ) : null}
        </div>
        <p className="text-xl font-bold leading-snug sm:text-2xl">{card.grammarPromptVi ?? g.useVi}</p>
        {g.examples[0]?.vi ? (
          <div className="mt-3 w-full max-w-sm rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface2)]/70 px-3.5 py-2.5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">Ví dụ gợi ý</p>
            <p className="mt-1 text-sm text-[var(--dim)]">“{g.examples[0].vi}”</p>
          </div>
        ) : null}
      </div>
    );
  };

  const renderGrammarBack = (card: FlashCardItem) => {
    const g = card.grammar;
    if (!g) return null;
    const hint = card.grammarHint;
    return (
      <>
        <div className="w-full text-center">
          <div className="mb-1.5 flex flex-wrap items-center justify-center gap-1.5">
            <PriorityBadge priority={g.priority} />
            <ReviewBadge isReview={g.isReview} />
            {source === "webGrammar" && card.lessonNo ? (
              <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">
                Bài {card.lessonNo}
              </span>
            ) : null}
          </div>
          {frontIsJp ? (
            <>
              <p className="text-lg font-bold leading-snug">{g.useVi}</p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--accent)]">
                <Furi text={g.title} />
              </p>
              <p className="jp mt-0.5 text-xs text-[var(--dim)]">{g.formula}</p>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <p className="text-2xl font-bold text-[var(--accent)]">
                  <Furi text={g.title} />
                </p>
                {g.examples[0]?.jp ? (
                  <SpeakBtn text={g.examples[0].jp} label={`Nghe ví dụ 1 của mẫu ${g.title}`} size={16} />
                ) : null}
              </div>
              <p className="jp mt-1 text-xs font-semibold text-[var(--peach)]">{g.formula}</p>
              <p className="mt-2 text-sm leading-relaxed">{g.useVi}</p>
            </>
          )}
        </div>

        <div className="mt-3 w-full space-y-2 text-left">
          {g.examples.slice(0, 2).map((ex, idx) => (
            <div key={idx} className="flex items-start gap-2 rounded-[var(--radius)] bg-[var(--surface)] p-2.5">
              <div className="min-w-0 flex-1 text-sm leading-relaxed">
                <p className="jp font-medium">
                  <Furi text={ex.jp} />
                </p>
                <p className="mt-0.5 text-xs text-[var(--dim)]">{ex.vi}</p>
              </div>
              <SpeakBtn text={ex.jp} label={`Nghe ví dụ ${idx + 1} của mẫu ${g.title}`} size={15} />
            </div>
          ))}
        </div>

        {hint ? (
          <div className="mt-2.5 w-full rounded-[var(--radius)] border border-[var(--teal)]/35 bg-[var(--surface)] p-2.5 text-left text-xs leading-relaxed">
            <p className="font-bold text-[var(--teal)]">
              Phân biệt nhanh{hint.peers.length > 0 ? ` · Dễ nhầm với ${hint.peers.join(" / ")}` : ""}
            </p>
            <p className="mt-1">
              <span className="font-semibold">Dùng khi:</span> {hint.whenToUse}
            </p>
            <p className="mt-0.5 text-[var(--dim)]">
              <span className="font-semibold text-[var(--text)]">Khác biệt:</span> {hint.difference}
            </p>
          </div>
        ) : null}
      </>
    );
  };

  return (
    <section aria-label="Flashcard" onClickCapture={blurClickedButton}>
      <SectionTitle no="9" title="Flashcard" />

      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Chọn bộ thẻ flashcard">
        {sourceButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            aria-pressed={source === btn.id}
            onClick={() => {
              setSource(btn.id);
              setGrammarPriority(0);
              setShuffledIds(null);
              setConfirmClear(false);
              setOnlyUnknown(false);
              resetPosition();
            }}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold ${
              source === btn.id
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--surface)] text-[var(--text)]"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {isGrammarSource && grammarPriorityCounts.total > 0 ? (
        <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Lọc mức ưu tiên ngữ pháp">
          <button
            type="button"
            aria-pressed={grammarPriority === 0}
            onClick={() => {
              setGrammarPriority(0);
              setShuffledIds(null);
              resetPosition();
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              grammarPriority === 0 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"
            }`}
          >
            Tất cả ({grammarPriorityCounts.total})
          </button>
          {grammarPriorityCounts.p1 > 0 ? (
            <button
              type="button"
              aria-pressed={grammarPriority === 1}
              onClick={() => {
                setGrammarPriority(1);
                setShuffledIds(null);
                resetPosition();
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                grammarPriority === 1 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              Ưu tiên 1 ({grammarPriorityCounts.p1})
            </button>
          ) : null}
          {grammarPriorityCounts.p2 > 0 ? (
            <button
              type="button"
              aria-pressed={grammarPriority === 2}
              onClick={() => {
                setGrammarPriority(2);
                setShuffledIds(null);
                resetPosition();
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                grammarPriority === 2 ? "bg-[var(--teal)] text-white" : "bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              Ưu tiên 2 ({grammarPriorityCounts.p2})
            </button>
          ) : null}
          {grammarPriorityCounts.p3 > 0 ? (
            <button
              type="button"
              aria-pressed={grammarPriority === 3}
              onClick={() => {
                setGrammarPriority(3);
                setShuffledIds(null);
                resetPosition();
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                grammarPriority === 3 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              Ưu tiên 3 ({grammarPriorityCounts.p3})
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={shuffle}
          disabled={deck.length === 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold disabled:opacity-50"
        >
          <Shuffle size={16} /> Trộn thẻ
        </button>
        <button
          type="button"
          onClick={() => { setDirection((d) => (d === "jp-vi" ? "vi-jp" : "jp-vi")); setFlipped(false); }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold"
        >
          <RotateCcw size={16} /> {frontIsJp ? "Nhật → Việt" : "Việt → Nhật"}
        </button>
        <span className="text-sm font-semibold text-[var(--dim)]">
          {deck.length} thẻ
        </span>
        <button
          type="button"
          aria-pressed={onlyUnknown}
          disabled={unknownInDeckCount === 0}
          onClick={() => {
            setOnlyUnknown((v) => !v);
            setConfirmClear(false);
            resetPosition();
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
            onlyUnknown
              ? "bg-[var(--bad)] text-white"
              : unknownInDeckCount > 0
                ? "border border-[var(--peach)]/45 bg-[var(--surface)] text-[var(--peach)] hover:bg-[var(--surface2)]"
                : "cursor-not-allowed border border-[var(--border)] bg-[var(--surface)] text-[var(--dim)] opacity-55"
          }`}
        >
          Chưa nhớ ({unknownInDeckCount})
        </button>
        {isSelectedTab && deckBase.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              if (!confirmClear) {
                setConfirmClear(true);
                return;
              }
              const targetIds = deckBase.map((c) => c.id);
              if (source === "selectedVocab" || source === "selectedVerb" || source === "selectedGrammar") {
                clearSelectedVocabIds(targetIds);
              } else if (source === "selectedKanji") {
                clearSelectedKanjiKeys(
                  deckBase
                    .filter((c) => !!c.kanjiChar)
                    .map((c) => kanjiCompoundKey(c.kanjiChar!, c.jp)),
                );
              }
              clearUnknownMarks(targetIds);
              setConfirmClear(false);
              setOnlyUnknown(false);
              setShuffledIds(null);
              resetPosition();
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
              confirmClear
                ? "bg-[var(--bad)] text-white"
                : "border border-[var(--bad)]/35 bg-[var(--surface)] text-[var(--bad)]"
            }`}
          >
            <Trash2 size={15} />
            {confirmClear ? `Xác nhận xóa hết (${deckBase.length})?` : "Xóa hết"}
          </button>
        ) : null}
      </div>

      {source === "selectedVocab" && selectedVocabCount === 0 ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Chưa chọn từ nào. Vào Từ vựng bấm ＋ Flashcard hoặc ✕ Chưa nhớ để ôn tại đây.</p>
        </div>
      ) : source === "selectedVerb" && selectedVerbCount === 0 ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Chưa chọn động từ nào. Vào Động từ bấm ＋ Flashcard hoặc ✕ Chưa nhớ để ôn tại đây.</p>
        </div>
      ) : source === "selectedKanji" && selectedKanjiCardsCount === 0 ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Chưa chọn kanji nào. Vào Kanji bấm ＋ Flashcard hoặc ✕ Chưa nhớ để ôn tại đây.</p>
        </div>
      ) : source === "selectedGrammar" && selectedGrammarCount === 0 ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Chưa chọn mẫu ngữ pháp nào. Vào Ngữ pháp bấm ＋ Flashcard hoặc ✕ Chưa nhớ để ôn tại đây.</p>
        </div>
      ) : deck.length === 0 || !current ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Bộ thẻ này hiện chưa có thẻ nào.</p>
        </div>
      ) : (
        <>
          <div
            key={`${source}:${current.id}:${index}`}
            className={`card-advance flip-scene mx-auto max-w-md ${current.kind === "grammar" ? "h-[26rem] sm:h-[25rem]" : "h-[22rem]"}`}
          >
            <div
              className={`flip-inner cursor-pointer select-none ${flipped ? "flipped" : ""}`}
              role="button"
              aria-label={flipped ? "Lật về mặt trước" : "Lật thẻ xem nghĩa và cách dùng"}
              tabIndex={0}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
                setFlipped((f) => !f);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") setFlipped((f) => !f);
              }}
            >
              <div className="flip-face overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6">
                {current.kind === "grammar" ? (
                  renderGrammarFront(current)
                ) : frontIsJp ? (
                  <WordJp jp={current.jp} reading={current.reading} className="text-4xl font-bold" />
                ) : (
                  <span className="text-center text-3xl font-bold">{current.vi}</span>
                )}
                <span aria-hidden="true" className="absolute bottom-3 right-3.5 text-[var(--dim)] opacity-60">
                  <RotateCcw size={16} />
                </span>
              </div>
              <div className="flip-face flip-back overflow-y-auto rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface2)] p-5" style={{ justifyContent: "flex-start", alignItems: "stretch" }}>
                <span aria-hidden="true" className="absolute bottom-3 right-3.5 text-[var(--dim)] opacity-60">
                  <RotateCcw size={16} />
                </span>
                {current.kind === "grammar" ? (
                  renderGrammarBack(current)
                ) : (
                  <>
                    {frontIsJp ? (
                      <p className="w-full text-center">
                        <span className="text-2xl font-bold">{current.vi}</span>
                        <span className="jp mt-1 block text-base text-[var(--peach)]">{current.jp}（{current.reading}）</span>
                        <span className="mt-2 block"><SpeakBtn text={current.jp} label={`Nghe từ ${current.jp}`} /></span>
                      </p>
                    ) : (
                      <p className="w-full text-center">
                        <WordJp jp={current.jp} reading={current.reading} className="text-3xl font-bold" />
                        <span className="mt-2 block"><SpeakBtn text={current.jp} label={`Nghe từ ${current.jp}`} /></span>
                      </p>
                    )}
                    {current.kind === "verb" ? renderVerbDetail(current) : null}
                    {current.kind === "kanji" ? renderKanjiDetail(current) : null}
                    {renderExample(current)}
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Thẻ trước"
              onClick={() => go(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)]"
            >
              <ChevronLeft size={22} />
            </button>
            <span className="text-sm font-semibold text-[var(--dim)]">
              {Math.min(index + 1, deck.length)} / {deck.length}
            </span>
            <div onClick={(e) => e.stopPropagation()}>
              <MarkBtns wordId={current.id} labeled onMark={advanceAfterMark} />
            </div>
            <button
              type="button"
              aria-label="Thẻ sau"
              onClick={() => go(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)]"
            >
              <ChevronRight size={22} />
            </button>
          </div>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-[var(--dim)]">
            <span>
              {marks[current.id] === "known"
                ? "Đã nhớ"
                : marks[current.id] === "unknown"
                  ? "Chưa nhớ"
                  : "Chưa đánh dấu"}
            </span>
            {isSelectedTab ? (
              <>
                <span>·</span>
                <button
                  type="button"
                  className="underline"
                  onClick={() => {
                    if (source === "selectedVocab" || source === "selectedVerb" || source === "selectedGrammar") {
                      if (selectedVocabIds.has(current.id)) toggleSelectedVocab(current.id);
                    } else if (current.kanjiChar) {
                      const key = kanjiCompoundKey(current.kanjiChar, current.jp);
                      if (selectedKanjiChars.has(key)) toggleSelectedKanjiChar(key);
                    }
                    if (marks[current.id] === "unknown") setMark(current.id, null);
                    setFlipped(false);
                  }}
                >
                  Bỏ khỏi đã chọn
                </button>
                {marks[current.id] ? (
                  <>
                    <span>·</span>
                    <button
                      type="button"
                      className="underline"
                      onClick={() => setMark(current.id, null)}
                    >
                      Bỏ đánh dấu nhớ
                    </button>
                  </>
                ) : null}
              </>
            ) : (
              <>
                <span>·</span>
                <button
                  type="button"
                  disabled={!marks[current.id]}
                  className={marks[current.id] ? "underline" : "cursor-not-allowed opacity-45"}
                  onClick={() => setMark(current.id, null)}
                >
                  Bỏ đánh dấu
                </button>
              </>
            )}
          </p>
        </>
      )}
    </section>
  );
}

/* ------------------------------ Kanji ------------------------------ */

function KanjiSection() {
  const { lesson, selectedKanjiChars, toggleSelectedKanjiChar } = useLesson();
  const [hideJp, setHideJp] = useState(false);
  const [hideVi, setHideVi] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const compoundIdByKey = useMemo(() => buildKanjiCompoundData(lesson).idByKey, [lesson]);
  const toggleReveal = (key: string) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <section aria-label="Kanji">
      <SectionTitle no="3" title={`Kanji mới (${lesson.kanji.length})`} />
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={hideJp}
          onClick={() => setHideJp((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideJp ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          {hideJp ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn từ
        </button>
        <button
          type="button"
          aria-pressed={hideVi}
          onClick={() => setHideVi((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideVi ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
        >
          {hideVi ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn nghĩa
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {lesson.kanji.map((k, i) => (
          <KanjiCard
            key={k.char}
            k={k}
            index={i}
            hideJp={hideJp}
            hideVi={hideVi}
            revealed={revealed}
            onToggleReveal={toggleReveal}
            selectedKeys={selectedKanjiChars}
            onToggleCompound={toggleSelectedKanjiChar}
            compoundIdByKey={compoundIdByKey}
          />
        ))}
      </div>
    </section>
  );
}

function KanjiCard({
  k,
  index,
  hideJp,
  hideVi,
  revealed,
  onToggleReveal,
  selectedKeys,
  onToggleCompound,
  compoundIdByKey,
}: {
  k: KanjiItem;
  index: number;
  hideJp: boolean;
  hideVi: boolean;
  revealed: Set<string>;
  onToggleReveal: (key: string) => void;
  selectedKeys: Set<string>;
  onToggleCompound: (compoundKey: string) => void;
  compoundIdByKey: Map<string, string>;
}) {
  const [writeRun, setWriteRun] = useState(0);
  const mainHidden = hideJp && !revealed.has(`${k.char}:main`);
  const mainViHidden = hideVi && !revealed.has(`${k.char}:mainVi`);
  return (
    <article
      className="kanji-card rounded-[var(--radius)] bg-[var(--surface)] p-4"
      style={{ "--i": index } as CSSProperties}
    >
      <div className="flex items-start gap-4">
        <button
          type="button"
          aria-label={mainHidden ? `Hiện chữ ${k.char}` : `Xem lại hiệu ứng viết chữ ${k.char}`}
          onClick={() => (mainHidden ? onToggleReveal(`${k.char}:main`) : setWriteRun((n) => n + 1))}
          className="shrink-0 rounded-[var(--radius)] px-1"
        >
          {mainHidden ? (
            <span className="jp inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--surface2)] text-xl tracking-widest text-[var(--dim)]">
              ・・
            </span>
          ) : (
            <span key={writeRun} className="kanji-write jp text-5xl font-bold leading-none">
              {k.char}
            </span>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="jp text-sm text-[var(--peach)]">
              {k.on} ・ {k.kun}
            </p>
            <ReviewBadge isReview={k.isReview} />
          </div>
          <button
            type="button"
            aria-label={mainViHidden ? `Hiện nghĩa: ${k.char}` : undefined}
            onClick={() => mainViHidden && onToggleReveal(`${k.char}:mainVi`)}
            className="block text-left"
          >
            {mainViHidden ? (
              <span className="text-sm tracking-widest text-[var(--dim)]">・・・・・・</span>
            ) : (
              <span className="text-sm text-[var(--dim)]">{k.vi}</span>
            )}
          </button>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3">
        {k.compounds.map((c, j) => {
          const baseKey = `${k.char}:${c.jp}`;
          const compoundKey = kanjiCompoundKey(k.char, c.jp);
          const compoundId = compoundIdByKey.get(compoundKey);
          const compoundSelected = selectedKeys.has(compoundKey);
          const jpHidden = hideJp && !revealed.has(`${baseKey}:jp`);
          const viHidden = hideVi && !revealed.has(`${baseKey}:vi`);
          return (
            <li
              key={c.jp}
              className="kanji-compound flex flex-wrap items-center gap-1.5 sm:gap-2"
              style={{ "--j": j } as CSSProperties}
            >
              <span className="min-w-0 flex-1 basis-40">
                <button
                  type="button"
                  aria-label={jpHidden ? `Hiện từ ghép: ${c.jp}` : undefined}
                  onClick={() => jpHidden && onToggleReveal(`${baseKey}:jp`)}
                  className="text-left"
                >
                  {jpHidden ? (
                    <span className="jp text-base tracking-widest text-[var(--dim)]">・・・・</span>
                  ) : (
                    <WordJp jp={c.jp} reading={c.reading} className="text-base" />
                  )}
                </button>{" "}
                <button
                  type="button"
                  aria-label={viHidden ? `Hiện nghĩa: ${c.jp}` : undefined}
                  onClick={() => viHidden && onToggleReveal(`${baseKey}:vi`)}
                  className="text-left"
                >
                  {viHidden ? (
                    <span className="text-sm tracking-widest text-[var(--dim)]">・・・・</span>
                  ) : (
                    <span className="text-sm text-[var(--dim)]">{c.vi}</span>
                  )}
                </button>
              </span>
              {compoundId ? <MarkBtns wordId={compoundId} compact /> : null}
              <button
                type="button"
                aria-label={`${compoundSelected ? "Bỏ" : "Thêm"} ${c.jp} vào Flashcard`}
                aria-pressed={compoundSelected}
                onClick={() => onToggleCompound(compoundKey)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${compoundSelected ? "bg-[var(--teal)] text-white" : "bg-[var(--surface2)] text-[var(--text)] hover:bg-[var(--border)]"}`}
              >
                {compoundSelected ? "Đã thêm" : "＋ Flashcard"}
              </button>
              <SpeakBtn text={c.jp} label={`Nghe từ ${c.jp}`} size={15} />
            </li>
          );
        })}
      </ul>
    </article>
  );
}

/* ------------------------------ Số đếm ------------------------------ */

function NumberTable({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; jp: string; reading: string }[];
}) {
  return (
    <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
      <h3 className="mb-3 font-bold text-[var(--peach)]">{title}</h3>
      <ul className="grid grid-cols-2 gap-x-4">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-1.5 border-b border-[var(--border)] py-1.5 last:border-0">
            <span className="w-16 shrink-0 text-xs text-[var(--dim)]">{r.label}</span>
            <span className="min-w-0 flex-1">
              <WordJp jp={r.jp} reading={r.reading} className="text-base" />
            </span>
            <SpeakBtn text={r.reading} label={`Nghe ${r.jp}`} size={14} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function NumbersSection() {
  const { lesson } = useLesson();
  return (
    <section aria-label={lesson.numbersTitle}>
      <SectionTitle no="6" title={lesson.numbersTitle} sub={lesson.numbersSub} />
      <div className="grid gap-3 lg:grid-cols-2">
        {lesson.numberTables.map((t) => (
          <NumberTable key={t.title} title={t.title} rows={t.rows} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Ngữ pháp ------------------------------ */

function PriorityBadge({ priority }: { priority?: 1 | 2 | 3 }) {
  const p = priority ?? 2;
  if (p === 1) {
    return (
      <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
        Ưu tiên 1
      </span>
    );
  }
  if (p === 2) {
    return (
      <span className="rounded-full bg-[var(--teal-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--teal)]">
        Ưu tiên 2
      </span>
    );
  }
  return (
    <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">
      Ưu tiên 3
    </span>
  );
}

function InlineComparisonCard({ tbl }: { tbl: GrammarComparisonTable }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--teal)]/45 bg-[var(--surface)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] bg-[var(--surface2)] px-4 py-2.5">
        <span className="rounded-full bg-[var(--teal-soft)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--teal)]">
          So sánh mẫu dễ lẫn
        </span>
        <h3 className="text-sm font-bold text-[var(--accent)] md:text-base">{tbl.title}</h3>
      </div>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface2)]/60 text-xs uppercase tracking-wide text-[var(--dim)]">
              <th className="w-[13%] px-3 py-2 font-bold">Mẫu</th>
              <th className="w-[21%] px-3 py-2 font-bold">Cách chia chi tiết</th>
              <th className="w-[22%] px-3 py-2 font-bold">Dùng khi nào</th>
              <th className="w-[22%] px-3 py-2 font-bold">Khác nhau &amp; lỗi hay sai</th>
              <th className="w-[22%] px-3 py-2 font-bold">Ví dụ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {tbl.rows.map((row, ri) => (
              <tr key={ri} className="align-top transition-colors hover:bg-[var(--surface2)]/40">
                <td className="jp px-3 py-2.5 font-bold text-[var(--peach)] whitespace-nowrap">{row.pattern}</td>
                <td className="jp px-3 py-2.5 text-xs font-medium leading-relaxed">{row.formula}</td>
                <td className="px-3 py-2.5 text-xs leading-relaxed">{row.whenToUse}</td>
                <td className="px-3 py-2.5 text-xs leading-relaxed text-[var(--dim)]">{row.difference}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="jp text-sm font-medium"><Furi text={row.exampleJp} /></p>
                      <p className="mt-0.5 text-xs text-[var(--dim)]">{row.exampleVi}</p>
                    </div>
                    <SpeakBtn text={row.exampleJp} label={`Nghe ví dụ ${row.pattern}`} size={15} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="divide-y divide-[var(--border)] md:hidden">
        {tbl.rows.map((row, ri) => (
          <div key={ri} className="p-3 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="jp font-bold text-[var(--peach)]">{row.pattern}</span>
              <SpeakBtn text={row.exampleJp} label={`Nghe ví dụ ${row.pattern}`} size={15} />
            </div>
            <p className="jp mt-1 text-xs font-semibold text-[var(--accent)]">Cách chia: {row.formula}</p>
            <p className="mt-1.5 text-xs leading-relaxed"><span className="font-bold">Dùng khi nào:</span> {row.whenToUse}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]"><span className="font-bold text-[var(--text)]">Khác nhau &amp; lưu ý:</span> {row.difference}</p>
            <div className="mt-2 border-t border-dashed border-[var(--border)] pt-1.5">
              <p className="jp text-sm font-medium"><Furi text={row.exampleJp} /></p>
              <p className="text-xs text-[var(--dim)]">{row.exampleVi}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GrammarSection() {
  const { lesson, selectedVocabIds, toggleSelectedVocab } = useLesson();
  const [starred, setStarred] = useState<Set<string>>(() => {
    try { return new Set(JSON.parse(localStorage.getItem(`nihongo16-starred-grammar-${lesson.id}`) ?? "[]") as string[]); } catch { return new Set(); }
  });
  const [starredOnly, setStarredOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState<0 | 1 | 2 | 3>(0);
  const toggleStar = (id: string) => setStarred((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem(`nihongo16-starred-grammar-${lesson.id}`, JSON.stringify([...next])); } catch { /* ignore */ }
    return next;
  });
  const newCount = lesson.grammar.filter((g) => !g.isReview).length;
  const p1Count = lesson.grammar.filter((g) => (g.priority ?? 2) === 1).length;
  const p2Count = lesson.grammar.filter((g) => (g.priority ?? 2) === 2).length;
  const p3Count = lesson.grammar.filter((g) => (g.priority ?? 2) === 3).length;
  const items = lesson.grammar.filter(
    (g) =>
      (!starredOnly || starred.has(g.id)) &&
      (!newOnly || !g.isReview) &&
      (priorityFilter === 0 || (g.priority ?? 2) === priorityFilter),
  );
  const tablesAfterIndex = new Map<number, GrammarComparisonTable[]>();
  const matchesAnchor = (title: string, anchors?: string[]) => {
    if (!anchors?.length) return false;
    const cleanTitle = title.replace(/[\s　]/g, "").toLowerCase();
    const canon = grammarCanonicalKey(title);
    return anchors.some((a) => {
      const cleanA = a.replace(/[\s　]/g, "").toLowerCase();
      return canon === cleanA || cleanTitle.includes(cleanA) || grammarCanonicalKey(a) === canon;
    });
  };
  for (const tbl of lesson.comparisonTables ?? []) {
    let lastMatch = -1;
    for (let i = 0; i < items.length; i++) {
      if (matchesAnchor(items[i]!.title, tbl.anchorPatterns)) lastMatch = i;
    }
    if (lastMatch >= 0) {
      const bucket = tablesAfterIndex.get(lastMatch) ?? [];
      bucket.push(tbl);
      tablesAfterIndex.set(lastMatch, bucket);
    }
  }
  return (
    <section aria-label="Ngữ pháp">
      <SectionTitle
        no="5"
        title={newCount < lesson.grammar.length ? `Ngữ pháp (${lesson.grammar.length} · ${newCount} mới)` : `Ngữ pháp (${lesson.grammar.length})`}
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={priorityFilter === 0} onClick={() => setPriorityFilter(0)} className={`rounded-full px-3.5 py-2 text-sm font-semibold ${priorityFilter === 0 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}>Tất cả ({lesson.grammar.length})</button>
        {p1Count > 0 ? <button type="button" aria-pressed={priorityFilter === 1} onClick={() => setPriorityFilter(1)} className={`rounded-full px-3.5 py-2 text-sm font-semibold ${priorityFilter === 1 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}>Ưu tiên 1 ({p1Count})</button> : null}
        {p2Count > 0 ? <button type="button" aria-pressed={priorityFilter === 2} onClick={() => setPriorityFilter(2)} className={`rounded-full px-3.5 py-2 text-sm font-semibold ${priorityFilter === 2 ? "bg-[var(--teal)] text-white" : "bg-[var(--surface)]"}`}>Ưu tiên 2 ({p2Count})</button> : null}
        {p3Count > 0 ? <button type="button" aria-pressed={priorityFilter === 3} onClick={() => setPriorityFilter(3)} className={`rounded-full px-3.5 py-2 text-sm font-semibold ${priorityFilter === 3 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}>Ưu tiên 3 ({p3Count})</button> : null}
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={starredOnly} onClick={() => setStarredOnly((value) => !value)} className={`rounded-full px-4 py-2 text-sm font-semibold ${starredOnly ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}>{starredOnly ? "★" : "☆"} Chỉ học đã gắn sao ({starred.size})</button>
        {newCount < lesson.grammar.length ? (
          <button type="button" aria-pressed={newOnly} onClick={() => setNewOnly((value) => !value)} className={`rounded-full px-4 py-2 text-sm font-semibold ${newOnly ? "bg-[var(--teal)] text-white" : "bg-[var(--surface)]"}`}>Chỉ mục Mới ({newCount})</button>
        ) : null}
      </div>
      {items.length === 0 ? <p role="status" className="rounded-[var(--radius)] bg-[var(--surface)] p-5 text-sm">{starredOnly ? "Chưa gắn sao mẫu nào. Bấm ☆ ở mẫu muốn học riêng." : "Không có mẫu ngữ pháp phù hợp bộ lọc."}</p> : <div className="space-y-4">
        {items.map((g, i) => {
          const isSelected = selectedVocabIds.has(g.id);
          return (
          <div key={g.id} className="space-y-3">
            <article className={`overflow-hidden rounded-[var(--radius)] border bg-[var(--surface)] ${starred.has(g.id) ? "border-[var(--accent)]" : "border-[var(--border)]"}`}>
              <header className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Mẫu {i + 1}</p><PriorityBadge priority={g.priority} /><ReviewBadge isReview={g.isReview} /></div>
                  <h3 className="mt-1 text-lg font-bold text-[var(--accent)]"><Furi text={g.title} /></h3>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <button type="button" aria-label={starred.has(g.id) ? `Bỏ sao ${g.title}` : `Gắn sao ${g.title}`} aria-pressed={starred.has(g.id)} onClick={() => toggleStar(g.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface2)] text-lg text-[var(--peach)]">{starred.has(g.id) ? "★" : "☆"}</button>
                  <MarkBtns wordId={g.id} />
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleSelectedVocab(g.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${isSelected ? "bg-[var(--teal)] text-white" : "bg-[var(--surface2)]"}`}
                  >
                    {isSelected ? "Đã thêm" : "＋ Flashcard"}
                  </button>
                </div>
              </header>
              <div className="space-y-3 p-4">
                <div className="rounded-[var(--radius)] bg-[var(--surface2)] p-3"><p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Công thức</p><p className="jp mt-1 text-lg font-semibold">{g.formula}</p></div>
                <div><p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Dùng để</p><p className="mt-1 leading-relaxed">{g.useVi}</p></div>
                <div><p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Ví dụ</p><div className="space-y-2">{g.examples.slice(0, 2).map((ex, j) => <div key={j} className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] p-3"><div className="min-w-0 flex-1"><p className="jp text-base font-medium"><Furi text={ex.jp} /></p><p className="mt-1 text-sm text-[var(--dim)]">{ex.vi}</p></div><SpeakBtn text={ex.jp} label={`Nghe ví dụ ${j + 1} của mẫu ${g.title}`} size={16} /></div>)}</div></div>
              </div>
            </article>
            {tablesAfterIndex.get(i)?.map((tbl) => (
              <InlineComparisonCard key={tbl.id} tbl={tbl} />
            ))}
          </div>
          );
        })}
      </div>}
    </section>
  );
}

/* --------------------------- Lỗi thường gặp --------------------------- */

function MistakesSection() {
  const { lesson } = useLesson();
  return (
    <section aria-label="Lỗi thường gặp">
      <SectionTitle no="8" title="Lỗi thường gặp" />
      <ul className="space-y-3">
        {lesson.mistakes.map((m, i) => (
          <li key={i} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <p className="flex items-start gap-2 text-base">
              <X className="mt-1 shrink-0 text-[var(--bad)]" size={18} />
              <Furi text={m.wrong} />
            </p>
            <p className="mt-1.5 flex items-start gap-2 text-base">
              <Check className="mt-1 shrink-0 text-[var(--good)]" size={18} />
              <Furi text={m.right} />
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">{m.why}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------ Hội thoại ------------------------------ */

type RoleMode = "both" | "playStudent" | "playTeacher";
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5];
const GAPS = [0.2, 0.6, 1, 1.6];

function DialogueSection() {
  const { lesson } = useLesson();
  const dialogues = lesson.dialogues;
  const [dlgId, setDlgId] = useState(() => dialogues[0]!.id);
  const dlg = dialogues.find((d) => d.id === dlgId) ?? dialogues[0]!;
  const [showVi, setShowVi] = useState(false);
  const [hideText, setHideText] = useState(false);
  const [roleMode, setRoleMode] = useState<RoleMode>("both");
  const [speed, setSpeed] = useState(1);
  const [gap, setGap] = useState(0.6);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState("");
  const [current, setCurrent] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const tokenRef = useRef(0);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement | null>(null);
  // Khung chức năng ghim ngay dưới thanh tab chính: đo chiều cao thật của
  // thanh tab (nó xuống dòng khác nhau theo bề ngang màn hình) để ghim đúng.
  const [barTop, setBarTop] = useState(64);

  const mutedRole: "teacher" | "student" | null =
    roleMode === "playStudent" ? "student" : roleMode === "playTeacher" ? "teacher" : null;

  const stop = useCallback(() => {
    tokenRef.current += 1;
    stopSpeak();
    setPlaying(false);
  }, []);

  useEffect(() => {
    stop();
    setCurrent(-1);
  }, [dlgId, stop]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => setVoices(japaneseVoices());
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  useEffect(() => {
    const measure = () => {
      const nav = document.querySelector('nav[aria-label="Các phần của bài học"]');
      if (nav) setBarTop(Math.round(nav.getBoundingClientRect().height));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Tự cuộn tới câu đang đọc: đưa câu đang đọc ra giữa màn hình.
  // Cách cũ dùng scrollIntoView block:"nearest" — câu chỉ hơi khuất ở mép
  // dưới là trình duyệt coi như "đã thấy" và không cuộn, nên đọc tới cuối
  // danh sách thì câu đang đọc trôi khỏi màn hình. block:"center" thì câu
  // nào đang đọc cũng được kéo vào giữa, vẫn nằm dưới khung chức năng ghim.
  useEffect(() => {
    if (current < 0 || !playing) return;
    lineRefs.current[current]?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [current, playing]);

  const playAll = async () => {
    if (playing) {
      stop();
      return;
    }
    const token = ++tokenRef.current;
    setPlaying(true);
    for (let i = 0; i < dlg.lines.length; i += 1) {
      if (tokenRef.current !== token) return;
      setCurrent(i);
      const line = dlg.lines[i]!;
      if (mutedRole === line.who) {
        await new Promise((r) => setTimeout(r, Math.round(1900 / speed)));
      } else {
        await speak(line.jp, speed, { role: line.who === "teacher" ? "A" : "B" });
        const next = dlg.lines[i + 1];
        if (next && tokenRef.current === token) {
          // Nghỉ giữa 2 lượt thoại theo nhịp tự nhiên của repo (câu hỏi, đệm lời,
          // ngập ngừng...), thanh trượt "Nghỉ giữa câu" chỉ còn là hệ số phóng to/thu nhỏ.
          const natural = turnGapMs(line.jp, next.jp, next.who === line.who);
          await new Promise((r) => setTimeout(r, Math.round(natural * (gap / 0.6))));
        }
      }
    }
    if (tokenRef.current === token) {
      setPlaying(false);
      setCurrent(-1);
    }
  };

  const nameOf = (who: "teacher" | "student") =>
    who === "student" ? dlg.studentName : dlg.partnerName;
  const imgOf = (who: "teacher" | "student") =>
    who === "student" || (who === "teacher" && dlg.partnerIsStudent) ? studentImg : teacherImg;
  const currentLine = current >= 0 ? dlg.lines[current] : undefined;

  return (
    <section aria-label="Hội thoại">
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {dialogues.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === dlgId}
            onClick={() => setDlgId(d.id)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap ${d.id === dlgId ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
          >
            {i + 1}. {d.title}
          </button>
        ))}
      </div>

      <p className="mb-3 text-sm text-[var(--dim)]">{dlg.scene}</p>

      <div className="mb-4 rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">
          Từ sẽ gặp trong hội thoại — học trước khi nghe
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {dlg.prepWordIds.map((id) => {
            const w = lesson.allWords.find((x) => x.id === id);
            if (!w) return null;
            return (
              <span key={id} className="inline-flex items-center gap-2 rounded-full bg-[var(--surface2)] py-1 pr-1 pl-3">
                <span>
                  <WordJp jp={w.jp} reading={w.reading} className="text-sm font-medium" />{" "}
                  <span className="text-xs text-[var(--dim)]">{w.vi}</span>
                </span>
                <SpeakBtn text={w.jp} label={`Nghe từ ${w.jp}`} size={14} />
              </span>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          Cả hội thoại chỉ dùng từ vựng, động từ và ngữ pháp của chính bài này — không có từ mới bất ngờ.
        </p>
      </div>

      {/* Sân khấu 2 nhân vật đối diện nhau */}
      <div className="mb-4 rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <div className="flex items-end justify-between gap-2">
          <figure className={`text-center transition ${currentLine?.who === "teacher" ? "" : "opacity-60"}`}>
            <img
              src={imgOf("teacher")}
              alt={dlg.partnerIsStudent ? `Bạn ${dlg.partnerName}` : `Cô ${dlg.partnerName}`}
              className={`h-24 w-24 rounded-full border-2 object-cover sm:h-28 sm:w-28 ${currentLine?.who === "teacher" ? "border-[var(--accent)]" : "border-transparent"}`}
            />
            <figcaption className="jp mt-1 text-sm font-semibold">{dlg.partnerName}</figcaption>
          </figure>
          <div className="mb-8 min-w-0 flex-1 px-1">
            {currentLine ? (
              <div className="relative rounded-2xl bg-[var(--surface2)] p-3 text-center">
                {hideText ? (
                  <span className="tracking-widest text-[var(--dim)]">・・・・・・</span>
                ) : (
                  <Furi text={currentLine.jp} className="text-base leading-relaxed" />
                )}
                {showVi && !hideText ? (
                  <span className="mt-1 block text-xs text-[var(--dim)]">{currentLine.vi}</span>
                ) : null}
              </div>
            ) : (
              <p className="text-center text-sm text-[var(--dim)]">Bấm Nghe cả bài để bắt đầu</p>
            )}
          </div>
          <figure className={`text-center transition ${currentLine?.who === "student" ? "" : "opacity-60"}`}>
            <img
              src={studentImg}
              alt={`Học sinh ${dlg.studentName}`}
              className={`h-24 w-24 rounded-full border-2 object-cover sm:h-28 sm:w-28 ${currentLine?.who === "student" ? "border-[var(--accent)]" : "border-transparent"}`}
            />
            <figcaption className="jp mt-1 text-sm font-semibold">{dlg.studentName}</figcaption>
          </figure>
        </div>
      </div>

      {/* Điều khiển: khung ghim đứng dưới thanh tab khi cuộn xuống, để thao
          tác (dừng / dịch / ẩn chữ / tốc độ...) lúc nào cũng trong tầm tay. */}
      <div
        ref={barRef}
        className="sticky z-10 mb-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-lg backdrop-blur"
        style={{ top: barTop + 6 }}
      >
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void playAll()}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
        >
          <Volume2 size={16} /> {playing ? "Dừng" : "Nghe cả bài"}
        </button>
        <button
          type="button"
          aria-pressed={showVi}
          onClick={() => setShowVi((v) => !v)}
          className={`rounded-full px-3.5 py-2 text-sm font-semibold ${showVi ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)]"}`}
        >
          Dịch Việt
        </button>
        <button
          type="button"
          aria-pressed={hideText}
          onClick={() => setHideText((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideText ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)]"}`}
        >
          {hideText ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn chữ
        </button>
        <label className="inline-flex items-center gap-2 text-sm">
          <span className="text-[var(--dim)]">Tốc độ</span>
          <input
            type="range"
            aria-label="Tốc độ phát hội thoại"
            min={0.5}
            max={1.5}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-28 cursor-pointer accent-[var(--accent)] sm:w-36"
          />
          <span className="w-11 shrink-0 font-semibold">{Number(speed.toFixed(2))}x</span>
        </label>
        <label className="inline-flex items-center gap-1.5 text-sm">
          <span className="text-[var(--dim)]">Vai</span>
          <select
            aria-label="Chế độ nhập vai"
            value={roleMode}
            onChange={(e) => setRoleMode(e.target.value as RoleMode)}
            className="rounded-full bg-[var(--surface2)] px-2.5 py-2 font-semibold"
          >
            <option value="both">Nghe cả hai vai</option>
            <option value="playStudent">Đóng vai {dlg.studentName} (tự nói)</option>
            <option value="playTeacher">Đóng vai {dlg.partnerName} (tự nói)</option>
          </select>
        </label>
        <label className="inline-flex items-center gap-1.5 text-sm">
          <span className="text-[var(--dim)]">Nghỉ giữa câu</span>
          <select
            aria-label="Khoảng nghỉ giữa các câu hội thoại"
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="rounded-full bg-[var(--surface2)] px-2.5 py-2 font-semibold"
          >
            {GAPS.map((g) => (
              <option key={g} value={g}>{g}s</option>
            ))}
          </select>
        </label>
        {voices.length > 1 ? (
          <label className="inline-flex items-center gap-1.5 text-sm">
            <span className="text-[var(--dim)]">Giọng đọc</span>
            <select
              aria-label="Chọn giọng đọc tiếng Nhật"
              value={voiceURI}
              onChange={(e) => {
                setVoiceURI(e.target.value);
                setPreferredVoice(e.target.value || null);
              }}
              className="max-w-44 rounded-full bg-[var(--surface2)] px-2.5 py-2 font-semibold"
            >
              <option value="">Mặc định (giọng hay nhất)</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>{friendlyVoiceName(v)}</option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      {mutedRole ? (
        <p className="mt-2.5 text-sm text-[var(--peach)]">
          Đang ở chế độ nhập vai: tới lượt {nameOf(mutedRole)} thì máy sẽ im lặng — bạn tự nói câu đó, máy chờ rồi mới đọc tiếp.
        </p>
      ) : null}
      </div>

      <ol className="space-y-3">
        {dlg.lines.map((line, i) => {
          const isStudent = line.who === "student";
          return (
          <li
            key={i}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            className={`flex items-end gap-2 ${isStudent ? "flex-row-reverse" : ""}`}
          >
            <img
              src={imgOf(line.who)}
              alt=""
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />
            <div className={`min-w-0 max-w-[78%] ${isStudent ? "text-right" : ""}`}>
              <p className="jp mb-1 px-1 text-xs font-bold text-[var(--peach)]">{nameOf(line.who)}</p>
              <div
                className={`inline-block rounded-2xl px-3.5 py-2.5 text-left transition ${
                  isStudent ? "rounded-br-sm" : "rounded-bl-sm"
                } ${i === current ? "ring-2 ring-[var(--accent)]" : ""}`}
                style={{
                  background: isStudent
                    ? "color-mix(in srgb, var(--accent) 20%, var(--surface))"
                    : "var(--surface)",
                }}
              >
                {hideText ? (
                  <p className="tracking-widest text-[var(--dim)]">・・・・・・</p>
                ) : (
                  <>
                    <p className="text-base leading-relaxed">
                      <Furi text={line.jp} />
                    </p>
                    {showVi ? <p className="mt-0.5 text-sm text-[var(--dim)]">{line.vi}</p> : null}
                  </>
                )}
              </div>
            </div>
            <SpeakBtn text={line.jp} label={`Nghe lại câu ${i + 1} của ${nameOf(line.who)}`} rate={speed} size={16} role={line.who === "teacher" ? "A" : "B"} />
          </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------ Luyện nghe ------------------------------ */

function ListeningSection() {
  const { lesson } = useLesson();
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [speed, setSpeed] = useState(1);

  return (
    <section aria-label="Luyện nghe">
      <SectionTitle
        no=""
        title="Luyện nghe 3 lượt"
        sub="3 lượt: nghe không nhìn chữ → đối chiếu chữ → nghe lại và nói theo."
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="inline-flex items-center gap-1.5 text-sm">
          <span className="text-[var(--dim)]">Tốc độ nghe</span>
          <select
            aria-label="Tốc độ phát bài nghe"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="rounded-full bg-[var(--surface)] px-2.5 py-2 font-semibold"
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>{s}x</option>
            ))}
          </select>
        </label>
        <span className="text-xs text-[var(--dim)]">Lượt 3 tự động chậm hơn một chút để bạn nói theo.</span>
      </div>
      <div className="space-y-4">
        {lesson.listening.map((item) => {
          const pick = chosen[item.id];
          const isRevealed = revealed.has(item.id);
          return (
            <article key={item.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
              <h3 className="flex items-center gap-2 font-bold">
                <Headphones size={18} className="text-[var(--accent)]" /> {item.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void speak(item.jp, speed)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
                >
                  <Volume2 size={16} /> Lượt 1 · Nghe
                </button>
                <button
                  type="button"
                  aria-pressed={isRevealed}
                  onClick={() =>
                    setRevealed((prev) => {
                      const next = new Set(prev);
                      if (next.has(item.id)) next.delete(item.id);
                      else next.add(item.id);
                      return next;
                    })
                  }
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold ${isRevealed ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)]"}`}
                >
                  Lượt 2 · {isRevealed ? "Ẩn chữ" : "Hiện chữ"}
                </button>
                <button
                  type="button"
                  onClick={() => void speak(item.jp, Math.max(0.5, speed * 0.75))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2 text-sm font-semibold"
                >
                  <Mic size={16} /> Lượt 3 · Nghe chậm và nói theo
                </button>
              </div>
              {isRevealed ? (
                <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface2)] p-3">
                  <p className="text-base leading-relaxed">
                    <Furi text={item.jp} />
                  </p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{item.vi}</p>
                </div>
              ) : null}
              <p className="mt-3 font-semibold">{item.question}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {item.options.map((opt, oi) => {
                  const isAnswer = oi === item.answer;
                  const isPicked = pick === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() => setChosen((c) => ({ ...c, [item.id]: oi }))}
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${
                        pick !== undefined && isAnswer
                          ? "bg-[var(--good)] text-white"
                          : isPicked
                            ? "bg-[var(--bad)] text-white"
                            : "bg-[var(--surface2)] hover:bg-[var(--border)]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {pick !== undefined ? (
                <p className={`mt-2 text-sm ${pick === item.answer ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                  {pick === item.answer ? "Đúng rồi. " : "Chưa đúng. "}
                  <span className="text-[var(--text)]">{item.explain}</span>
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------ Luyện nói ------------------------------ */

function SpeakingSection() {
  const { lesson } = useLesson();
  const dialogues = lesson.dialogues;
  const [dlgId, setDlgId] = useState(() => dialogues[0]!.id);
  const dlg: Dialogue = dialogues.find((d) => d.id === dlgId) ?? dialogues[0]!;
  const [current, setCurrent] = useState(-1);
  const [running, setRunning] = useState(false);
  const tokenRef = useRef(0);

  const stop = useCallback(() => {
    tokenRef.current += 1;
    stopSpeak();
    setRunning(false);
  }, []);

  useEffect(() => {
    stop();
    setCurrent(-1);
  }, [dlgId, stop]);

  const runAll = async () => {
    if (running) {
      stop();
      return;
    }
    const token = ++tokenRef.current;
    setRunning(true);
    for (let i = 0; i < dlg.lines.length; i += 1) {
      if (tokenRef.current !== token) return;
      setCurrent(i);
      await speak(dlg.lines[i]!.jp, 0.85, { role: dlg.lines[i]!.who === "teacher" ? "A" : "B" });
      if (tokenRef.current !== token) return;
      await new Promise((r) => setTimeout(r, 2100));
    }
    if (tokenRef.current === token) {
      setRunning(false);
      setCurrent(-1);
    }
  };

  return (
    <section aria-label="Luyện nói shadowing">
      <SectionTitle
        no=""
        title="Luyện nói · Shadowing"
        sub="Nghe 1 câu, nhắc theo thật to, rồi mới sang câu tiếp theo."
      />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {dialogues.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === dlgId}
            onClick={() => setDlgId(d.id)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap ${d.id === dlgId ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
          >
            {i + 1}. {d.title}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => void runAll()}
        className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
      >
        <Mic size={16} /> {running ? "Dừng luyện" : "Bắt đầu nói theo cả đoạn"}
      </button>
      <ol className="space-y-2">
        {dlg.lines.map((line, i) => (
          <li
            key={i}
            className={`flex items-start gap-2.5 rounded-[var(--radius)] p-3 ${i === current ? "bg-[var(--surface2)] ring-1 ring-[var(--accent)]" : "bg-[var(--surface)]"}`}
          >
            <span className="jp mt-0.5 w-16 shrink-0 text-xs font-bold text-[var(--peach)]">
              {line.who === "student" ? dlg.studentName : dlg.partnerName}
            </span>
            <p className="min-w-0 flex-1 text-base leading-relaxed">
              <Furi text={line.jp} />
            </p>
            <SpeakBtn text={line.jp} label={`Nghe chậm câu ${i + 1} để nói theo`} rate={0.7} size={16} role={line.who === "teacher" ? "A" : "B"} />
            <SpeakBtn text={line.jp} label={`Nghe tốc độ thường câu ${i + 1}`} rate={1} size={16} role={line.who === "teacher" ? "A" : "B"} />
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------ Đọc hiểu ------------------------------ */

function ReadingSection({ initialTarget }: { initialTarget?: { lessonId: string; readingIdx: number; seq: number } | null }) {
  const { lesson, furigana, selectedVocabIds, toggleSelectedVocab } = useLesson();
  const readings = useMemo(() => (lesson.readings?.length ? lesson.readings : [lesson.reading]), [lesson]);
  const [readingIdx, setReadingIdx] = useState(0);
  const [readingRate, setReadingRate] = useState(1);
  const [readingPlaying, setReadingPlaying] = useState(false);
  const [selectedToken, setSelectedToken] = useState<{ paraIdx: number; entry: VocabIndexEntry } | null>(null);

  useEffect(() => {
    setSelectedToken(null);
  }, [readingIdx, lesson.id]);

  useEffect(() => {
    if (!initialTarget || initialTarget.lessonId !== lesson.id) return;
    if (initialTarget.readingIdx >= 0 && initialTarget.readingIdx < readings.length) {
      setReadingIdx(initialTarget.readingIdx);
      setSelectedToken(null);
    }
  }, [initialTarget, lesson.id, readings.length]);

  const reading = readings[Math.min(readingIdx, Math.max(0, readings.length - 1))] ?? lesson.reading;
  const toggleReadingAudio = () => {
    if (readingPlaying) {
      stopSpeak();
      setReadingPlaying(false);
      return;
    }
    setReadingPlaying(true);
    void speakQueue(reading.paragraphs, readingRate, () => setReadingPlaying(false));
  };
  const [chosenByReading, setChosenByReading] = useState<Record<number, Record<number, number>>>({});
  const chosen = chosenByReading[readingIdx] ?? {};
  const setChosen = (updater: (c: Record<number, number>) => Record<number, number>) =>
    setChosenByReading((all) => ({ ...all, [readingIdx]: updater(all[readingIdx] ?? {}) }));

  const tokenizedParagraphs = useMemo(
    () => reading.paragraphs.map((p) => tokenizeFuriWithVocab(p, lesson)),
    [reading.paragraphs, lesson],
  );

  return (
    <section aria-label="Đọc hiểu">
      <SectionTitle no="7" title={`Đọc hiểu · ${reading.title}`} />
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Chọn bài đọc">
        {readings.map((_r, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={i === readingIdx}
            onClick={() => {
              if (readingPlaying) { stopSpeak(); setReadingPlaying(false); }
              setReadingIdx(i);
            }}
            className={`rounded-full px-3.5 py-2 text-sm font-bold ${
              i === readingIdx
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--surface)] text-[var(--text)]"
            }`}
          >
            Bài đọc {i + 1}
          </button>
        ))}
      </div>
      <article className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleReadingAudio}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${readingPlaying ? "bg-[var(--bad)] text-white" : "bg-[var(--surface2)] text-[var(--text)]"}`}
            >
              {readingPlaying ? <Square size={15} /> : <Volume2 size={16} />}
              {readingPlaying ? "Dừng" : "Nghe"}
            </button>
            <select
              aria-label="Tốc độ đọc"
              value={readingRate}
              onChange={(event) => setReadingRate(Number(event.target.value))}
              className="rounded-full bg-[var(--surface2)] px-2.5 py-2 text-sm font-semibold"
            >
              <option value={0.7}>0.7x</option>
              <option value={1}>1.0x</option>
              <option value={1.5}>1.5x</option>
            </select>
          </div>
          <span className="text-xs font-semibold text-[var(--dim)]">{reading.paragraphs.length} câu · {reading.questions.length} câu hỏi</span>
        </div>
        {reading.paragraphs.map((p, i) => {
          const toks = tokenizedParagraphs[i] ?? [];
          const activeEntry = selectedToken?.paraIdx === i ? selectedToken.entry : null;
          return (
            <div key={i} className="mb-3 last:mb-0">
              <div className="flex items-start gap-2">
                <p className="jp min-w-0 flex-1 text-lg leading-loose">
                  {toks.map((tok, ti) => {
                    const content = tok.segs.map((s, si) =>
                      s.reading && furigana ? (
                        <ruby key={si}>
                          {s.base}
                          <rt>{s.reading}</rt>
                        </ruby>
                      ) : (
                        <span key={si}>{s.base}</span>
                      ),
                    );
                    if (tok.kind === "vocab" && tok.entry) {
                      const entry = tok.entry;
                      const isPicked = activeEntry?.id === entry.id;
                      return (
                        <button
                          key={ti}
                          type="button"
                          onClick={() =>
                            setSelectedToken((cur) =>
                              cur?.paraIdx === i && cur.entry.id === entry.id ? null : { paraIdx: i, entry },
                            )
                          }
                          aria-label={`Tra từ ${entry.jp}: ${entry.vi}`}
                          className={`inline rounded border-b border-dashed px-0.5 text-left transition ${
                            isPicked
                              ? "border-[var(--teal)] bg-[var(--teal-soft)] font-semibold"
                              : "border-[var(--teal)]/65 hover:bg-[var(--teal-soft)]/70"
                          }`}
                        >
                          {content}
                        </button>
                      );
                    }
                    return <span key={ti}>{content}</span>;
                  })}
                </p>
                <SpeakBtn text={p} label={`Nghe câu ${i + 1} của bài đọc`} rate={readingRate} size={16} />
              </div>

              {activeEntry ? (
                <div
                  role="region"
                  aria-label={`Thông tin từ ${activeEntry.jp}`}
                  className="mt-2 rounded-[var(--radius)] border border-[var(--teal)]/45 bg-[var(--surface2)] p-3 text-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <WordJp jp={activeEntry.jp} reading={activeEntry.reading} className="text-lg font-bold" />
                        <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                          {activeEntry.kind === "verb"
                            ? `Động từ${activeEntry.verb ? ` · Nhóm ${activeEntry.verb.group}` : ""}`
                            : activeEntry.layer === "reference"
                              ? "Tham khảo"
                              : "Từ vựng lõi"}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-[var(--peach)]">{activeEntry.vi}</p>
                      {activeEntry.verb ? (
                        <p className="jp mt-1 text-xs text-[var(--dim)]">
                          ます: {activeEntry.verb.masu} · て: {activeEntry.verb.te} · {activeEntry.verb.particle}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <SpeakBtn text={plainText(activeEntry.jp)} label={`Nghe từ ${activeEntry.jp}`} size={15} />
                      <MarkBtns wordId={activeEntry.id} />
                      <button
                        type="button"
                        aria-pressed={selectedVocabIds.has(activeEntry.id)}
                        onClick={() => toggleSelectedVocab(activeEntry.id)}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          selectedVocabIds.has(activeEntry.id)
                            ? "bg-[var(--teal)] text-white"
                            : "bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--border)]"
                        }`}
                      >
                        {selectedVocabIds.has(activeEntry.id) ? "Đã thêm" : "＋ Flashcard"}
                      </button>
                      <button
                        type="button"
                        aria-label="Đóng tra cứu"
                        onClick={() => setSelectedToken(null)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)]"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </article>
      <div className="mt-4 space-y-4">
        {reading.questions.map((q, qi) => {
          const pick = chosen[qi];
          return (
            <article key={qi} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
              <p className="font-semibold">
                Câu {qi + 1}. <Furi text={q.q} />
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {q.options.map((opt, oi) => {
                  const isAnswer = oi === q.answer;
                  const isPicked = pick === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() => setChosen((c) => ({ ...c, [qi]: oi }))}
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${
                        pick !== undefined && isAnswer
                          ? "bg-[var(--good)] text-white"
                          : isPicked
                            ? "bg-[var(--bad)] text-white"
                            : "bg-[var(--surface2)] hover:bg-[var(--border)]"
                      }`}
                    >
                      <Furi text={opt} />
                    </button>
                  );
                })}
              </div>
              {pick !== undefined ? (
                <p className={`mt-2 text-sm ${pick === q.answer ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                  {pick === q.answer ? "Đúng rồi. " : "Chưa đúng. "}
                  <span className="text-[var(--text)]">{q.explain}</span>
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={readingIdx === 0}
          onClick={() => {
            if (readingPlaying) { stopSpeak(); setReadingPlaying(false); }
            setReadingIdx((i) => Math.max(0, i - 1));
          }}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold disabled:opacity-40"
        >
          <ChevronLeft size={15} /> Bài đọc trước
        </button>
        <span className="text-sm font-semibold text-[var(--dim)]">
          Bài {readingIdx + 1} / {readings.length}
        </span>
        <button
          type="button"
          disabled={readingIdx >= readings.length - 1}
          onClick={() => {
            if (readingPlaying) { stopSpeak(); setReadingPlaying(false); }
            setReadingIdx((i) => Math.min(readings.length - 1, i + 1));
          }}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold disabled:opacity-40"
        >
          Bài đọc tiếp <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------ Bài tập thêm ------------------------------ */

function QuizSection({ bestScore, bestTotal, onSaveScore }: { bestScore: number | null; bestTotal: number | null; onSaveScore: (score: number, total: number) => void }) {
  const { lesson } = useLesson();
  const quiz = useMemo(() => lesson.quiz.slice(0, 15), [lesson]);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [saved, setSaved] = useState(false);
  const saveScore = {
    isPending: false,
    mutate: (args: { score: number; total: number }) => {
      setSaved(true);
      onSaveScore(args.score, args.total);
    },
  };

  const answeredCount = answers.filter((a) => a !== null).length;
  const score = answers.reduce<number>(
    (acc, a, i) => acc + (a !== null && a === quiz[i]!.answer ? 1 : 0),
    0,
  );
  const allAnswered = answeredCount === quiz.length;

  useEffect(() => {
    if (allAnswered && !saved && !saveScore.isPending) {
      saveScore.mutate({ score, total: quiz.length });
    }
  }, [allAnswered, saved, saveScore, score, quiz.length]);

  const reset = () => {
    setAnswers(quiz.map(() => null));
    setSaved(false);
  };

  return (
    <section aria-label="Câu hỏi nhanh">
      <SectionTitle no="8" title={`Câu hỏi nhanh (${quiz.length} câu)`} />
      {bestScore !== null ? (
        <p className="mb-4 inline-block rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold">
          Điểm cao nhất: <span className="text-[var(--accent)]">{bestScore}/{bestTotal}</span>
        </p>
      ) : null}
      <div className="space-y-4">
        {quiz.map((q, qi) => {
          const pick = answers[qi] ?? null;
          return (
            <article key={qi} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{q.type}</p>
                {q.lessonRef ? (
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-bold text-[var(--accent)]">
                    {q.lessonRef}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 font-semibold">
                Câu {qi + 1}. <Furi text={q.q} />
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const isAnswer = oi === q.answer;
                  const isPicked = pick === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      aria-pressed={isPicked}
                      disabled={pick !== null}
                      onClick={() =>
                        setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))
                      }
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${
                        pick !== null && isAnswer
                          ? "bg-[var(--good)] text-white"
                          : isPicked
                            ? "bg-[var(--bad)] text-white"
                            : "bg-[var(--surface2)] hover:bg-[var(--border)]"
                      }`}
                    >
                      <Furi text={opt} />
                    </button>
                  );
                })}
              </div>
              {pick !== null ? (
                <p className={`mt-2 text-sm ${pick === q.answer ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                  {pick === q.answer ? "Đúng rồi. " : "Chưa đúng. "}
                  <span className="text-[var(--text)]">{q.explain}</span>
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
      <div className="mt-5 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-center">
        {allAnswered ? (
          <>
            <p className="text-lg font-bold">
              Kết quả: {score}/{quiz.length} câu đúng
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">
              {score === quiz.length
                ? `Xuất sắc — bạn đã nắm chắc Bài ${lesson.no} · ${lesson.titleVi}.`
                : "Xem lại các câu sai ở trên rồi làm lại để nâng điểm cao nhất."}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
          </>
        ) : (
          <p className="text-sm text-[var(--dim)]">
            Đã trả lời {answeredCount}/{quiz.length} câu — trả lời hết để xem kết quả và lưu điểm.
          </p>
        )}
      </div>
    </section>
  );
}

/* --------------------- Lộ trình N5 → N4 và cầu nối N4+ --------------------- */

function RoadmapSection() {
  return (
    <section aria-label="Lộ trình N5 đến N4 và cầu nối N4+">
      <SectionTitle
        no=""
        title="Lộ trình · 16 bài · N5 → N4 + cầu nối N4+"
        sub="Lộ trình hướng tới N4; phần cầu nối mở rộng một số nội dung đầu N3."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Tổng số bài", value: String(ROADMAP_TOTALS.lessons) },
          { label: "Mục từ vựng (mục tiêu)", value: `~${ROADMAP_TOTALS.vocab}` },
          { label: "Kanji (mục tiêu)", value: `~${ROADMAP_TOTALS.kanji}` },
          { label: "Mẫu ngữ pháp (mục tiêu)", value: `~${ROADMAP_TOTALS.grammar}` },
        ].map((s) => (
          <div key={s.label} className="rounded-[var(--radius)] bg-[var(--surface)] p-4 text-center">
            <p className="text-2xl font-extrabold text-[var(--accent)]">{s.value}</p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--dim)]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
        <h3 className="flex items-center gap-2 font-bold">
          <ShieldCheck size={19} className="text-[var(--accent)]" />
          Phạm vi khóa học
        </h3>
        <p className="mt-2 text-sm leading-relaxed">
          16 bài tạo thành lộ trình tự học N5 đến N4 theo chủ đề đời sống. Bài 16 thêm phần cầu nối N4+;
          các mục tiêu bên dưới là checklist nội dung, không phải chứng nhận bạn đã đạt JLPT.
        </p>
      </div>

      <h3 className="mb-2.5 flex items-center gap-2 text-base font-bold">
        <ListChecks size={18} className="text-[var(--accent)]" /> Bảng đối chiếu với chuẩn JLPT N4
      </h3>
      <div className="mb-6 space-y-2.5">
        {N4_COVERAGE.map((row) => (
          <article key={row.item} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <p className="font-bold text-[var(--peach)]">{row.item}</p>
            <div className="mt-2 grid gap-2 text-sm leading-relaxed sm:grid-cols-3">
              <p><span className="font-semibold text-[var(--dim)]">Chuẩn N4 thường cần: </span>{row.standard}</p>
              <p><span className="font-semibold text-[var(--dim)]">Lộ trình này: </span>{row.roadmap}</p>
              <p><span className="font-semibold text-[var(--dim)]">Cách kiểm chứng: </span>{row.check}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mb-2.5 flex items-center gap-2 text-base font-bold">
        <Flag size={18} className="text-[var(--accent)]" /> Danh sách 16 bài
      </h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        Cả 16 bài đã xong theo format Bài 1 — về Trang chủ để học.
      </p>
      <ol className="space-y-2.5">
        {ROADMAP_LESSONS.map((l) => (
          <li key={l.no} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-extrabold text-[var(--on-accent)]">{l.no}</span>
              <p className="min-w-0 flex-1 font-bold">
                {l.title} <span className="jp text-sm font-semibold text-[var(--peach)]">· {l.jpTitle}</span>
              </p>
              {l.status === "done" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--good)] px-2.5 py-1 text-xs font-bold text-white">
                  <CheckCircle2 size={13} /> {l.no === 1 ? "Đã xong — bài mẫu" : "Đã xong — học được ngay"}
                </span>
              ) : (
                <span className="rounded-full bg-[var(--surface2)] px-2.5 py-1 text-xs font-bold text-[var(--dim)]">
                  Theo mẫu Bài 1
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{l.topic}</p>
            <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold">
              <span className="rounded-full bg-[var(--surface2)] px-2 py-1">Mục tiêu: ~{l.vocabTarget} mục từ vựng</span>
              <span className="rounded-full bg-[var(--surface2)] px-2 py-1">~{l.kanjiTarget} kanji</span>
              <span className="rounded-full bg-[var(--surface2)] px-2 py-1">~{l.grammarTarget} mẫu ngữ pháp</span>
            </p>
            {l.note ? <p className="mt-2 text-xs leading-relaxed text-[var(--peach)]">{l.note}</p> : null}
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <h3 className="font-bold">Format mẫu của mỗi bài</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Mọi bài đều theo format của Bài 1:</p>
          <ul className="mt-2.5 space-y-2">
            {FORMAT_CHECKLIST.map((f) => (
              <li key={f} className="flex gap-2 text-sm leading-relaxed">
                <Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <h3 className="font-bold">Cấu trúc repo được giữ</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Làm trên repo nihon-go hiện tại:</p>
          <ul className="mt-2.5 space-y-2">
            {REPO_KEEP.map((f) => (
              <li key={f} className="flex gap-2 text-sm leading-relaxed">
                <Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------- Hướng dẫn cập nhật lên repo --------------------- */

function RepoGuideSection() {
  return (
    <section aria-label="Hướng dẫn cập nhật lên repo GitHub">
      <SectionTitle
        no=""
        title="Hướng dẫn cập nhật lên repo của bạn"
        sub="7 bước tự đẩy code lên GitHub của bạn, qua nhánh riêng rồi mới merge vào main."
      />
      <div className="mb-4 flex items-start gap-2.5 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-sm leading-relaxed">
        <GitBranch size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
        <p>
          Repo: <strong>github.com/minhmq2244/nihon-go</strong> — làm trên <strong>nhánh riêng</strong>,
          build thử OK rồi mới merge vào <strong>main</strong>.
        </p>
      </div>
      <ol className="space-y-3">
        {REPO_GUIDE_STEPS.map((s, i) => (
          <li key={s.title} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <h3 className="flex items-center gap-2 font-bold">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-extrabold text-[var(--on-accent)]">{i + 1}</span>
              {s.title.replace(/^Bước \d+ · /, "")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{s.body}</p>
            {s.code ? (
              <pre className="jp mt-2.5 overflow-x-auto rounded-[var(--radius)] bg-[var(--surface2)] p-3 text-sm leading-relaxed whitespace-pre">{s.code}</pre>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <h3 className="font-bold">Trước khi bấm Merge, tự kiểm tra nhanh 4 ô này</h3>
        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed">
          <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" /><span><code>npm test</code> và <code>npm run build</code> đều chạy xong, không báo lỗi đỏ.</span></li>
          <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" /><span>Đã mở thử bằng <code>npm run dev</code>: bấm qua được các bài ở trang chọn bài, flashcard chọn được từ vựng / động từ, hội thoại phát được tiếng.</span></li>
          <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" /><span>Nút Dark mode và nút Furigana bấm chuyển được bình thường.</span></li>
          <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[var(--good)]" /><span>Danh sách file thay đổi trong Pull Request khớp với danh sách file đi kèm trong zip — không thừa file lạ, không thiếu file nào.</span></li>
        </ul>
        <p className="mt-3 text-sm text-[var(--dim)]">
          Kẹt ở bước nào, chụp màn hình lỗi gửi lại để được hướng dẫn đúng bước đó.
        </p>
      </div>
    </section>
  );
}

/* ------------- Tham chiếu chéo: từ trong sổ ↔ từ trong 16 bài ------------- */

interface LessonWordRef {
  lessonId: string;
  lessonNo: number;
  lessonTitle: string;
  section: "tuvung" | "dongtu";
  jp: string;
  vi: string;
}

function normalizeJpKey(s: string): string {
  return s.replace(/[\s　]/g, "").trim();
}

/** Tra cứu mọi từ & động từ của 16 bài theo mặt chữ và cách đọc (động từ tra
 *  thêm được cả thể ます / thể て), để từ vớt ngoài đời đối chiếu ngược về bài. */
const LESSON_WORD_INDEX: Map<string, LessonWordRef> = (() => {
  const map = new Map<string, LessonWordRef>();
  const put = (key: string, ref: LessonWordRef) => {
    const k = normalizeJpKey(key);
    if (k && !map.has(k)) map.set(k, ref);
  };
  for (const lesson of LESSONS) {
    for (const g of lesson.vocabGroups) {
      for (const item of g.items) {
        const ref: LessonWordRef = {
          lessonId: lesson.id,
          lessonNo: lesson.no,
          lessonTitle: lesson.titleVi,
          section: "tuvung",
          jp: item.jp,
          vi: item.vi,
        };
        put(item.jp, ref);
        put(item.reading, ref);
      }
    }
    for (const v of lesson.verbs) {
      const ref: LessonWordRef = {
        lessonId: lesson.id,
        lessonNo: lesson.no,
        lessonTitle: lesson.titleVi,
        section: "dongtu",
        jp: v.jp,
        vi: v.vi,
      };
      put(v.jp, ref);
      put(v.reading, ref);
      put(v.masu, ref);
      put(v.te, ref);
    }
  }
  return map;
})();

function findLessonWord(jp: string, reading: string): LessonWordRef | null {
  const j = normalizeJpKey(jp);
  if (j) {
    const hit = LESSON_WORD_INDEX.get(j);
    if (hit) return hit;
  }
  const r = normalizeJpKey(reading);
  if (r) {
    const hit = LESSON_WORD_INDEX.get(r);
    if (hit) return hit;
  }
  return null;
}

function isWordDue(w: PersonalWord, nowMs: number): boolean {
  return w.dueAt === null || w.dueAt <= nowMs;
}

/* Gom sổ từ theo ngày thêm vào (giờ địa phương của máy người học).
   Sang 00:00 là ngày mới bắt đầu: từ thêm hôm nay nằm ở nhóm hôm nay,
   toàn bộ từ của hôm qua tự khép lại trong nhóm của ngày hôm qua —
   không cần thao tác tay và không cần việc chạy nền nào cả. */
function localDayKey(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDayDate(ms: number): string {
  const d = new Date(ms);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

const WEEKDAY_VI = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"] as const;

function dayRelativeLabel(ms: number, nowMs: number): string {
  const key = localDayKey(ms);
  if (key === localDayKey(nowMs)) return "Hôm nay";
  const yesterday = new Date(nowMs);
  yesterday.setDate(yesterday.getDate() - 1);
  if (key === localDayKey(yesterday.getTime())) return "Hôm qua";
  return WEEKDAY_VI[new Date(ms).getDay()] ?? "";
}

interface DayGroup {
  key: string;
  /** Mốc thời gian đại diện cho ngày (từ mới nhất trong nhóm) để lấy nhãn ngày. */
  sampleMs: number;
  words: PersonalWord[];
}

function groupWordsByDay(list: PersonalWord[]): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const w of list) {
    const key = localDayKey(w.createdAt);
    const g = map.get(key);
    if (g) {
      g.words.push(w);
      if (w.createdAt > g.sampleMs) g.sampleMs = w.createdAt;
    } else {
      map.set(key, { key, sampleMs: w.createdAt, words: [w] });
    }
  }
  return [...map.values()].sort((a, b) => b.sampleMs - a.sampleMs);
}

function LessonRefChip({
  jp,
  reading,
  onOpen,
}: {
  jp: string;
  reading: string;
  onOpen: (ref: LessonWordRef) => void;
}) {
  const ref = findLessonWord(jp, reading);
  if (!ref) return null;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex items-center gap-1 font-semibold text-[var(--good)]">
        <BookOpen size={13} /> Có trong Bài {ref.lessonNo} · {ref.lessonTitle}
      </span>
      <button
        type="button"
        onClick={() => onOpen(ref)}
        className="rounded-full bg-[var(--surface2)] px-2 py-0.5 font-bold text-[var(--accent)]"
      >
        Vào bài ôn
      </button>
    </span>
  );
}

/* ---------------- Định dạng Import NIHONGO_WORDS_v1 ----------------
   Chuẩn import chính thức của Sổ từ: 1 mảng JSON, mỗi phần tử 1 từ, đúng
   7 trường jp / reading / vi / exampleJp / exampleVi / source / note —
   chỉ jp và vi bắt buộc. Dự phòng: CSV với dòng header đúng 7 tên trường.
   Chuẩn này cũng sống ngay trong web (mục Định dạng & mẫu cho AI bên dưới)
   để người học copy đưa cho bất kỳ AI nào khác soạn giúp. */

interface ImportRow {
  jp: string;
  reading: string;
  vi: string;
  exampleJp: string;
  exampleVi: string;
  source: string;
  note: string;
}

const IMPORT_FIELDS: { name: keyof ImportRow; required: boolean; desc: string; example: string }[] = [
  { name: "jp", required: true, desc: "Từ tiếng Nhật, giữ nguyên kanji/kana", example: "懐かしい" },
  { name: "reading", required: false, desc: "Cách đọc hiragana", example: "なつかしい" },
  { name: "vi", required: true, desc: "Nghĩa tiếng Việt", example: "nhớ nhung, hoài niệm" },
  { name: "exampleJp", required: false, desc: "Câu ví dụ tiếng Nhật", example: "昔の写真を見ると懐かしい気持ちになる。" },
  { name: "exampleVi", required: false, desc: "Dịch câu ví dụ sang tiếng Việt", example: "Nhìn ảnh cũ, tôi thấy nhớ nhung." },
  { name: "source", required: false, desc: "Nguồn gặp từ: tên clip, bài học, truyện, nhạc…", example: "Clip YouTube: …" },
  { name: "note", required: false, desc: "Ghi chú riêng", example: "Hay dùng khi nói về kỷ niệm" },
];

const IMPORT_SAMPLE_JSON = `[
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

const IMPORT_SAMPLE_CSV = `jp,reading,vi,exampleJp,exampleVi,source,note
懐かしい,なつかしい,"nhớ nhung, hoài niệm",昔の写真を見ると懐かしい気持ちになる。,Nhìn ảnh cũ tôi thấy nhớ nhung.,Clip YouTube: ...,`;

const IMPORT_AI_PROMPT =
  "Đây là format import chuẩn NIHONGO_WORDS_v1 của tôi: 1 mảng JSON, mỗi từ 1 object gồm đúng 7 trường jp, reading, vi, exampleJp, exampleVi, source, note — chỉ jp và vi là bắt buộc, trường nào không có thì để \"\". Khi tôi nói “tạo format import”, hãy chỉ trả về 1 khối JSON đúng format đó cho các từ tôi vừa hỏi, không thêm giải thích, không thêm từ khác.";

const IMPORT_SPEC_MD = `# Format Import — Sổ từ của tôi (Nihongo)

Chuẩn này dùng để import từ mới vào mục **Sổ từ của tôi** trong web Nihongo.
Bất kỳ AI nào cũng làm được, chỉ cần đưa file này cho AI đó.

## Cách dùng từ bây giờ

1. Bạn kêu AI giải thích từ mới như bình thường.
2. Bạn chỉ cần nói: **“Tạo format import cho từ này”**
3. AI trả về đúng 1 khối JSON theo mẫu dưới đây, bạn copy nguyên khối đó.
4. Trong web Nihongo, mở **Sổ từ của tôi → Import**, dán JSON vào, bấm xem trước rồi bấm Import là xong.

Không cần gõ lại từng ô, không cần điền đủ mọi trường mới lưu được.

## Định dạng chuẩn: NIHONGO_WORDS_v1

- Định dạng: JSON, là 1 mảng \`[]\`, mỗi phần tử là 1 từ.
- Chỉ có đúng 7 trường dưới đây, không thêm, không đổi tên.
- Chỉ 2 trường bắt buộc: \`jp\` và \`vi\`. Các trường còn lại không có thì để \`""\`.

| Trường | Bắt buộc | Nghĩa |
|---|---|---|
| \`jp\` | Có | Từ tiếng Nhật, giữ nguyên kanji/kana |
| \`reading\` | Không | Cách đọc hiragana |
| \`vi\` | Có | Nghĩa tiếng Việt |
| \`exampleJp\` | Không | Câu ví dụ tiếng Nhật |
| \`exampleVi\` | Không | Dịch câu ví dụ sang tiếng Việt |
| \`source\` | Không | Nguồn gặp từ này: tên clip, bài học, truyện, nhạc... |
| \`note\` | Không | Ghi chú riêng |

## Mẫu JSON — copy nguyên khối này

\`\`\`json
${IMPORT_SAMPLE_JSON}
\`\`\`

## Dạng CSV (dự phòng, nếu không dùng JSON)

- Dòng đầu tiên bắt buộc là header, đúng thứ tự này:
  \`jp,reading,vi,exampleJp,exampleVi,source,note\`
- Mỗi từ là 1 dòng. Ô nào có dấu phẩy hoặc dấu \`"\` thì bọc trong dấu \`"..." \`.
- Ô trống thì để trống, không ghi \`null\`.

## Quy tắc cho AI khi tạo format import

Khi người dùng nói “tạo format import”, “làm format import cho từ này”, hoặc đưa file này cho AI khác, AI phải:

1. Chỉ trả về 1 khối JSON duy nhất theo đúng mẫu trên, không thêm giải thích, không thêm tiêu đề, không thêm markdown thừa ngoài khối code JSON.
2. Điền \`jp\` và \`vi\` đầy đủ. \`reading\` điền cách đọc hiragana nếu biết, không biết thì để \`""\`, không đoán bừa.
3. \`exampleJp\` lấy câu ví dụ đã giải thích cho người dùng, nếu có. \`exampleVi\` dịch đúng câu đó.
4. \`source\` ghi đúng nguồn người dùng nói, ví dụ tên clip / link clip / tên bài. Không có thì để \`""\`.
5. Nếu có nhiều từ, cho tất cả vào cùng 1 mảng JSON, mỗi từ 1 object.
6. Không tự thêm từ khác, không tự sửa nghĩa đã chốt với người dùng.

## Câu lệnh mẫu đưa cho AI khác

> Đây là format import chuẩn NIHONGO_WORDS_v1 của tôi (xem file FORMAT-IMPORT-SO-TU.md). Khi tôi nói “tạo format import”, hãy chỉ trả về 1 khối JSON đúng format đó cho các từ tôi vừa hỏi, không thêm giải thích.
`;

function coerceImportRow(raw: unknown): ImportRow | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  const s = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());
  return {
    jp: s(o.jp),
    reading: s(o.reading),
    vi: s(o.vi),
    exampleJp: s(o.exampleJp),
    exampleVi: s(o.exampleVi),
    source: s(o.source),
    note: s(o.note),
  };
}

function extractJsonRows(text: string): ImportRow[] | null {
  const candidates: string[] = [];
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence?.[1]) candidates.push(fence[1].trim());
  candidates.push(text.trim());
  const open = text.indexOf("[");
  const close = text.lastIndexOf("]");
  if (open >= 0 && close > open) candidates.push(text.slice(open, close + 1));
  const objOpen = text.indexOf("{");
  const objClose = text.lastIndexOf("}");
  if (objOpen >= 0 && objClose > objOpen) candidates.push(text.slice(objOpen, objClose + 1));
  for (const c of candidates) {
    try {
      const parsed: unknown = JSON.parse(c);
      const arr: unknown[] = Array.isArray(parsed)
        ? parsed
        : typeof parsed === "object" && parsed !== null && Array.isArray((parsed as { words?: unknown }).words)
          ? ((parsed as { words: unknown[] }).words as unknown[])
          : typeof parsed === "object" && parsed !== null
            ? [parsed]
            : [];
      if (arr.length === 0) continue;
      const rows = arr.map(coerceImportRow).filter((r): r is ImportRow => r !== null);
      if (rows.length > 0) return rows;
    } catch {
      /* thử ứng viên tiếp theo */
    }
  }
  return null;
}

function parseDelimitedRows(text: string): string[][] {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const delim = firstLine.includes("\t") ? "\t" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  const pushCell = () => {
    row.push(cell);
    cell = "";
  };
  const pushRow = () => {
    pushCell();
    rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else inQuotes = false;
      } else cell += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      pushCell();
    } else if (ch === "\n") {
      pushRow();
    } else if (ch !== "\r") {
      cell += ch;
    }
  }
  if (cell !== "" || row.length > 0) pushRow();
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

function extractCsvRows(text: string): ImportRow[] | null {
  const table = parseDelimitedRows(text);
  if (table.length < 2) return null;
  const header = (table[0] ?? []).map((h) => h.trim());
  const idx = (name: string) => header.indexOf(name);
  const iJp = idx("jp");
  const iVi = idx("vi");
  if (iJp < 0 || iVi < 0) return null;
  const get = (r: string[], name: string) => {
    const i = idx(name);
    return i >= 0 ? (r[i] ?? "").trim() : "";
  };
  return table.slice(1).map((r) => ({
    jp: (r[iJp] ?? "").trim(),
    reading: get(r, "reading"),
    vi: (r[iVi] ?? "").trim(),
    exampleJp: get(r, "exampleJp"),
    exampleVi: get(r, "exampleVi"),
    source: get(r, "source"),
    note: get(r, "note"),
  }));
}

interface ParsedImport {
  rows: ImportRow[];
  format: "json" | "csv" | null;
  error: string | null;
}

function parseImportText(text: string): ParsedImport {
  const t = text.trim();
  if (!t) return { rows: [], format: null, error: null };
  const looksJson = t.startsWith("[") || t.startsWith("{") || t.includes("```");
  if (looksJson) {
    const rows = extractJsonRows(t);
    if (rows) return { rows, format: "json", error: null };
    return {
      rows: [],
      format: null,
      error:
        "Chưa đọc được khối JSON này. Hãy dán đúng 1 mảng JSON [ { \"jp\": …, \"vi\": … } ] theo chuẩn NIHONGO_WORDS_v1 — xem mục “Định dạng & mẫu cho AI” ngay bên dưới nếu cần mẫu.",
    };
  }
  const rows = extractCsvRows(t);
  if (rows) return { rows, format: "csv", error: null };
  return {
    rows: [],
    format: null,
    error:
      "Chưa nhận ra định dạng. Web chỉ nhận JSON (chuẩn NIHONGO_WORDS_v1) hoặc CSV có dòng đầu là jp,reading,vi,exampleJp,exampleVi,source,note.",
  };
}

type ImportRowStatus =
  | { kind: "new" }
  | { kind: "dup-notebook" }
  | { kind: "dup-file" }
  | { kind: "invalid"; reason: string };

function importRowStatus(
  row: ImportRow,
  notebookKeys: Set<string>,
  seenInFile: Set<string>,
): ImportRowStatus {
  if (!row.jp) return { kind: "invalid", reason: "Thiếu jp" };
  if (!row.vi) return { kind: "invalid", reason: "Thiếu vi" };
  if (
    row.jp.length > 80 ||
    row.reading.length > 80 ||
    row.vi.length > 200 ||
    row.exampleJp.length > 300 ||
    row.exampleVi.length > 300 ||
    row.source.length > 200 ||
    row.note.length > 500
  )
    return { kind: "invalid", reason: "Có ô dài quá giới hạn của sổ" };
  const key = normalizeJpKey(row.jp);
  if (notebookKeys.has(key)) return { kind: "dup-notebook" };
  if (seenInFile.has(key)) return { kind: "dup-file" };
  return { kind: "new" };
}

function downloadTextFile(filename: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function CopyTextBtn({
  text,
  label,
  copiedLabel = "Đã copy ✓",
}: {
  text: string;
  label: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setFailed(false);
        const done = () => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        };
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => setFailed(true));
        } else setFailed(true);
      }}
      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2 text-sm font-bold"
    >
      <Copy size={15} /> {failed ? "Copy không được — hãy bôi đen copy tay" : copied ? copiedLabel : label}
    </button>
  );
}

function ImportPanel({ words, onImport }: { words: PersonalWord[]; onImport: (rows: ImportRow[]) => { added: number; skipped: number } }) {
  const [tab, setTab] = useState<"import" | "format">("import");
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const parsed = useMemo(() => parseImportText(text), [text]);
  const notebookKeys = useMemo(
    () => new Set(words.map((w) => normalizeJpKey(w.jp))),
    [words],
  );
  const preview = useMemo(() => {
    const seen = new Set<string>();
    return parsed.rows.map((row) => {
      const status = importRowStatus(row, notebookKeys, seen);
      if (status.kind === "new") seen.add(normalizeJpKey(row.jp));
      return { row, status };
    });
  }, [parsed.rows, notebookKeys]);
  const newRows = preview.filter((p) => p.status.kind === "new").map((p) => p.row);
  const dupCount = preview.filter(
    (p) => p.status.kind === "dup-notebook" || p.status.kind === "dup-file",
  ).length;
  const invalidCount = preview.filter((p) => p.status.kind === "invalid").length;

  const importMutation = {
    isPending: false,
    mutate: (rows: ImportRow[]) => {
      try {
        const res = onImport(rows);
        setText("");
        setNotice(
          `Đã import ${res.added} từ vào sổ${res.skipped > 0 ? `, bỏ qua ${res.skipped} từ trùng` : ""}. Từ mới đang đến hạn ôn — bấm “Ôn ngay” ở trên để học luôn.`,
        );
      } catch {
        setNotice("Import không thành công — bạn kiểm tra lại nội dung rồi thử lại nhé.");
      }
    },
  };

  const exportJson = useMemo(
    () =>
      JSON.stringify(
        words.map((w) => ({
          jp: w.jp,
          reading: w.reading,
          vi: w.vi,
          exampleJp: w.exampleJp,
          exampleVi: w.exampleVi,
          source: w.source,
          note: w.note,
        })),
        null,
        2,
      ),
    [words],
  );

  const onPickFile = (file: File | undefined) => {
    if (!file) return;
    file
      .text()
      .then((t) => {
        setText(t);
        setNotice(`Đã nạp file “${file.name}” — xem trước ở dưới rồi bấm Import.`);
      })
      .catch(() => setNotice("Không đọc được file này, bạn thử dán nội dung vào ô bên dưới nhé."));
  };

  const smallBtn =
    "inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2 text-sm font-bold";

  return (
    <div className="mt-5 rounded-[var(--radius)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="flex items-center gap-2 font-bold">
          <Upload size={19} className="text-[var(--accent)]" /> Import từ AI — chuẩn NIHONGO_WORDS_v1
        </h3>
        <span className="ml-auto flex gap-1 rounded-full bg-[var(--surface2)] p-1">
          <button
            type="button"
            aria-pressed={tab === "import"}
            onClick={() => setTab("import")}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${tab === "import" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}
          >
            Import
          </button>
          <button
            type="button"
            aria-pressed={tab === "format"}
            onClick={() => setTab("format")}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${tab === "format" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}
          >
            Định dạng &amp; mẫu cho AI
          </button>
        </span>
      </div>

      {tab === "import" ? (
        <>
          <p className="mt-2 text-sm text-[var(--dim)]">
            Kêu AI: <strong className="text-[var(--text)]">“Tạo format import cho từ này”</strong> → copy khối JSON → dán vào đây.
          </p>
          <label htmlFor="import-text" className="mt-3 block text-sm font-bold">
            Dán khối JSON (hoặc CSV) vào đây
          </label>
          <textarea
            id="import-text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setNotice("");
            }}
            rows={8}
            spellCheck={false}
            placeholder={'[\n  {\n    "jp": "懐かしい",\n    "reading": "なつかしい",\n    "vi": "nhớ nhung, hoài niệm",\n    "exampleJp": "",\n    "exampleVi": "",\n    "source": "",\n    "note": ""\n  }\n]'}
            className="jp mt-1.5 w-full rounded-[var(--radius)] bg-[var(--surface2)] px-3.5 py-2.5 font-mono text-sm leading-relaxed outline-none ring-[var(--accent)] focus:ring-2"
          />
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              className={smallBtn}
              onClick={() => {
                if (navigator.clipboard?.readText) {
                  navigator.clipboard
                    .readText()
                    .then((t) => {
                      if (t.trim()) setText(t);
                      else setNotice("Clipboard đang trống — copy khối JSON từ AI trước đã nhé.");
                    })
                    .catch(() => setNotice("Trình duyệt không cho đọc clipboard — hãy dán tay bằng Ctrl+V vào ô trên."));
                } else setNotice("Trình duyệt không hỗ trợ nút này — hãy dán tay bằng Ctrl+V vào ô trên.");
              }}
            >
              <Copy size={15} /> Dán từ clipboard
            </button>
            <button type="button" className={smallBtn} onClick={() => fileRef.current?.click()}>
              <Upload size={15} /> Chọn file .json / .csv
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,.csv,.txt,application/json,text/csv,text/plain"
              aria-label="Chọn file import (.json hoặc .csv)"
              className="hidden"
              onChange={(e) => {
                onPickFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            {text ? (
              <button
                type="button"
                className={smallBtn}
                onClick={() => {
                  setText("");
                  setNotice("");
                }}
              >
                <X size={15} /> Xóa nội dung
              </button>
            ) : null}
            <span className="ml-auto flex flex-wrap gap-2">
              <CopyTextBtn text={exportJson} label={`Copy sổ ra JSON (${words.length} từ)`} />
              <button
                type="button"
                disabled={words.length === 0}
                onClick={() => downloadTextFile("nihongo-so-tu-NIHONGO_WORDS_v1.json", exportJson, "application/json")}
                className={`${smallBtn} disabled:opacity-50`}
              >
                <Download size={15} /> Xuất sổ (JSON)
              </button>
            </span>
          </div>

          {parsed.error ? (
            <p className="mt-3 rounded-[var(--radius)] bg-[var(--surface2)] p-3 text-sm font-semibold text-[var(--bad)]" role="alert">
              {parsed.error}
            </p>
          ) : null}

          {parsed.rows.length > 0 ? (
            <div className="mt-3">
              <p className="text-sm font-semibold">
                Xem trước — đọc được {parsed.rows.length} từ ({parsed.format === "csv" ? "CSV" : "JSON"}):{" "}
                <span className="text-[var(--good)]">{newRows.length} từ mới</span>
                {dupCount > 0 ? <span className="text-[var(--dim)]"> · {dupCount} trùng sẽ bỏ qua</span> : null}
                {invalidCount > 0 ? <span className="text-[var(--bad)]"> · {invalidCount} dòng lỗi sẽ bỏ qua</span> : null}
              </p>
              <ul className="mt-2 max-h-72 space-y-1.5 overflow-y-auto pr-1">
                {preview.map((p, i) => (
                  <li
                    key={i}
                    className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-[var(--radius)] bg-[var(--surface2)] px-3 py-2 text-sm"
                  >
                    <span className="jp font-bold">{p.row.jp || "—"}</span>
                    {p.row.reading ? <span className="jp text-[var(--dim)]">{p.row.reading}</span> : null}
                    <span className="min-w-0 flex-1">{p.row.vi || "—"}</span>
                    {p.status.kind === "new" ? (
                      <span className="rounded-full bg-[var(--good)] px-2 py-0.5 text-xs font-bold text-white">Mới</span>
                    ) : p.status.kind === "dup-notebook" ? (
                      <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-bold text-[var(--dim)]">Đã có trong sổ</span>
                    ) : p.status.kind === "dup-file" ? (
                      <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-bold text-[var(--dim)]">Trùng trong file</span>
                    ) : (
                      <span className="rounded-full bg-[var(--bad)] px-2 py-0.5 text-xs font-bold text-white">Lỗi: {p.status.reason}</span>
                    )}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={newRows.length === 0 || importMutation.isPending}
                onClick={() => importMutation.mutate(newRows.slice(0, 200))}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)] disabled:opacity-50"
              >
                <Upload size={16} /> Import {newRows.length} từ mới vào sổ
              </button>
              {newRows.length > 200 ? (
                <span className="ml-2 text-sm text-[var(--dim)]">Mỗi lần import tối đa 200 từ — phần còn lại dán import tiếp nhé.</span>
              ) : null}
            </div>
          ) : null}

          {notice ? (
            <p className="mt-3 text-sm font-semibold text-[var(--accent)]" role="status">
              {notice}
            </p>
          ) : null}
        </>
      ) : (
        <>
          <p className="mt-2 text-sm text-[var(--dim)]">
            Chuẩn import của web này. Copy hướng dẫn bên dưới đưa cho AI nào cũng soạn đúng được.
          </p>

          <h4 className="mt-4 font-bold">7 trường của NIHONGO_WORDS_v1</h4>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--dim)]">
                  <th className="py-1.5 pr-3 font-bold">Trường</th>
                  <th className="py-1.5 pr-3 font-bold">Bắt buộc</th>
                  <th className="py-1.5 pr-3 font-bold">Nghĩa</th>
                  <th className="py-1.5 font-bold">Ví dụ</th>
                </tr>
              </thead>
              <tbody>
                {IMPORT_FIELDS.map((f) => (
                  <tr key={f.name} className="border-b border-[var(--border)] align-top">
                    <td className="py-1.5 pr-3 font-mono font-bold">{f.name}</td>
                    <td className="py-1.5 pr-3">{f.required ? "Có" : "Không — để \"\""}</td>
                    <td className="py-1.5 pr-3">{f.desc}</td>
                    <td className="jp py-1.5">{f.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="mt-4 font-bold">Mẫu JSON — AI trả về đúng dạng này</h4>
          <pre className="jp mt-1.5 overflow-x-auto rounded-[var(--radius)] bg-[var(--surface2)] p-3.5 font-mono text-sm leading-relaxed">{IMPORT_SAMPLE_JSON}</pre>
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyTextBtn text={IMPORT_SAMPLE_JSON} label="Copy mẫu JSON" />
            <button
              type="button"
              className={smallBtn}
              onClick={() => downloadTextFile("mau-import.json", IMPORT_SAMPLE_JSON, "application/json")}
            >
              <Download size={15} /> Tải mau-import.json
            </button>
          </div>

          <h4 className="mt-4 font-bold">Dạng CSV (dự phòng)</h4>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Dòng đầu là header <span className="font-mono">jp,reading,vi,exampleJp,exampleVi,source,note</span> — mỗi từ 1 dòng.
          </p>
          <pre className="jp mt-1.5 overflow-x-auto rounded-[var(--radius)] bg-[var(--surface2)] p-3.5 font-mono text-sm leading-relaxed">{IMPORT_SAMPLE_CSV}</pre>
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyTextBtn text={IMPORT_SAMPLE_CSV} label="Copy mẫu CSV" />
            <button
              type="button"
              className={smallBtn}
              onClick={() => downloadTextFile("mau-import.csv", IMPORT_SAMPLE_CSV, "text/csv")}
            >
              <Download size={15} /> Tải mau-import.csv
            </button>
          </div>

          <h4 className="mt-4 font-bold">Đưa cho AI khác — copy 1 trong 2 thứ này</h4>
          <p className="mt-1 text-sm text-[var(--dim)]">
            <strong className="text-[var(--text)]">Câu lệnh ngắn</strong> — dán kèm câu hỏi của bạn:
          </p>
          <p className="mt-1.5 rounded-[var(--radius)] bg-[var(--surface2)] p-3.5 text-sm leading-relaxed">{IMPORT_AI_PROMPT}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyTextBtn text={IMPORT_AI_PROMPT} label="Copy câu lệnh cho AI" />
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">
            <strong className="text-[var(--text)]">Toàn bộ file hướng dẫn (Markdown)</strong>:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyTextBtn text={IMPORT_SPEC_MD} label="Copy toàn bộ hướng dẫn" />
            <button
              type="button"
              className={smallBtn}
              onClick={() => downloadTextFile("FORMAT-IMPORT-SO-TU.md", IMPORT_SPEC_MD, "text/markdown")}
            >
              <Download size={15} /> Tải FORMAT-IMPORT-SO-TU.md
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------- Sổ từ của tôi --------------------------- */

interface PersonalFormState {
  jp: string;
  reading: string;
  vi: string;
  exampleJp: string;
  exampleVi: string;
  source: string;
  note: string;
}

const EMPTY_PERSONAL_FORM: PersonalFormState = {
  jp: "",
  reading: "",
  vi: "",
  exampleJp: "",
  exampleVi: "",
  source: "",
  note: "",
};

function PersonalMarkBtns({
  word,
  labeled,
  onMark,
  onSetStatus,
}: {
  word: PersonalWord;
  labeled?: boolean;
  onMark?: (status: "known" | "unknown") => void;
  onSetStatus: (id: string, status: "known" | "unknown" | null) => void;
}) {
  const [notice, setNotice] = useState("");
  const statusMutation = {
    mutate: (args: { id: string; status: "known" | "unknown" | null }) => {
      try {
        onSetStatus(args.id, args.status);
      } catch {
        setNotice("Không lưu được đánh dấu, bạn thử lại nhé.");
      }
    },
  };
  const cur = word.status;
  const base =
    "inline-flex items-center justify-center gap-1 rounded-full font-semibold transition";
  const sizeCls = labeled ? "px-4 py-2 text-sm min-h-10" : "h-9 w-9";
  return (
    <span className="inline-flex shrink-0 flex-col items-end gap-1">
      <span className="inline-flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={`Đánh dấu đã nhớ: ${word.jp}`}
          aria-pressed={cur === "known"}
          onClick={(e) => {
            e.stopPropagation();
            if (cur === "known") {
              statusMutation.mutate({ id: word.id, status: null });
            } else {
              statusMutation.mutate({ id: word.id, status: "known" });
              onMark?.("known");
            }
          }}
          className={`${base} ${sizeCls} ${
            cur === "known"
              ? "bg-[var(--good)] text-white"
              : "bg-[var(--surface2)] text-[var(--good)] hover:bg-[var(--border)]"
          }`}
        >
          <Check size={17} />
          {labeled ? "Đã nhớ" : null}
        </button>
        <button
          type="button"
          aria-label={`Đánh dấu chưa nhớ: ${word.jp}`}
          aria-pressed={cur === "unknown"}
          onClick={(e) => {
            e.stopPropagation();
            if (cur === "unknown") {
              statusMutation.mutate({ id: word.id, status: null });
            } else {
              statusMutation.mutate({ id: word.id, status: "unknown" });
              onMark?.("unknown");
            }
          }}
          className={`${base} ${sizeCls} ${
            cur === "unknown"
              ? "bg-[var(--bad)] text-white"
              : "bg-[var(--surface2)] text-[var(--bad)] hover:bg-[var(--border)]"
          }`}
        >
          <X size={17} />
          {labeled ? "Chưa nhớ" : null}
        </button>
      </span>
      {notice ? <span className="text-xs text-[var(--bad)]">{notice}</span> : null}
    </span>
  );
}

function NotebookSection({
  words,
  onOpenLessonWord,
  onAddWord,
  onUpdateWord,
  onDeleteWord,
  onSetWordStatus,
  onImportWords,
}: {
  words: PersonalWord[];
  onOpenLessonWord: (ref: LessonWordRef) => void;
  onAddWord: (form: PersonalFormState) => void;
  onUpdateWord: (form: PersonalFormState & { id: string }) => void;
  onDeleteWord: (id: string) => void;
  onSetWordStatus: (id: string, status: "known" | "unknown" | null) => void;
  onImportWords: (rows: ImportRow[]) => { added: number; skipped: number };
}) {
  const formRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState<PersonalFormState>(EMPTY_PERSONAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [jpError, setJpError] = useState("");
  const [viError, setViError] = useState("");
  const [formNotice, setFormNotice] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "known" | "unknown" | "unmarked" | "due">("all");
  const [mode, setMode] = useState<"list" | "flashcards">("list");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [listNotice, setListNotice] = useState("");
  // Thu / mở từng nhóm ngày trong danh sách. Mặc định: nhóm Hôm nay mở,
  // các ngày cũ tự thu lại thành một khối “Ngày DD/MM/YYYY” sau khi qua 00h;
  // người học bấm vào tiêu đề ngày để mở ra xem lại bất cứ lúc nào.
  const [dayOpenOverrides, setDayOpenOverrides] = useState<Record<string, boolean>>({});

  // Flashcard state
  const [fcOnlyUnknown, setFcOnlyUnknown] = useState(false);
  const [fcOnlyDue, setFcOnlyDue] = useState(false);
  const [fcDirection, setFcDirection] = useState<"jp-vi" | "vi-jp">("jp-vi");
  const [fcShuffledIds, setFcShuffledIds] = useState<string[] | null>(null);
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  const addMutation = {
    isPending: false,
    mutate: (args: PersonalFormState) => {
      try {
        onAddWord(args);
        setForm(EMPTY_PERSONAL_FORM);
        setFormNotice("Đã lưu vào sổ.");
      } catch {
        setFormNotice("Không lưu được từ này — kiểm tra lại các ô rồi thử lại nhé.");
      }
    },
  };
  const updateMutation = {
    isPending: false,
    mutate: (args: PersonalFormState & { id: string }) => {
      try {
        onUpdateWord(args);
        setForm(EMPTY_PERSONAL_FORM);
        setEditingId(null);
        setFormNotice("Đã sửa xong từ này.");
      } catch {
        setFormNotice("Không sửa được từ này — kiểm tra lại các ô rồi thử lại nhé.");
      }
    },
  };
  const deleteMutation = {
    isPending: false,
    mutate: (id: string) => {
      try {
        onDeleteWord(id);
        setConfirmDeleteId(null);
      } catch {
        setListNotice("Không xóa được từ này, bạn thử lại nhé.");
      }
    },
  };

  const knownCount = words.filter((w) => w.status === "known").length;
  const unknownCount = words.filter((w) => w.status === "unknown").length;
  const nowMs = Date.now();
  const dueCount = words.filter((w) => isWordDue(w, nowMs)).length;

  const formLessonRef = useMemo(
    () => (form.jp.trim() ? findLessonWord(form.jp, form.reading) : null),
    [form.jp, form.reading],
  );
  const formDuplicate = useMemo(() => {
    const j = normalizeJpKey(form.jp);
    if (!j) return null;
    return words.find((w) => w.id !== editingId && normalizeJpKey(w.jp) === j) ?? null;
  }, [words, form.jp, editingId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return words.filter((w) => {
      if (statusFilter === "known" && w.status !== "known") return false;
      if (statusFilter === "unknown" && w.status !== "unknown") return false;
      if (statusFilter === "unmarked" && w.status !== null) return false;
      if (statusFilter === "due" && !isWordDue(w, Date.now())) return false;
      if (!q) return true;
      return [w.jp, w.reading, w.vi, w.exampleJp, w.exampleVi, w.source, w.note]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [words, search, statusFilter]);

  const dayGroups = useMemo(() => groupWordsByDay(filtered), [filtered]);
  const hasActiveFilter = search.trim() !== "" || statusFilter !== "all";
  const isDayOpen = (g: DayGroup): boolean => {
    const override = dayOpenOverrides[g.key];
    if (override !== undefined) return override;
    // Đang tìm / lọc thì mở hết để thấy ngay từ khớp; bình thường chỉ
    // mở nhóm Hôm nay, ngày cũ giữ dạng đã gom.
    if (hasActiveFilter) return true;
    return g.key === localDayKey(Date.now());
  };

  const fcDeck = useMemo(() => {
    const base = words.filter(
      (w) =>
        (!fcOnlyUnknown || w.status === "unknown") &&
        (!fcOnlyDue || isWordDue(w, Date.now())),
    );
    if (!fcShuffledIds) return base;
    const byId = new Map(base.map((w) => [w.id, w]));
    const ordered = fcShuffledIds
      .map((id) => byId.get(id))
      .filter((w): w is PersonalWord => !!w);
    const rest = base.filter((w) => !fcShuffledIds.includes(w.id));
    return [...ordered, ...rest];
  }, [words, fcOnlyUnknown, fcOnlyDue, fcShuffledIds]);

  useEffect(() => {
    if (fcIndex >= fcDeck.length) setFcIndex(Math.max(0, fcDeck.length - 1));
  }, [fcDeck.length, fcIndex]);

  const fcCurrent = fcDeck[Math.min(fcIndex, Math.max(0, fcDeck.length - 1))];
  const fcLessonRef = fcCurrent ? findLessonWord(fcCurrent.jp, fcCurrent.reading) : null;

  const submitForm = () => {
    setFormNotice("");
    let ok = true;
    if (!form.jp.trim()) {
      setJpError("Hãy nhập từ tiếng Nhật bạn vừa gặp.");
      ok = false;
    } else setJpError("");
    if (!form.vi.trim()) {
      setViError("Hãy nhập nghĩa tiếng Việt của từ đó.");
      ok = false;
    } else setViError("");
    if (!ok) return;
    if (editingId) updateMutation.mutate({ ...form, id: editingId });
    else addMutation.mutate(form);
  };

  const startEdit = (w: PersonalWord) => {
    setEditingId(w.id);
    setForm({
      jp: w.jp,
      reading: w.reading,
      vi: w.vi,
      exampleJp: w.exampleJp,
      exampleVi: w.exampleVi,
      source: w.source,
      note: w.note,
    });
    setJpError("");
    setViError("");
    setFormNotice("");
    setMode("list");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_PERSONAL_FORM);
    setJpError("");
    setViError("");
  };

  const fcGo = (dir: 1 | -1) => {
    if (fcDeck.length === 0) return;
    setFcFlipped(false);
    setFcIndex((i) => (i + dir + fcDeck.length) % fcDeck.length);
  };

  // Bấm Đã nhớ / Chưa nhớ là tự chuyển sang thẻ sau. Khi đang lọc
  // “Chỉ ôn chưa nhớ” / “Chỉ ôn đến hạn”, thẻ vừa đánh dấu có thể rời bộ —
  // lúc đó thẻ kế tự trượt vào vị trí hiện tại nên không cộng index;
  // trạng thái từ được tải lại bất đồng bộ nên chờ dữ liệu mới rồi mới biết
  // thẻ còn trong bộ hay không, vì vậy kiểm tra theo bộ lọc đang bật.
  const fcAdvanceAfterMark = (status: "known" | "unknown") => {
    setFcFlipped(false);
    if (fcDeck.length <= 1) return;
    const leavesDeck = (fcOnlyUnknown && status === "known") || fcOnlyDue;
    if (leavesDeck) return;
    setFcIndex((i) => (i + 1) % fcDeck.length);
  };

  const fcShuffle = () => {
    const ids = fcDeck.map((w) => w.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    }
    setFcShuffledIds(ids);
    setFcIndex(0);
    setFcFlipped(false);
  };

  // Phím tắt khi đang ôn bằng flashcard sổ từ: ← → chuyển thẻ, Space lật
  // thẻ — giống flashcard trong bài. Nút vừa bấm bằng chuột đã được nhả
  // focus (onClickCapture ở section) nên Space không bấm lại nút đó nữa;
  // ở đây vẫn bỏ qua khi đang gõ trong ô nhập / đang focus vào nút bằng Tab.
  useEffect(() => {
    if (mode !== "flashcards") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") fcGo(1);
      else if (e.key === "ArrowLeft") fcGo(-1);
      else if (e.code === "Space") {
        const t = e.target as HTMLElement | null;
        if (t && (t.tagName === "BUTTON" || t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
        e.preventDefault();
        setFcFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const inputCls =
    "w-full rounded-[var(--radius)] bg-[var(--surface2)] px-3.5 py-2.5 text-base outline-none ring-[var(--accent)] focus:ring-2";
  const labelCls = "mb-1 block text-sm font-bold";

  return (
    <section aria-label="Sổ từ của tôi — từ mới gặp ở ngoài bài học" onClickCapture={blurClickedButton}>
      <h2 className="flex items-center gap-2 text-2xl font-extrabold">
        <NotebookPen className="text-[var(--accent)]" size={26} /> Sổ từ của tôi
      </h2>
      <p className="mt-1.5 text-sm text-[var(--dim)]">
        Từ vớt được từ clip, nhạc, truyện… — lưu vào đây kèm câu gốc. Web tự hẹn lịch ôn cho từng từ.
      </p>

      {/* Chế độ ôn tập: giải thích bằng hình — ít chữ, nhìn là hiểu */}
      <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent)]">
          <CalendarClock size={14} /> CHẾ ĐỘ ÔN TẬP — WEB TỰ HẸN LỊCH
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-sm font-semibold">
          <span className="rounded-full bg-[var(--accent)] px-3 py-1.5 text-[var(--on-accent)]">Từ mới → ôn ngay</span>
          <ArrowRight size={15} className="shrink-0 text-[var(--dim)]" />
          <span className="rounded-full bg-[var(--surface2)] px-3 py-1.5">✓ Đã nhớ → +2 ngày</span>
          <ArrowRight size={15} className="shrink-0 text-[var(--dim)]" />
          <span className="rounded-full bg-[var(--surface2)] px-3 py-1.5">+5</span>
          <ArrowRight size={15} className="shrink-0 text-[var(--dim)]" />
          <span className="rounded-full bg-[var(--surface2)] px-3 py-1.5">+12</span>
          <ArrowRight size={15} className="shrink-0 text-[var(--dim)]" />
          <span className="rounded-full bg-[var(--surface2)] px-3 py-1.5">+30</span>
          <ArrowRight size={15} className="shrink-0 text-[var(--dim)]" />
          <span className="rounded-full bg-[var(--surface2)] px-3 py-1.5">+60 ngày</span>
        </div>
        <p className="mt-2.5 flex flex-wrap items-center gap-1.5 text-sm font-semibold">
          <span className="rounded-full bg-[var(--bad)] px-3 py-1.5 text-white">✗ Chưa nhớ → mai ôn lại</span>
          <span className="font-normal text-[var(--dim)]">Từ đến hạn tự gom vào mục “Ôn hôm nay” — bạn chỉ việc mở sổ và ôn.</span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
          Trong sổ <span className="text-[var(--accent)]">{words.length}</span> từ
        </span>
        <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
          Hôm nay <span className="text-[var(--accent)]">{words.filter((w) => localDayKey(w.createdAt) === localDayKey(nowMs)).length}</span> từ
        </span>
        <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
          Đã nhớ <span className="text-[var(--good)]">{knownCount}</span> từ
        </span>
        <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
          Chưa nhớ <span className="text-[var(--bad)]">{unknownCount}</span> từ
        </span>
        <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
          Đến hạn ôn <span className="text-[var(--bad)]">{dueCount}</span> từ
        </span>
      </div>

      <ImportPanel words={words} onImport={onImportWords} />

      {words.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent)]">
              <CalendarClock size={14} /> ÔN HÔM NAY — LỊCH ÔN CÁCH QUÃNG
            </p>
            <p className="mt-0.5 font-bold">
              {dueCount > 0
                ? `Có ${dueCount} từ đến hạn ôn hôm nay`
                : "Đã ôn hết phần hôm nay rồi"}
            </p>
          </div>
          {dueCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                setMode("flashcards");
                setFcOnlyDue(true);
                setFcIndex(0);
                setFcFlipped(false);
                setFcShuffledIds(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)]"
            >
              <CalendarClock size={16} /> Ôn ngay {dueCount} từ
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Form lưu từ mới */}
      <div ref={formRef} className="mt-5 rounded-[var(--radius)] bg-[var(--surface)] p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-bold">
          <BookmarkPlus size={19} className="text-[var(--accent)]" />
          {editingId ? "Sửa từ trong sổ" : "Lưu từ mới vừa gặp"}
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Chỉ cần 2 ô có dấu *. Thêm câu gốc + nguồn sẽ nhớ lâu hơn.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="pw-jp" className={labelCls}>Từ tiếng Nhật *</label>
            <input
              {...FIELDS.addPersonalWord.jp}
              id="pw-jp"
              value={form.jp}
              onChange={(e) => setForm((f) => ({ ...f, jp: e.target.value }))}
              placeholder="例：懐かしい"
              className={`${inputCls} jp`}
            />
            {jpError ? <p className="mt-1 text-sm text-[var(--bad)]">{jpError}</p> : null}
            {formLessonRef ? (
              <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm leading-relaxed text-[var(--good)]">
                <BookOpen size={14} className="shrink-0" />
                <span>
                  Từ này đã có trong Bài {formLessonRef.lessonNo} · {formLessonRef.lessonTitle} ({formLessonRef.vi}).
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLessonWord(formLessonRef)}
                  className="font-bold text-[var(--accent)] underline"
                >
                  Vào bài ôn luôn
                </button>
              </p>
            ) : null}
            {formDuplicate ? (
              <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-sm leading-relaxed text-[var(--bad)]">
                <span>Từ này đã có trong sổ rồi (lưu ngày {new Date(formDuplicate.createdAt).toLocaleDateString("vi-VN")}).</span>
                <button
                  type="button"
                  onClick={() => startEdit(formDuplicate)}
                  className="font-bold underline"
                >
                  Sửa từ cũ
                </button>
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="pw-reading" className={labelCls}>Cách đọc (kana)</label>
            <input
              {...FIELDS.addPersonalWord.reading}
              id="pw-reading"
              value={form.reading}
              onChange={(e) => setForm((f) => ({ ...f, reading: e.target.value }))}
              placeholder="例：なつかしい"
              className={`${inputCls} jp`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="pw-vi" className={labelCls}>Nghĩa tiếng Việt *</label>
            <input
              {...FIELDS.addPersonalWord.vi}
              id="pw-vi"
              value={form.vi}
              onChange={(e) => setForm((f) => ({ ...f, vi: e.target.value }))}
              placeholder="Ví dụ: hoài niệm, gợi nhớ ngày xưa"
              className={inputCls}
            />
            {viError ? <p className="mt-1 text-sm text-[var(--bad)]">{viError}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="pw-exjp" className={labelCls}>Câu gốc — câu trong clip / ngoài đời có từ này</label>
            <input
              {...FIELDS.addPersonalWord.exampleJp}
              id="pw-exjp"
              value={form.exampleJp}
              onChange={(e) => setForm((f) => ({ ...f, exampleJp: e.target.value }))}
              placeholder="例：この歌、懐かしいね。"
              className={`${inputCls} jp`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="pw-exvi" className={labelCls}>Nghĩa của câu gốc</label>
            <input
              {...FIELDS.addPersonalWord.exampleVi}
              id="pw-exvi"
              value={form.exampleVi}
              onChange={(e) => setForm((f) => ({ ...f, exampleVi: e.target.value }))}
              placeholder="Ví dụ: Bài hát này gợi nhớ quá nhỉ."
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="pw-source" className={labelCls}>Bạn gặp ở đâu?</label>
            <input
              {...FIELDS.addPersonalWord.source}
              id="pw-source"
              value={form.source}
              onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
              placeholder="Ví dụ: Clip trên YouTube, đoạn 0:32"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="pw-note" className={labelCls}>Ghi chú riêng</label>
            <input
              {...FIELDS.addPersonalWord.note}
              id="pw-note"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Ví dụ: hay dùng khi nhớ chuyện cũ"
              className={inputCls}
            />
          </div>
        </div>
        {formNotice ? (
          <p className="mt-3 text-sm font-semibold text-[var(--accent)]" role="status">{formNotice}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={submitForm}
            disabled={addMutation.isPending || updateMutation.isPending}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            <Plus size={16} /> {editingId ? "Lưu thay đổi" : "Lưu vào sổ"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-full bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
            >
              Hủy sửa
            </button>
          ) : null}
        </div>
      </div>

      {/* Tìm kiếm + lọc + chế độ xem */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <label className="relative min-w-52 flex-1 sm:max-w-xs">
          <span className="sr-only">Tìm trong sổ từ</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
          <input
            type="search"
            aria-label="Tìm trong sổ từ"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo từ, nghĩa, nguồn…"
            className="w-full rounded-full bg-[var(--surface)] py-2.5 pl-9 pr-3.5 text-sm outline-none ring-[var(--accent)] focus:ring-2"
          />
        </label>
        {(
          [
            { id: "all", label: "Tất cả" },
            { id: "due", label: `Đến hạn ôn (${dueCount})` },
            { id: "unknown", label: "Chưa nhớ" },
            { id: "known", label: "Đã nhớ" },
            { id: "unmarked", label: "Chưa đánh dấu" },
          ] as const
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={statusFilter === f.id}
            onClick={() => setStatusFilter(f.id)}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold ${statusFilter === f.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto flex gap-1 rounded-full bg-[var(--surface)] p-1">
          <button
            type="button"
            aria-pressed={mode === "list"}
            onClick={() => setMode("list")}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${mode === "list" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}
          >
            Danh sách
          </button>
          <button
            type="button"
            aria-pressed={mode === "flashcards"}
            onClick={() => { setMode("flashcards"); setFcFlipped(false); setFcIndex(0); }}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${mode === "flashcards" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}
          >
            Flashcard ôn tập
          </button>
        </span>
      </div>
      {listNotice ? <p className="mt-2 text-sm text-[var(--bad)]">{listNotice}</p> : null}

      {mode === "list" ? (
        words.length === 0 ? (
          <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
            <p className="font-semibold">Sổ đang trống.</p>
            <p className="mt-1 text-sm text-[var(--dim)]">Gặp từ hay trong clip, quay lại đây lưu vào form phía trên.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
            <p className="font-semibold">Không có từ nào khớp với tìm kiếm / bộ lọc này.</p>
            <p className="mt-1 text-sm text-[var(--dim)]">Thử xóa chữ trong ô tìm hoặc chọn bộ lọc khác nhé.</p>
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            {dayGroups.length > 1 ? (
              <div className="flex flex-wrap items-center gap-1.5" aria-label="Nhảy tới một ngày trong sổ">
                <span className="text-xs font-bold text-[var(--dim)]">Theo ngày:</span>
                {dayGroups.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => {
                      setDayOpenOverrides((prev) => ({ ...prev, [g.key]: true }));
                      requestAnimationFrame(() => {
                        document
                          .getElementById(`pw-day-${g.key}`)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      });
                    }}
                    className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--accent)]"
                  >
                    Ngày {formatDayDate(g.sampleMs)} ({g.words.length})
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setDayOpenOverrides(
                      Object.fromEntries(dayGroups.map((g) => [g.key, true])),
                    )
                  }
                  className="rounded-full bg-[var(--surface2)] px-3 py-1.5 text-xs font-bold"
                >
                  Mở hết các ngày
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDayOpenOverrides(
                      Object.fromEntries(
                        dayGroups.map((g) => [g.key, g.key === localDayKey(Date.now())]),
                      ),
                    )
                  }
                  className="rounded-full bg-[var(--surface2)] px-3 py-1.5 text-xs font-bold"
                >
                  Chỉ mở hôm nay
                </button>
              </div>
            ) : null}
            {dayGroups.map((g) => {
              const open = isDayOpen(g);
              const gKnown = g.words.filter((w) => w.status === "known").length;
              const gUnknown = g.words.filter((w) => w.status === "unknown").length;
              const gDue = g.words.filter((w) => isWordDue(w, nowMs)).length;
              const isToday = g.key === localDayKey(nowMs);
              return (
                <section key={g.key} id={`pw-day-${g.key}`} aria-label={`Từ thêm vào ngày ${formatDayDate(g.sampleMs)}`} className="scroll-mt-4">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={`${open ? "Thu gọn" : "Mở ra"} nhóm ngày ${formatDayDate(g.sampleMs)} — ${g.words.length} từ`}
                    onClick={() =>
                      setDayOpenOverrides((prev) => ({ ...prev, [g.key]: !open }))
                    }
                    className="flex w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-left"
                  >
                    <CalendarDays size={19} className="shrink-0 text-[var(--accent)]" />
                    <span className="text-base font-extrabold">
                      Ngày {formatDayDate(g.sampleMs)}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${isToday ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface2)] text-[var(--dim)]"}`}
                    >
                      {dayRelativeLabel(g.sampleMs, nowMs)}
                    </span>
                    <span className="text-sm font-semibold text-[var(--dim)]">
                      {g.words.length} từ
                      {gKnown > 0 ? ` · ${gKnown} đã nhớ` : ""}
                      {gUnknown > 0 ? ` · ${gUnknown} chưa nhớ` : ""}
                      {gDue > 0 ? ` · ${gDue} đến hạn ôn` : ""}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`ml-auto shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <ul className="mt-2.5 space-y-2.5">
                      {g.words.map((w) => (
              <li key={w.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <WordJp jp={w.jp} reading={w.reading || w.jp} className="text-lg font-medium" />
                    <span className="block text-sm text-[var(--peach)]">{w.vi}</span>
                  </div>
                  <SpeakBtn text={w.jp} label={`Nghe từ ${w.jp}`} />
                  <PersonalMarkBtns word={w} onSetStatus={onSetWordStatus} />
                </div>
                {w.exampleJp ? (
                  <div className="mt-2 flex items-start gap-2 border-t border-[var(--border)] pt-2">
                    <p className="min-w-0 flex-1 text-sm leading-relaxed">
                      <Furi text={w.exampleJp} />
                      {w.exampleVi ? <span className="mt-0.5 block text-[var(--dim)]">{w.exampleVi}</span> : null}
                    </p>
                    <SpeakBtn text={w.exampleJp} label={`Nghe câu gốc của ${w.jp}`} size={16} />
                  </div>
                ) : null}
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--dim)]">
                  {w.source ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                      <Clapperboard size={13} /> {w.source}
                    </span>
                  ) : null}
                  <span>Thêm lúc {new Date(w.createdAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</span>
                  {w.status ? (
                    <span className={`font-bold ${w.status === "known" ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                      {w.status === "known" ? "Đã nhớ" : "Chưa nhớ"}
                    </span>
                  ) : null}
                  {isWordDue(w, nowMs) ? (
                    <span className="inline-flex items-center gap-1 font-bold text-[var(--bad)]">
                      <CalendarClock size={13} /> Đến hạn ôn
                    </span>
                  ) : w.dueAt ? (
                    <span>Ôn tiếp: {new Date(w.dueAt).toLocaleDateString("vi-VN")}</span>
                  ) : null}
                  {w.reviewCount > 0 ? <span>Đã qua {w.reviewCount} vòng ôn</span> : null}
                  <LessonRefChip jp={w.jp} reading={w.reading} onOpen={onOpenLessonWord} />
                </div>
                {w.note ? (
                  <p className="mt-1.5 flex items-start gap-1.5 text-sm text-[var(--dim)]">
                    <Lightbulb size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" /> {w.note}
                  </p>
                ) : null}
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(w)}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--surface2)] px-3 py-1.5 text-xs font-bold"
                  >
                    <Pencil size={13} /> Sửa
                  </button>
                  {confirmDeleteId === w.id ? (
                    <>
                      <span className="inline-flex items-center text-xs font-semibold text-[var(--bad)]">Xóa hẳn từ này?</span>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(w.id)}
                        disabled={deleteMutation.isPending}
                        className="rounded-full bg-[var(--bad)] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                      >
                        Xóa thật
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-full bg-[var(--surface2)] px-3 py-1.5 text-xs font-bold"
                      >
                        Giữ lại
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(w.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--surface2)] px-3 py-1.5 text-xs font-bold text-[var(--bad)]"
                    >
                      <Trash2 size={13} /> Xóa
                    </button>
                  )}
                </div>
              </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            })}
          </div>
        )
      ) : words.length === 0 ? (
        <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Chưa có từ nào trong sổ để làm flashcard.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Lưu vài từ mới ở form phía trên trước, rồi quay lại đây ôn bằng flashcard nhé.</p>
        </div>
      ) : fcDeck.length === 0 || !fcCurrent ? (
        <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">
            {fcOnlyDue && dueCount === 0
              ? "Không còn từ nào đến hạn ôn — bạn đã ôn hết phần hôm nay rồi."
              : "Chưa có từ nào khớp với bộ lọc thẻ hiện tại."}
          </p>
          <p className="mt-1 text-sm text-[var(--dim)]">Tắt các bộ lọc bên dưới để ôn tất cả, hoặc đánh dấu ✗ cho vài từ ở Danh sách trước.</p>
          <button
            type="button"
            onClick={() => { setFcOnlyUnknown(false); setFcOnlyDue(false); }}
            className="mt-3 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
          >
            Ôn tất cả {words.length} từ
          </button>
        </div>
      ) : (
        <div className="mt-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[var(--dim)]">Bộ thẻ sổ từ: {fcDeck.length} thẻ</span>
            <button
              type="button"
              aria-pressed={fcOnlyDue}
              onClick={() => { setFcOnlyDue((v) => !v); setFcIndex(0); setFcFlipped(false); setFcShuffledIds(null); }}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold ${fcOnlyDue ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
            >
              Chỉ ôn đến hạn ({dueCount})
            </button>
            <button
              type="button"
              aria-pressed={fcOnlyUnknown}
              onClick={() => { setFcOnlyUnknown((v) => !v); setFcIndex(0); setFcFlipped(false); setFcShuffledIds(null); }}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold ${fcOnlyUnknown ? "bg-[var(--bad)] text-white" : "bg-[var(--surface)]"}`}
            >
              Chỉ ôn chưa nhớ ({words.filter((w) => w.status === "unknown").length})
            </button>
            <button
              type="button"
              onClick={fcShuffle}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold"
            >
              <Shuffle size={16} /> Trộn thẻ
            </button>
            <button
              type="button"
              onClick={() => { setFcDirection((d) => (d === "jp-vi" ? "vi-jp" : "jp-vi")); setFcFlipped(false); }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold"
            >
              <RotateCcw size={16} /> {fcDirection === "jp-vi" ? "Mặt trước: Nhật → Việt" : "Mặt trước: Việt → Nhật"}
            </button>
          </div>
          <div className="flip-scene mx-auto h-96 max-w-md">
            <div
              className={`flip-inner cursor-pointer select-none ${fcFlipped ? "flipped" : ""}`}
              role="button"
              aria-label={fcFlipped ? "Lật về mặt trước" : "Lật thẻ xem nghĩa và câu gốc"}
              tabIndex={0}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
                setFcFlipped((f) => !f);
              }}
              onKeyDown={(e) => { if (e.key === "Enter") setFcFlipped((f) => !f); }}
            >
              {/* Mặt trước chỉ còn nội dung chính: từ đang ôn */}
              <div className="flip-face overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6">
                {fcDirection === "jp-vi" ? (
                  <WordJp jp={fcCurrent.jp} reading={fcCurrent.reading || fcCurrent.jp} className="text-4xl font-bold" />
                ) : (
                  <span className="text-center text-3xl font-bold">{fcCurrent.vi}</span>
                )}
                <span aria-hidden="true" className="absolute bottom-3 right-3.5 text-[var(--dim)] opacity-60">
                  <RotateCcw size={16} />
                </span>
              </div>
              <div className="flip-face flip-back overflow-y-auto rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface2)] p-5" style={{ justifyContent: "flex-start", alignItems: "stretch" }}>
                <span aria-hidden="true" className="absolute bottom-3 right-3.5 text-[var(--dim)] opacity-60">
                  <RotateCcw size={16} />
                </span>
                {fcDirection === "jp-vi" ? (
                  <p className="w-full text-center">
                    <span className="text-2xl font-bold">{fcCurrent.vi}</span>
                    <span className="jp mt-1 block text-base text-[var(--peach)]">
                      {fcCurrent.jp}{fcCurrent.reading ? `（${fcCurrent.reading}）` : ""}
                    </span>
                  </p>
                ) : (
                  <p className="w-full text-center">
                    <WordJp jp={fcCurrent.jp} reading={fcCurrent.reading || fcCurrent.jp} className="text-3xl font-bold" />
                    <span className="mt-2 block"><SpeakBtn text={fcCurrent.jp} label={`Nghe từ ${fcCurrent.jp}`} /></span>
                  </p>
                )}
                {fcCurrent.exampleJp ? (
                  <div className="mt-3 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">Câu gốc bạn đã gặp</p>
                    <div className="mt-1 flex items-start gap-2">
                      <p className="min-w-0 flex-1 text-sm leading-relaxed">
                        <Furi text={fcCurrent.exampleJp} />
                        {fcCurrent.exampleVi ? <span className="mt-0.5 block text-xs text-[var(--dim)]">{fcCurrent.exampleVi}</span> : null}
                      </p>
                      <SpeakBtn text={fcCurrent.exampleJp} label={`Nghe câu gốc của ${fcCurrent.jp}`} size={15} />
                    </div>
                  </div>
                ) : null}
                {fcCurrent.source ? (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                    <Clapperboard size={13} /> {fcCurrent.source}
                  </p>
                ) : null}
                {fcLessonRef ? (
                  <p className="mt-2 text-left text-xs">
                    <span onClick={(e) => e.stopPropagation()}>
                      <LessonRefChip jp={fcCurrent.jp} reading={fcCurrent.reading} onOpen={onOpenLessonWord} />
                    </span>
                  </p>
                ) : null}
                {fcCurrent.note ? <p className="mt-1.5 text-sm text-[var(--dim)]">{fcCurrent.note}</p> : null}
              </div>
            </div>
          </div>
          <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Thẻ trước trong sổ từ"
              onClick={() => fcGo(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)]"
            >
              <ChevronLeft size={22} />
            </button>
            <span className="text-sm font-semibold text-[var(--dim)]">
              {Math.min(fcIndex + 1, fcDeck.length)} / {fcDeck.length}
            </span>
            <div onClick={(e) => e.stopPropagation()}>
              <PersonalMarkBtns word={fcCurrent} labeled onMark={fcAdvanceAfterMark} onSetStatus={onSetWordStatus} />
            </div>
            <button
              type="button"
              aria-label="Thẻ sau trong sổ từ"
              onClick={() => fcGo(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)]"
            >
              <ChevronRight size={22} />
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-[var(--dim)]">
            Bấm vào thẻ hoặc nhấn Space để lật thẻ · ← → để chuyển thẻ.
          </p>
        </div>
      )}
    </section>
  );
}

/* ------------------------------ Trang chủ ------------------------------ */

function HomeSection({
  marks,
  bestScore,
  bestTotal,
  personalWords,
  onOpenLesson,
  onOpenRoadmap,
  onOpenGuide,
  onOpenNotebook,
}: {
  marks: Record<string, Mark>;
  bestScore: number | null;
  bestTotal: number | null;
  personalWords: PersonalWord[];
  onOpenLesson: (id: string) => void;
  onOpenRoadmap: () => void;
  onOpenGuide: () => void;
  onOpenNotebook: () => void;
}) {
  const perLesson = LESSONS.map((l) => {
    const known = l.allWords.filter((w) => marks[w.id] === "known").length;
    return { lesson: l, known, total: l.allWords.length };
  });
  const totalKnown = perLesson.reduce((s, p) => s + p.known, 0);
  const totalWords = perLesson.reduce((s, p) => s + p.total, 0);
  const doneLessons = perLesson.filter((p) => p.known === p.total).length;
  const nextUp = perLesson.find((p) => p.known < p.total) ?? perLesson[perLesson.length - 1]!;

  return (
    <section aria-label="Trang chủ — lộ trình 16 bài">
      <h2 className="text-2xl font-extrabold">Lộ trình học của bạn · N5 → N4 + cầu nối N4+</h2>
      <p className="mt-1.5 text-sm text-[var(--dim)]">
        Học theo thứ tự từ bài 1 đến 16. Bấm vào một bài để học.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <p className="text-xs font-bold tracking-wide text-[var(--dim)]">TIẾN ĐỘ CHUNG</p>
          <p className="mt-1 text-2xl font-extrabold">
            <span className="text-[var(--good)]">{totalKnown}</span>
            <span className="text-base font-bold text-[var(--dim)]"> / {totalWords} từ đã nhớ</span>
          </p>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--surface2)]"
            role="progressbar"
            aria-valuenow={totalKnown}
            aria-valuemin={0}
            aria-valuemax={totalWords}
            aria-label="Tiến độ từ đã nhớ toàn lộ trình"
          >
            <div
              className="h-full rounded-full bg-[var(--good)] transition-all"
              style={{ width: `${totalWords ? (totalKnown / totalWords) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <p className="text-xs font-bold tracking-wide text-[var(--dim)]">BÀI ĐÃ THUỘC HẾT</p>
          <p className="mt-1 text-2xl font-extrabold">
            {doneLessons}
            <span className="text-base font-bold text-[var(--dim)]"> / {LESSONS.length} bài</span>
          </p>
        </div>
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <p className="text-xs font-bold tracking-wide text-[var(--dim)]">QUIZ CAO NHẤT</p>
          <p className="mt-1 text-2xl font-extrabold">
            {bestScore !== null ? (
              <>
                {bestScore}
                <span className="text-base font-bold text-[var(--dim)]"> / {bestTotal} câu</span>
              </>
            ) : (
              <span className="text-base font-bold text-[var(--dim)]">Chưa làm bài quiz nào</span>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent)]">
            <NotebookPen size={14} /> SỔ TỪ CỦA TÔI — TỪ VỚT ĐƯỢC TỪ CLIP &amp; NGOÀI ĐỜI
          </p>
          <p className="mt-0.5 font-bold">
            {personalWords.length > 0
              ? `Bạn đã lưu ${personalWords.length} từ riêng · ${personalWords.filter((w) => w.status === "known").length} đã nhớ · ${personalWords.filter((w) => w.status === "unknown").length} chưa nhớ`
              : "Xem clip thấy từ hay? Lưu ngay vào đây, đừng để trôi mất"}
          </p>
          <p className="mt-0.5 text-sm text-[var(--dim)]">
            Từ gặp trong clip, nhạc, truyện — gom vào đây kèm câu gốc, ôn bằng flashcard riêng.
            {(() => {
              const due = personalWords.filter((w) => isWordDue(w, Date.now())).length;
              return due > 0 ? (
                <span className="font-bold text-[var(--bad)]"> Hôm nay có {due} từ trong sổ đến hạn ôn.</span>
              ) : null;
            })()}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNotebook}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)]"
        >
          <BookmarkPlus size={16} /> {personalWords.length > 0 ? "Mở sổ từ" : "Lưu từ đầu tiên"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-wide text-[var(--accent)]">
            {nextUp.known > 0 ? "HỌC TIẾP" : "BẮT ĐẦU TỪ ĐÂY"}
          </p>
          <p className="mt-0.5 font-bold">
            Bài {nextUp.lesson.no} · {nextUp.lesson.titleVi}{" "}
            <span className="text-sm font-semibold text-[var(--peach)]"><Furi text={nextUp.lesson.jpKicker} /></span>
          </p>
          <p className="mt-0.5 text-sm text-[var(--dim)]">
            Đã nhớ {nextUp.known}/{nextUp.total} từ của bài này.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenLesson(nextUp.lesson.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)]"
        >
          {nextUp.known > 0 ? "Học tiếp bài này" : "Vào học bài này"} <ArrowRight size={16} />
        </button>
      </div>

      <h3 className="mb-3 mt-7 flex items-center gap-2 text-lg font-bold">
        <MapIcon size={19} className="text-[var(--accent)]" /> Lộ trình từng bài
      </h3>
      <ol>
        {perLesson.map(({ lesson: l, known, total }, idx) => {
          const rm = ROADMAP_LESSONS.find((r) => r.no === l.no);
          const done = known === total;
          const started = known > 0;
          return (
            <li key={l.id} className="relative flex gap-3 pb-3 last:pb-0">
              {idx < perLesson.length - 1 ? (
                <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-9 w-0.5 bg-[var(--border)]" />
              ) : null}
              <span
                aria-hidden="true"
                className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                  done
                    ? "bg-[var(--good)] text-white"
                    : started
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "bg-[var(--surface2)] text-[var(--dim)]"
                }`}
              >
                {done ? <Check size={16} /> : l.no}
              </span>
              <article className="min-w-0 flex-1 rounded-[var(--radius)] bg-[var(--surface)] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="min-w-0 flex-1 font-bold">
                    Bài {l.no} · {l.titleVi}{" "}
                    {rm ? <span className="jp text-sm font-semibold text-[var(--peach)]">· {rm.jpTitle}</span> : null}
                  </h4>
                  {done ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--good)] px-2.5 py-1 text-xs font-bold text-white">
                      <CheckCircle2 size={13} /> Đã thuộc hết
                    </span>
                  ) : started ? (
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                      Đang học
                    </span>
                  ) : (
                    <span className="rounded-full bg-[var(--surface2)] px-2.5 py-1 text-xs font-bold text-[var(--dim)]">
                      Chưa bắt đầu
                    </span>
                  )}
                </div>
                {rm ? <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">{rm.topic}</p> : null}
                {(() => {
                  const ns = getLessonNewStats(l);
                  return (
                    <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold">
                      <span className="rounded-full bg-[var(--surface2)] px-2.5 py-1 text-[var(--teal)]">
                        Mới: {ns.vocabNew} từ · {ns.verbsNew} động từ · {ns.kanjiNew} kanji · {ns.grammarNew} ngữ pháp
                      </span>
                      <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{total} mục từ/động từ</span>
                      <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{l.dialogues.length} hội thoại</span>
                      <span className="rounded-full bg-[var(--surface2)] px-2 py-1">3 bài đọc</span>
                    </p>
                  );
                })()}
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div
                    className="h-2 min-w-28 flex-1 overflow-hidden rounded-full bg-[var(--surface2)]"
                    role="progressbar"
                    aria-valuenow={known}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-label={`Tiến độ Bài ${l.no}: đã nhớ ${known} trên ${total} từ`}
                  >
                    <div
                      className="h-full rounded-full bg-[var(--good)] transition-all"
                      style={{ width: `${(known / total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[var(--dim)]">
                    Đã nhớ {known}/{total}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(l.id)}
                    aria-label={`Vào học Bài ${l.no}: ${l.titleVi}`}
                    className="ml-auto inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-2 text-sm font-bold text-[var(--on-accent)]"
                  >
                    {done ? "Ôn lại" : started ? "Học tiếp" : "Vào học"} <ChevronRight size={15} />
                  </button>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onOpenRoadmap}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"
        >
          <ListChecks size={16} className="text-[var(--accent)]" /> Xem chi tiết lộ trình &amp; đối chiếu chuẩn N4
        </button>
        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"
        >
          <GitBranch size={16} className="text-[var(--accent)]" /> Hướng dẫn cập nhật lên repo GitHub
        </button>
      </div>
    </section>
  );
}

/* ------------------------------ App chính ------------------------------ */

type MainTab = "hoc" | "nghe" | "noi" | "hoithoai" | "doc" | "baitap" | "lotrinh" | "huongdan";
type HocSection = "muctieu" | "tuvung" | "thamkhao" | "kanji" | "dongtu" | "nguphap" | "onnguphap" | "doc" | "quiz" | "flashcard" | "hoithoai" | "sodem" | "loi";

const HOC_SECTIONS: { id: HocSection; no: string; label: string }[] = [
  { id: "tuvung", no: "1", label: "Từ vựng lõi" },
  { id: "thamkhao", no: "2", label: "Tham khảo" },
  { id: "kanji", no: "3", label: "Kanji" },
  { id: "dongtu", no: "4", label: "Động từ" },
  { id: "nguphap", no: "5", label: "Ngữ pháp" },
  { id: "onnguphap", no: "6", label: "Ôn ngữ pháp" },
  { id: "doc", no: "7", label: "Đọc hiểu" },
  { id: "quiz", no: "8", label: "Câu hỏi nhanh" },
  { id: "flashcard", no: "9", label: "Flashcard" },
  { id: "hoithoai", no: "10", label: "Hội thoại" },
];

function studySectionLabel(section: HocSection) {
  return HOC_SECTIONS.find((item) => item.id === section)?.label ?? section;
}

export function App() {
  // Ban standalone cho may local: tien do hoc, diem quiz, cai dat furigana
  // va So tu deu luu bang localStorage cua trinh duyet, khong can server.
  // Cac khoa luu: nihongo16-marks / nihongo16-furigana /
  // nihongo16-best-quiz / nihongo16-personal-words / nihongo16-selected-vocab.
  const [selectedVocabIds, setSelectedVocabIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("nihongo16-selected-vocab");
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      return new Set(ids);
    } catch { return new Set(); }
  });
  const [selectedKanjiChars, setSelectedKanjiChars] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("nihongo16-selected-kanji");
      const chars = raw ? (JSON.parse(raw) as string[]) : [];
      return new Set(chars);
    } catch { return new Set(); }
  });
  const [marks, setMarks] = useState<Record<string, Mark>>(() => {
    try {
      const raw = localStorage.getItem("nihongo16-marks");
      return raw ? (JSON.parse(raw) as Record<string, Mark>) : {};
    } catch { return {}; }
  });
  const [furigana, setFuriganaState] = useState<boolean>(() => {
    try { return localStorage.getItem("nihongo16-furigana") !== "off"; } catch { return true; }
  });
  const [best, setBest] = useState<{ score: number; total: number } | null>(() => {
    try {
      const raw = localStorage.getItem("nihongo16-best-quiz");
      return raw ? (JSON.parse(raw) as { score: number; total: number }) : null;
    } catch { return null; }
  });
  const [personalWords, setPersonalWordsState] = useState<PersonalWord[]>(() => {
    try {
      const raw = localStorage.getItem("nihongo16-personal-words");
      return raw ? (JSON.parse(raw) as PersonalWord[]) : [];
    } catch { return []; }
  });

  const progress = {
    data: { marks, bestScore: best?.score ?? null, bestTotal: best?.total ?? null, furigana },
    isPending: false,
    isError: false,
  };
  const personalQuery = {
    data: { words: personalWords },
    isPending: false,
    isError: false,
    refetch: () => {},
  };

  const toggleSelectedKanjiChar = useCallback((char: string) => {
    setSelectedKanjiChars((prev) => {
      const next = new Set(prev);
      if (next.has(char)) next.delete(char); else next.add(char);
      try { localStorage.setItem("nihongo16-selected-kanji", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearSelectedKanjiKeys = useCallback((keys: string[]) => {
    if (keys.length === 0) return;
    setSelectedKanjiChars((prev) => {
      const next = new Set(prev);
      for (const k of keys) next.delete(k);
      try { localStorage.setItem("nihongo16-selected-kanji", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const toggleSelectedVocab = useCallback((id: string) => {
    setSelectedVocabIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      try { localStorage.setItem("nihongo16-selected-vocab", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearSelectedVocabIds = useCallback((ids: string[]) => {
    if (ids.length === 0) return;
    setSelectedVocabIds((prev) => {
      const next = new Set(prev);
      for (const id of ids) next.delete(id);
      try { localStorage.setItem("nihongo16-selected-vocab", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setMark = useCallback((id: string, status: Mark | null) => {
    setMarks((prev) => {
      const next = { ...prev };
      if (status === null) delete next[id]; else next[id] = status;
      try { localStorage.setItem("nihongo16-marks", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearUnknownMarks = useCallback((ids?: string[]) => {
    setMarks((prev) => {
      const next = { ...prev };
      if (ids) {
        for (const id of ids) {
          if (next[id] === "unknown") delete next[id];
        }
      } else {
        for (const [id, st] of Object.entries(next)) {
          if (st === "unknown") delete next[id];
        }
      }
      try { localStorage.setItem("nihongo16-marks", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setFurigana = useCallback((on: boolean) => {
    setFuriganaState(on);
    try { localStorage.setItem("nihongo16-furigana", on ? "on" : "off"); } catch { /* ignore */ }
  }, []);
  const furiganaMutation = { mutate: (on: boolean) => setFurigana(on) };

  const saveBestScore = useCallback((score: number, total: number) => {
    setBest((prev) => {
      if (prev && prev.score >= score) return prev;
      const next = { score, total };
      try { localStorage.setItem("nihongo16-best-quiz", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const savePersonalWords = (next: PersonalWord[]) => {
    setPersonalWordsState(next);
    try { localStorage.setItem("nihongo16-personal-words", JSON.stringify(next)); } catch { /* ignore */ }
  };

  const addPersonalWord = (form: PersonalFormState) => {
    const now = Date.now();
    const word: PersonalWord = {
      id: `pw-${now}-${Math.random().toString(36).slice(2, 8)}`,
      jp: form.jp.trim(), reading: form.reading.trim(), vi: form.vi.trim(),
      exampleJp: form.exampleJp.trim(), exampleVi: form.exampleVi.trim(),
      source: form.source.trim(), note: form.note.trim(),
      status: null, reviewCount: 0, lastReviewedAt: null,
      dueAt: now, createdAt: now,
    };
    savePersonalWords([word, ...personalWords]);
  };
  const updatePersonalWord = (args: PersonalFormState & { id: string }) => {
    savePersonalWords(personalWords.map((w) => (w.id === args.id ? {
      ...w,
      jp: args.jp.trim(), reading: args.reading.trim(), vi: args.vi.trim(),
      exampleJp: args.exampleJp.trim(), exampleVi: args.exampleVi.trim(),
      source: args.source.trim(), note: args.note.trim(),
    } : w)));
  };
  const deletePersonalWord = (id: string) => {
    savePersonalWords(personalWords.filter((w) => w.id !== id));
  };
  const setPersonalWordStatus = (id: string, status: "known" | "unknown" | null) => {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    savePersonalWords(personalWords.map((w) => {
      if (w.id !== id) return w;
      if (status === "known") {
        const streak = w.reviewCount + 1;
        const intervals = [2, 5, 12, 30, 60];
        const days = intervals[Math.min(streak - 1, intervals.length - 1)] ?? 60;
        return { ...w, status, reviewCount: streak, lastReviewedAt: now, dueAt: now + days * dayMs };
      }
      if (status === "unknown") {
        return { ...w, status, reviewCount: 0, lastReviewedAt: now, dueAt: now + dayMs };
      }
      return { ...w, status: null, dueAt: now };
    }));
  };
  const importPersonalWords = (rows: ImportRow[]): { added: number; skipped: number } => {
    const seen = new Set(personalWords.map((w) => w.jp.replace(/[\s\u3000]/g, "")));
    const now = Date.now();
    let added = 0;
    let skipped = 0;
    const fresh: PersonalWord[] = [];
    rows.forEach((row, i) => {
      const key = row.jp.replace(/[\s\u3000]/g, "");
      if (!key || seen.has(key)) { skipped += 1; return; }
      seen.add(key);
      const stamp = now + (rows.length - i);
      fresh.push({
        id: `pw-${now}-${i}-${Math.random().toString(36).slice(2, 8)}`,
        jp: row.jp.trim(), reading: row.reading.trim(), vi: row.vi.trim(),
        exampleJp: row.exampleJp.trim(), exampleVi: row.exampleVi.trim(),
        source: row.source.trim(), note: row.note.trim(),
        status: null, reviewCount: 0, lastReviewedAt: null,
        dueAt: stamp, createdAt: stamp,
      });
      added += 1;
    });
    if (fresh.length > 0) savePersonalWords([...fresh, ...personalWords]);
    return { added, skipped };
  };

  const [lessonId, setLessonId] = useState<string>(LESSONS[0]!.id);
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0]!;
  const lessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);

  const [starredRevision, setStarredRevision] = useState(0);
  const starredVocab = useMemo(() => {
    void starredRevision;
    return readLocalSet(`nihongo16-starred-vocab-${lesson.id}`);
  }, [lesson.id, starredRevision]);
  const starredVerbs = useMemo(() => {
    void starredRevision;
    return readLocalSet(`nihongo16-starred-verbs-${lesson.id}`);
  }, [lesson.id, starredRevision]);

  const toggleStarredVocab = useCallback((id: string) => {
    const key = `nihongo16-starred-vocab-${lesson.id}`;
    const next = readLocalSet(key);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem(key, JSON.stringify([...next])); } catch { /* ignore */ }
    setStarredRevision((r) => r + 1);
  }, [lesson.id]);

  const toggleStarredVerb = useCallback((id: string) => {
    const key = `nihongo16-starred-verbs-${lesson.id}`;
    const next = readLocalSet(key);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem(key, JSON.stringify([...next])); } catch { /* ignore */ }
    setStarredRevision((r) => r + 1);
  }, [lesson.id]);

  const [tab, setTab] = useState<MainTab>("hoc");
  const [hocSection, setHocSection] = useState<HocSection>("tuvung");
  const [readingTarget, setReadingTarget] = useState<{ lessonId: string; readingIdx: number; seq: number } | null>(null);
  const [lineTarget, setLineTarget] = useState<{ lessonNo: number; lineIdx: number; seq: number } | null>(null);

  const appearanceMap = useMemo(
    () => getLessonAppearanceMap(lesson, FILM_LESSONS.find((d) => d.no === lesson.no)),
    [lesson],
  );

  const openContext = useCallback(
    (target: { section: "doc" | "hoithoai"; readingIdx?: number; lineIdx?: number }) => {
      setHocSection(target.section);
      setTab("hoc");
      if (target.section === "doc" && typeof target.readingIdx === "number") {
        setReadingTarget((prev) => ({
          lessonId: lesson.id,
          readingIdx: target.readingIdx!,
          seq: (prev?.seq ?? 0) + 1,
        }));
      } else if (target.section === "hoithoai" && typeof target.lineIdx === "number") {
        setLineTarget((prev) => ({
          lessonNo: lesson.no,
          lineIdx: target.lineIdx!,
          seq: (prev?.seq ?? 0) + 1,
        }));
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [lesson.id, lesson.no],
  );

  const ctxValue = useMemo<LessonState>(
    () => ({
      marks,
      setMark,
      clearUnknownMarks,
      selectedVocabIds,
      toggleSelectedVocab,
      clearSelectedVocabIds,
      selectedKanjiChars,
      toggleSelectedKanjiChar,
      clearSelectedKanjiKeys,
      starredVocab,
      toggleStarredVocab,
      starredVerbs,
      toggleStarredVerb,
      furigana,
      lesson,
      appearanceMap,
      openContext,
    }),
    [
      marks,
      setMark,
      clearUnknownMarks,
      selectedVocabIds,
      toggleSelectedVocab,
      clearSelectedVocabIds,
      selectedKanjiChars,
      toggleSelectedKanjiChar,
      clearSelectedKanjiKeys,
      starredVocab,
      toggleStarredVocab,
      starredVerbs,
      toggleStarredVerb,
      furigana,
      lesson,
      appearanceMap,
      openContext,
    ],
  );

  const openStudySection = (section: HocSection) => {
    setHocSection(section);
    setTab("hoc");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Trang chủ (lộ trình) là màn hình mở đầu; bấm vào 1 bài mới vào trang bài học.
  const [view, setView] = useState<"home" | "lesson" | "notebook">("home");

  const openLesson = useCallback((id: string) => {
    setLessonId(id);
    setTab("hoc");
    setHocSection("tuvung");
    setView("lesson");
  }, []);

  const openLessonWord = useCallback((ref: LessonWordRef) => {
    setLessonId(ref.lessonId);
    setTab("hoc");
    setHocSection(ref.section);
    setView("lesson");
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view, lessonId]);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      const cur = document.documentElement.dataset.theme;
      if (cur === "dark" || cur === "light") return cur;
    }
    try {
      const saved = localStorage.getItem("bai1-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch { /* ignore */ }
    return typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const isDark = theme === "dark";

  // iOS Safari: mở khoá phát âm ngay lần chạm đầu tiên (giống repo) để các
  // lần phát tự động sau đó (câu tiếp của hội thoại, shadowing) không bị chặn.
  useEffect(() => unlockSpeechOnFirstTap(), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("bai1-theme", theme);
    } catch { /* ignore */ }
  }, [theme]);

  const knownCount = lesson.allWords.filter((w) => marks[w.id] === "known").length;
  const unknownCount = lesson.allWords.filter((w) => marks[w.id] === "unknown").length;

  const mainTabs: { id: MainTab; label: string; icon: ReactNode }[] = [
    { id: "hoc", label: "Học", icon: <BookOpen size={17} /> },
    { id: "nghe", label: "Luyện nghe", icon: <Headphones size={17} /> },
    { id: "noi", label: "Luyện nói", icon: <Mic size={17} /> },
    { id: "hoithoai", label: "Hội thoại", icon: <MessagesSquare size={17} /> },
    { id: "doc", label: "Đọc hiểu", icon: <ClipboardList size={17} /> },
    { id: "baitap", label: "Bài tập thêm", icon: <SquarePen size={17} /> },
    { id: "lotrinh", label: "Lộ trình N4+", icon: <MapIcon size={17} /> },
    { id: "huongdan", label: "Hướng dẫn lên repo", icon: <GitBranch size={17} /> },
  ];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const topNavRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const navEl = topNavRef.current;
    const rootEl = rootRef.current;
    if (!navEl || !rootEl) return;
    const syncNavHeight = () => {
      rootEl.style.setProperty("--top-nav-h", `${Math.ceil(navEl.getBoundingClientRect().height)}px`);
    };
    syncNavHeight();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(syncNavHeight);
    ro.observe(navEl);
    return () => ro.disconnect();
  }, [view]);

  return (
    <LessonCtx.Provider value={ctxValue}>
      <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <header className="mx-auto max-w-5xl px-4 pt-5">
          {view === "home" || view === "notebook" ? (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {view === "notebook" ? (
                <button
                  type="button"
                  onClick={() => setView("home")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 font-bold"
                >
                  <Home size={16} className="text-[var(--accent)]" /> Trang chủ · Lộ trình
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setView("notebook")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 font-bold"
                >
                  <NotebookPen size={16} className="text-[var(--accent)]" /> Sổ từ của tôi
                  {personalWords.length > 0 ? (
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-extrabold text-[var(--on-accent)]">{personalWords.length}</span>
                  ) : null}
                </button>
              )}
              <span className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={furigana}
                  onClick={() => furiganaMutation.mutate(!furigana)}
                  className={`rounded-full px-3.5 py-2 font-semibold ${furigana ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  Furigana: {furigana ? "Bật" : "Tắt"}
                </button>
                <button
                  type="button"
                  aria-pressed={isDark}
                  aria-label={isDark ? "Tắt dark mode, chuyển sang sáng" : "Bật dark mode"}
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-semibold ${isDark ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </span>
            </div>
          ) : (
            <>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setView("home")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold"
                >
                  <Home size={16} className="text-[var(--accent)]" /> Trang chủ · Lộ trình
                </button>
                <button
                  type="button"
                  onClick={() => setView("notebook")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold"
                >
                  <NotebookPen size={16} className="text-[var(--accent)]" /> Sổ từ của tôi
                  {personalWords.length > 0 ? (
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-extrabold text-[var(--on-accent)]">{personalWords.length}</span>
                  ) : null}
                </button>
                <span className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={furigana}
                    onClick={() => furiganaMutation.mutate(!furigana)}
                    className={`rounded-full px-3.5 py-2 text-sm font-semibold ${furigana ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                  >
                    Furigana: {furigana ? "Bật" : "Tắt"}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isDark}
                    aria-label={isDark ? "Tắt dark mode, chuyển sang sáng" : "Bật dark mode"}
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-semibold ${isDark ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                  >
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </span>
              </div>
              <div className="lesson-header -mx-4 rounded-b-xl px-5 py-4 shadow-sm">
                <h1 className="text-2xl font-extrabold">Bài {lesson.no} — {lesson.titleVi}</h1>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <label htmlFor="lesson-picker" className="text-xs font-bold tracking-wide text-[var(--dim)]">
                  CHỌN BÀI HỌC
                </label>
                <select
                  id="lesson-picker"
                  aria-label="Chọn bài học"
                  value={lesson.id}
                  onChange={(e) => openLesson(e.target.value)}
                  className="min-h-10 max-w-full flex-1 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold sm:flex-none"
                >
                  {LESSONS.map((l) => (
                    <option key={l.id} value={l.id}>
                      Bài {l.no} · {l.titleVi}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  aria-label="Bài trước"
                  disabled={lessonIndex <= 0}
                  onClick={() => {
                    const prev = LESSONS[lessonIndex - 1];
                    if (prev) openLesson(prev.id);
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Bài sau"
                  disabled={lessonIndex >= LESSONS.length - 1}
                  onClick={() => {
                    const next = LESSONS[lessonIndex + 1];
                    if (next) openLesson(next.id);
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </>
          )}
          {view === "lesson" ? (
            <>
          {(() => {
            const ns = getLessonNewStats(lesson);
            return (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full border border-[var(--teal)]/35 bg-[var(--surface)] px-3 py-1.5 font-semibold">
                  Học mới: <span className="text-[var(--teal)]">{ns.vocabNew} từ</span> · <span className="text-[var(--teal)]">{ns.verbsNew} động từ</span> · <span className="text-[var(--teal)]">{ns.kanjiNew} kanji</span> · <span className="text-[var(--teal)]">{ns.grammarNew} ngữ pháp</span>
                </span>
                <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                  Đã nhớ <span className="text-[var(--good)]">{knownCount}</span>/{lesson.allWords.length} từ
                </span>
                <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                  Chưa nhớ <span className="text-[var(--bad)]">{unknownCount}</span> từ
                </span>
                {progress.data && progress.data.bestScore !== null ? (
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                    Quiz cao nhất <span className="text-[var(--accent)]">{progress.data.bestScore}/{progress.data.bestTotal}</span>
                  </span>
                ) : null}
              </div>
            );
          })()}
          <div
            className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface)]"
            role="progressbar"
            aria-valuenow={knownCount}
            aria-valuemin={0}
            aria-valuemax={lesson.allWords.length}
            aria-label="Tiến độ từ đã nhớ"
          >
            <div
              className="h-full rounded-full bg-[var(--good)] transition-all"
              style={{ width: `${(knownCount / lesson.allWords.length) * 100}%` }}
            />
          </div>
            </>
          ) : null}
        </header>

        {view === "lesson" ? (
        <nav ref={topNavRef} aria-label="Các phần của bài học" className="sticky top-0 z-20 mt-4 border-y border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-wrap gap-1 px-3 py-2">
            {mainTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold whitespace-nowrap ${tab === t.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)] hover:text-[var(--text)]"}`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </nav>
        ) : null}

        <main className="mx-auto max-w-5xl px-4 pt-5 pb-10">
          {progress.isPending ? (
            <p className="py-10 text-center text-[var(--dim)]">Đang tải tiến độ học…</p>
          ) : progress.isError ? (
            <p className="py-10 text-center text-[var(--bad)]">
              Không tải được tiến độ đã lưu. Nội dung bài học vẫn mở được, bạn thử tải lại trang nhé.
            </p>
          ) : null}

          {view === "home" ? (
            <HomeSection
              marks={marks}
              bestScore={progress.data?.bestScore ?? null}
              bestTotal={progress.data?.bestTotal ?? null}
              personalWords={personalWords}
              onOpenLesson={openLesson}
              onOpenRoadmap={() => {
                setView("lesson");
                setTab("lotrinh");
              }}
              onOpenGuide={() => {
                setView("lesson");
                setTab("huongdan");
              }}
              onOpenNotebook={() => setView("notebook")}
            />
          ) : null}

          {view === "notebook" ? (
            personalQuery.isPending ? (
              <p className="py-10 text-center text-[var(--dim)]">Đang tải sổ từ của bạn…</p>
            ) : personalQuery.isError ? (
              <div className="py-10 text-center">
                <p className="text-[var(--bad)]">Không tải được sổ từ đã lưu.</p>
                <button
                  type="button"
                  onClick={() => void personalQuery.refetch()}
                  className="mt-3 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]"
                >
                  Thử tải lại sổ từ
                </button>
              </div>
            ) : (
              <NotebookSection words={personalWords} onOpenLessonWord={openLessonWord} onAddWord={addPersonalWord} onUpdateWord={updatePersonalWord} onDeleteWord={deletePersonalWord} onSetWordStatus={setPersonalWordStatus} onImportWords={importPersonalWords} />
            )
          ) : null}

          {view === "lesson" && tab === "hoc" ? (
            <div className="md:flex md:gap-6">
              <nav aria-label="Mục lục bài học" className="mb-4 shrink-0 md:mb-0 md:w-52">
                <div className="flex flex-wrap gap-1.5 pb-1 md:sticky md:top-[calc(var(--top-nav-h,6.5rem)+0.75rem)] md:flex-col md:flex-nowrap md:max-h-[calc(100vh-var(--top-nav-h,6.5rem)-1.5rem)] md:overflow-y-auto">
                  {HOC_SECTIONS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={hocSection === s.id}
                      onClick={() => openStudySection(s.id)}
                      className={`shrink-0 rounded-full px-3.5 py-2 text-left text-sm font-semibold whitespace-nowrap md:rounded-[var(--radius)] md:whitespace-normal ${hocSection === s.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                    >
                      <span className="mr-1 opacity-70">{s.no}.</span> {s.label}
                    </button>
                  ))}
                </div>
              </nav>
              <div className="min-w-0 flex-1">
                {hocSection === "muctieu" ? <CanDoSection key={lesson.id} /> : null}
                {hocSection === "tuvung" ? <VocabSection key={lesson.id} /> : null}
                {hocSection === "thamkhao" ? <VocabSection key={`${lesson.id}-reference`} reference /> : null}
                {hocSection === "kanji" ? <KanjiSection key={lesson.id} /> : null}
                {hocSection === "dongtu" ? <VerbsSection key={lesson.id} /> : null}
                {hocSection === "nguphap" ? <GrammarSection key={lesson.id} /> : null}
                {hocSection === "onnguphap" ? <GrammarTheoryReviewSection key={lesson.id} lesson={lesson} furigana={furigana} /> : null}
                {hocSection === "doc" ? <ReadingSection key={lesson.id} initialTarget={readingTarget} /> : null}
                {hocSection === "quiz" ? (
                  <QuizSection
                    key={lesson.id}
                    bestScore={progress.data?.bestScore ?? null}
                    bestTotal={progress.data?.bestTotal ?? null}
                    onSaveScore={saveBestScore}
                  />
                ) : null}
                {hocSection === "flashcard" ? <Flashcards key={lesson.id} /> : null}
                {hocSection === "hoithoai" ? (
                  <DialogueFilmPlayer
                    key={lesson.id}
                    lessonNo={lesson.no}
                    initialLineTarget={lineTarget}
                    selectedVocabIds={selectedVocabIds}
                    onToggleSelectedVocab={toggleSelectedVocab}
                    onSelectLesson={(n) => setLessonId(`l${n}`)}
                  />
                ) : null}
                {hocSection === "sodem" ? <NumbersSection key={lesson.id} /> : null}
                {hocSection === "loi" ? <MistakesSection key={lesson.id} /> : null}
              </div>
            </div>
          ) : null}
          {view === "lesson" && tab === "nghe" ? <ListeningSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "noi" ? <SpeakingSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "hoithoai" ? (
            <DialogueFilmPlayer
              key={lesson.id}
              lessonNo={lesson.no}
              initialLineTarget={lineTarget}
              selectedVocabIds={selectedVocabIds}
              onToggleSelectedVocab={toggleSelectedVocab}
              onSelectLesson={(n) => setLessonId(`l${n}`)}
            />
          ) : null}
          {view === "lesson" && tab === "doc" ? <ReadingSection key={lesson.id} initialTarget={readingTarget} /> : null}
          {view === "lesson" && tab === "baitap" ? (
            <QuizSection key={lesson.id} bestScore={progress.data?.bestScore ?? null} bestTotal={progress.data?.bestTotal ?? null} onSaveScore={saveBestScore} />
          ) : null}
          {view === "lesson" && tab === "lotrinh" ? <RoadmapSection /> : null}
          {view === "lesson" && tab === "huongdan" ? <RepoGuideSection /> : null}
        </main>
      </div>
    </LessonCtx.Provider>
  );
}

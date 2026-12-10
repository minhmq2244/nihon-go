import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  EyeOff,
  Flag,
  GitBranch,
  Headphones,
  Home,
  MessagesSquare,
  ListChecks,
  Map as MapIcon,
  Mic,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Shuffle,
  SquarePen,
  Target,
  Volume2,
  X
} from "lucide-react";
import {
  FORMAT_CHECKLIST,
  LESSONS,
  N4_COVERAGE,
  REPO_GUIDE_STEPS,
  REPO_KEEP,
  ROADMAP_LESSONS,
  ROADMAP_TOTALS,
  type Dialogue,
  type KanjiItem,
  type LessonContent,
  type VerbItem,
  type VocabItem,
} from "./data";
import { parseFuri } from "./furi";
import { PersonalNotebook } from "./PersonalNotebook";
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

type Mark = "known" | "unknown";

interface LessonState {
  marks: Record<string, Mark>;
  setMark: (id: string, status: Mark | null) => void;
  furigana: boolean;
  lesson: LessonContent;
}

const LessonCtx = createContext<LessonState>({
  marks: {},
  setMark: () => { },
  furigana: true,
  lesson: LESSONS[0]!,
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

function BrandMark({ onClick }: { onClick?: () => void }) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-lg font-extrabold text-[var(--on-accent)] shadow-xs"
      >
        日
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">
          Nihongo
        </span>
        <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
          N5 → N4+
        </span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Nihongo — Về trang chủ lộ trình"
        className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-left shadow-xs"
      >
        {inner}
      </button>
    );
  }

  return <div className="inline-flex items-center gap-2.5">{inner}</div>;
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
  const [pulsing, setPulsing] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        setPulsing(true);
        void speak(text, rate, { role });
      }}
      onAnimationEnd={() => setPulsing(false)}
      className={`btn-speak inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface2)] text-[var(--peach)] hover:bg-[var(--border)] ${pulsing ? "btn-speak-pulse" : ""}`}
    >
      <Volume2 size={size} />
    </button>
  );
}

function MarkBtns({ wordId, labeled }: { wordId: string; labeled?: boolean }) {
  const { marks, setMark } = useLesson();
  const cur = marks[wordId];
  const base =
    "inline-flex items-center justify-center gap-1 rounded-full font-semibold transition";
  const sizeCls = labeled ? "px-4 py-2 text-sm min-h-10" : "h-9 w-9";
  return (
    <span className="inline-flex shrink-0 items-center gap-2">
      <button
        type="button"
        aria-label={`Đánh dấu đã nhớ: ${wordId}`}
        aria-pressed={cur === "known"}
        onClick={(e) => {
          e.stopPropagation();
          setMark(wordId, cur === "known" ? null : "known");
        }}
        className={`${base} ${sizeCls} ${cur === "known"
          ? "btn-mark-pop bg-[var(--good)] text-white"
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
          setMark(wordId, cur === "unknown" ? null : "unknown");
        }}
        className={`${base} ${sizeCls} ${cur === "unknown"
          ? "btn-mark-pop bg-[var(--bad)] text-white"
          : "bg-[var(--surface2)] text-[var(--bad)] hover:bg-[var(--border)]"
          }`}
      >
        <X size={17} />
        {labeled ? "Chưa nhớ" : null}
      </button>
    </span>
  );
}

function SectionTitle({ no, title, sub }: { no: string; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-baseline gap-2 text-xl font-bold">
        <span className="text-[var(--accent)]">{no}</span>
        <span>{title}</span>
      </h2>
      {sub ? <p className="mt-1 text-sm text-[var(--dim)]">{sub}</p> : null}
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

function useMaskState() {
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

  const clearSuffixes = (suffixes: readonly string[]) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      for (const k of next) {
        if (suffixes.some((s) => k.endsWith(s))) next.delete(k);
      }
      return next;
    });

  const toggleHideJp = () => {
    setHideJp((v) => !v);
    clearSuffixes([":jp", ":forms", ":exJp"]);
  };

  const toggleHideVi = () => {
    setHideVi((v) => !v);
    clearSuffixes([":vi", ":exVi"]);
  };

  return { hideJp, hideVi, revealed, toggleReveal, toggleHideJp, toggleHideVi };
}

function StickyMaskBar({ children, hint }: { children: ReactNode; hint: string }) {
  return (
    <div
      className="sticky z-10 -mx-2 mb-4 flex flex-wrap items-center gap-2 border-b border-[var(--border)] bg-[var(--bg)]/95 px-2 py-2.5 backdrop-blur"
      style={{ top: "var(--lesson-nav-h, 53px)" }}
    >
      {children}
      <span className="inline-flex items-center text-xs text-[var(--dim)]">{hint}</span>
    </div>
  );
}

function MaskButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--text)]"}`}
    >
      {active ? <Eye size={16} /> : <EyeOff size={16} />} {label}
    </button>
  );
}

function VocabSection() {
  const { lesson } = useLesson();
  const { hideJp, hideVi, revealed, toggleReveal, toggleHideJp, toggleHideVi } = useMaskState();

  const renderRow = (item: VocabItem) => {
    const jpHidden = hideJp && !revealed.has(item.id + ":jp");
    const viHidden = hideVi && !revealed.has(item.id + ":vi");
    const exJpHidden = hideJp && !revealed.has(item.id + ":exJp");
    const exViHidden = hideVi && !revealed.has(item.id + ":exVi");
    return (
      <li
        key={item.id}
        className="rounded-[var(--radius)] bg-[var(--surface)] p-3.5"
      >
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {jpHidden ? (
              <button
                type="button"
                aria-label={`Hiện từ: ${item.jp}`}
                onClick={() => toggleReveal(item.id + ":jp")}
                className="block text-left"
              >
                <span className="jp text-lg tracking-widest text-[var(--dim)]">・・・・</span>
              </button>
            ) : (
              <div className="block text-left">
                <WordJp jp={item.jp} reading={item.reading} className="text-lg font-medium" />
              </div>
            )}
            {viHidden ? (
              <button
                type="button"
                aria-label={`Hiện nghĩa: ${item.jp}`}
                onClick={() => toggleReveal(item.id + ":vi")}
                className="block text-left"
              >
                <span className="text-sm tracking-widest text-[var(--dim)]">・・・・・・</span>
              </button>
            ) : (
              <div className="block text-left">
                <span className="text-sm text-[var(--peach)]">{item.vi}</span>
              </div>
            )}
          </div>
          <SpeakBtn text={item.jp} label={`Nghe từ ${item.jp}`} />
          <MarkBtns wordId={item.id} />
        </div>
        <div className="mt-2 flex items-start gap-2 border-t border-[var(--border)] pt-2">
          <div className="min-w-0 flex-1 text-sm leading-relaxed">
            {exJpHidden ? (
              <button
                type="button"
                aria-label={`Hiện câu ví dụ của ${item.jp}`}
                onClick={() => toggleReveal(item.id + ":exJp")}
                className="block text-left"
              >
                <span className="jp tracking-widest text-[var(--dim)]">・・・・・・・・</span>
              </button>
            ) : (
              <p>
                <Furi text={item.ex} />
              </p>
            )}
            {exViHidden ? (
              <button
                type="button"
                aria-label={`Hiện nghĩa ví dụ của ${item.jp}`}
                onClick={() => toggleReveal(item.id + ":exVi")}
                className="mt-0.5 block text-left"
              >
                <span className="tracking-widest text-[var(--dim)]">・・・・・・</span>
              </button>
            ) : (
              <span className="mt-0.5 block text-[var(--dim)]">{item.exVi}</span>
            )}
          </div>
          <SpeakBtn text={item.ex} label={`Nghe ví dụ của ${item.jp}`} size={16} />
        </div>
      </li>
    );
  };

  return (
    <section aria-label="Từ vựng">
      <SectionTitle
        no="2"
        title="Từ vựng"
        sub={lesson.vocabSub}
      />
      <StickyMaskBar hint="Đang ẩn thì bấm vào ô ・・・・ để xem lại từng mục.">
        <MaskButton active={hideJp} onClick={toggleHideJp} label="Ẩn từ" />
        <MaskButton active={hideVi} onClick={toggleHideVi} label="Ẩn nghĩa" />
      </StickyMaskBar>
      {lesson.vocabGroups.map((g) => (
        <div key={g.id} className="mb-6">
          <h3 className="mb-2.5 text-base font-bold text-[var(--peach)]">
            {g.title} <span className="text-sm font-normal text-[var(--dim)]">({g.items.length} từ)</span>
          </h3>
          <ul className="space-y-2.5">{g.items.map(renderRow)}</ul>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------ Động từ ------------------------------ */

function VerbsSection() {
  const { lesson } = useLesson();
  const { hideJp, hideVi, revealed, toggleReveal, toggleHideJp, toggleHideVi } = useMaskState();

  return (
    <section aria-label="Động từ">
      <SectionTitle
        no="3"
        title="Động từ"
        sub={lesson.verbsSub}
      />
      <StickyMaskBar hint="Đang ẩn thì bấm vào ô ・・・・ để xem lại từng mục.">
        <MaskButton active={hideJp} onClick={toggleHideJp} label="Ẩn từ" />
        <MaskButton active={hideVi} onClick={toggleHideVi} label="Ẩn nghĩa" />
      </StickyMaskBar>
      <ul className="space-y-2.5">
        {lesson.verbs.map((v) => {
          const jpHidden = hideJp && !revealed.has(v.id + ":jp");
          const viHidden = hideVi && !revealed.has(v.id + ":vi");
          const formsHidden = hideJp && !revealed.has(v.id + ":forms");
          const exJpHidden = hideJp && !revealed.has(v.id + ":exJp");
          const exViHidden = hideVi && !revealed.has(v.id + ":exVi");
          return (
            <li key={v.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {jpHidden ? (
                      <button
                        type="button"
                        aria-label={`Hiện động từ: ${v.jp}`}
                        onClick={() => toggleReveal(v.id + ":jp")}
                        className="text-left"
                      >
                        <span className="jp text-lg tracking-widest text-[var(--dim)]">・・・・</span>
                      </button>
                    ) : (
                      <span className="text-left">
                        <WordJp jp={v.jp} reading={v.reading} className="text-lg font-medium" />
                      </span>
                    )}
                    <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-xs font-bold text-[var(--accent)]">
                      Nhóm {v.group}
                    </span>
                    <span className="jp text-sm text-[var(--peach)]">{v.particle}</span>
                  </div>
                  {viHidden ? (
                    <button
                      type="button"
                      aria-label={`Hiện nghĩa: ${v.jp}`}
                      onClick={() => toggleReveal(v.id + ":vi")}
                      className="mt-0.5 block text-left"
                    >
                      <span className="text-sm tracking-widest text-[var(--dim)]">・・・・・・</span>
                    </button>
                  ) : (
                    <div className="mt-0.5 block text-left">
                      <span className="text-sm text-[var(--peach)]">{v.vi}</span>
                    </div>
                  )}
                </div>
                <SpeakBtn text={v.jp} label={`Nghe động từ ${v.jp}`} />
                <MarkBtns wordId={v.id} />
              </div>
              <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface2)] p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">Cấu trúc sử dụng</p>
                {formsHidden ? (
                  <button
                    type="button"
                    aria-label={`Hiện cấu trúc sử dụng của ${v.jp}`}
                    onClick={() => toggleReveal(v.id + ":forms")}
                    className="jp mt-1 block text-left text-base tracking-widest text-[var(--dim)]"
                  >
                    ・・・・
                  </button>
                ) : (
                  <p className="jp mt-1 text-base font-semibold">{v.structure}</p>
                )}
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1">
                    Thể ます:{" "}
                    {formsHidden ? (
                      <button
                        type="button"
                        aria-label={`Hiện thể ます của ${v.jp}`}
                        onClick={() => toggleReveal(v.id + ":forms")}
                        className="jp tracking-widest text-[var(--dim)]"
                      >
                        ・・・・
                      </button>
                    ) : (
                      <span className="jp font-semibold text-[var(--peach)]">{v.masu}</span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Thể て:{" "}
                    {formsHidden ? (
                      <button
                        type="button"
                        aria-label={`Hiện thể て của ${v.jp}`}
                        onClick={() => toggleReveal(v.id + ":forms")}
                        className="jp tracking-widest text-[var(--dim)]"
                      >
                        ・・・・
                      </button>
                    ) : (
                      <span className="jp font-semibold text-[var(--peach)]">{v.te}</span>
                    )}
                  </span>
                  <span>Trợ từ: <span className="jp font-semibold text-[var(--peach)]">{v.particle}</span></span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
                  <span className="font-semibold text-[var(--peach)]">Cách dùng: </span>{v.usage}
                </p>
              </div>
              <div className="mt-2 flex items-start gap-2 border-t border-[var(--border)] pt-2">
                <div className="min-w-0 flex-1 text-sm leading-relaxed">
                  <span className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Ví dụ · </span>
                  {exJpHidden ? (
                    <button
                      type="button"
                      aria-label={`Hiện câu ví dụ của ${v.jp}`}
                      onClick={() => toggleReveal(v.id + ":exJp")}
                      className="inline-block text-left align-baseline"
                    >
                      <span className="jp tracking-widest text-[var(--dim)]">・・・・・・・・</span>
                    </button>
                  ) : (
                    <Furi text={v.ex} />
                  )}
                  {exViHidden ? (
                    <button
                      type="button"
                      aria-label={`Hiện nghĩa ví dụ của ${v.jp}`}
                      onClick={() => toggleReveal(v.id + ":exVi")}
                      className="mt-0.5 block text-left"
                    >
                      <span className="tracking-widest text-[var(--dim)]">・・・・・・</span>
                    </button>
                  ) : (
                    <span className="mt-0.5 block text-[var(--dim)]">{v.exVi}</span>
                  )}
                </div>
                <SpeakBtn text={v.ex} label={`Nghe ví dụ của ${v.jp}`} size={16} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------ Flashcard ------------------------------ */

type FlashCardItem = {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  kind: "vocab" | "verb" | "kanji";
  ex: string;
  exVi: string;
  groupId?: string;
  groupTitle?: string;
  verb?: VerbItem;
  kanjiCompound?: KanjiCompoundCardData;
};

type FlashSource = "all" | "vocab" | "verb" | "kanji";

type KanjiCompoundCardData = {
  jp: string;
  reading: string;
  vi: string;
  inLesson: boolean;
  parts: KanjiItem[];
};

function buildKanjiCompoundCards(lesson: LessonContent): KanjiCompoundCardData[] {
  const byJp = new Map<string, KanjiCompoundCardData>();
  for (const k of lesson.kanji) {
    for (const c of k.compounds) {
      const existing = byJp.get(c.jp);
      if (existing) {
        existing.inLesson = existing.inLesson || c.inLesson;
        if (!existing.parts.some((p) => p.char === k.char)) {
          existing.parts.push(k);
        }
      } else {
        byJp.set(c.jp, {
          jp: c.jp,
          reading: c.reading,
          vi: c.vi,
          inLesson: c.inLesson,
          parts: [k],
        });
      }
    }
  }
  return Array.from(byJp.values());
}

function Flashcards() {
  const { marks, setMark, lesson } = useLesson();
  const kanjiCompounds = useMemo(() => buildKanjiCompoundCards(lesson), [lesson]);
  const allCards = useMemo<FlashCardItem[]>(
    () => [
      ...lesson.vocabGroups.flatMap((g) =>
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
        })),
      ),
      ...lesson.verbs.map((v) => ({
        id: v.id,
        jp: v.jp,
        reading: v.reading,
        vi: v.vi,
        kind: "verb" as const,
        ex: v.ex,
        exVi: v.exVi,
        verb: v,
      })),
      ...kanjiCompounds.map((kc) => ({
        id: `${lesson.id}:kc:${kc.jp}`,
        jp: kc.jp,
        reading: kc.reading,
        vi: kc.vi,
        kind: "kanji" as const,
        ex: "",
        exVi: "",
        kanjiCompound: kc,
      })),
    ],
    [lesson, kanjiCompounds],
  );
  const [source, setSource] = useState<FlashSource>("all");
  const [mode, setMode] = useState<"all" | "unknown">("all");
  const [direction, setDirection] = useState<"jp-vi" | "vi-jp">("jp-vi");
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(
    () => new Set(lesson.vocabGroups.map((g) => g.id)),
  );
  const [selectedVerbs, setSelectedVerbs] = useState<Set<string>>(
    () => new Set(lesson.verbs.map((v) => v.id)),
  );
  const [selectedKanji, setSelectedKanji] = useState<Set<string>>(
    () => new Set(buildKanjiCompoundCards(lesson).map((kc) => kc.jp)),
  );
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const resetPosition = useCallback(() => {
    setIndex(0);
    setFlipped(false);
  }, []);

  const togglePicker = (
    setter: (fn: (prev: Set<string>) => Set<string>) => void,
    id: string,
  ) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setShuffledIds(null);
    resetPosition();
  };

  const pool = useMemo(
    () =>
      allCards.filter((c) => {
        if (source !== "all" && c.kind !== source) return false;
        if (c.kind === "vocab") return c.groupId ? selectedGroups.has(c.groupId) : false;
        if (c.kind === "verb") return selectedVerbs.has(c.id);
        return selectedKanji.has(c.jp);
      }),
    [allCards, source, selectedGroups, selectedVerbs, selectedKanji],
  );

  const deck = useMemo(() => {
    const filtered = pool.filter((w) => mode === "all" || marks[w.id] === "unknown");
    if (!shuffledIds) return filtered;
    const byId = new Map(filtered.map((w) => [w.id, w]));
    const ordered = shuffledIds
      .map((id) => byId.get(id))
      .filter((w): w is FlashCardItem => !!w);
    const rest = filtered.filter((w) => !shuffledIds.includes(w.id));
    return [...ordered, ...rest];
  }, [pool, mode, marks, shuffledIds]);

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

  const markAndNext = (m: "known" | "unknown") => {
    setMark(current.id, marks[current.id] === m ? null : m);
    go(1);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.code === "Space") {
        const t = e.target as HTMLElement | null;
        if (t && (t.tagName === "BUTTON" || t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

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

  const vocabTotal = allCards.filter((c) => c.kind === "vocab").length;
  const verbTotal = allCards.filter((c) => c.kind === "verb").length;
  const kanjiTotal = kanjiCompounds.length;
  const unknownInPool = pool.filter((w) => marks[w.id] === "unknown").length;
  const frontIsJp = direction === "jp-vi";
  const showVocabPicker = source === "all" || source === "vocab";
  const showVerbPicker = source === "all" || source === "verb";
  const showKanjiPicker = source === "all" || source === "kanji";

  const renderVerbDetail = (card: FlashCardItem) => {
    if (!card.verb) return null;
    const v = card.verb;
    return (
      <div className="mt-3 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
          Cấu trúc sử dụng · Nhóm {v.group}
        </p>
        <p className="jp mt-1 text-base font-semibold leading-relaxed">{v.structure}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
          <span>Thể ます: <span className="jp font-semibold text-[var(--peach)]">{v.masu}</span></span>
          <span>Thể て: <span className="jp font-semibold text-[var(--peach)]">{v.te}</span></span>
          <span>Trợ từ: <span className="jp font-semibold text-[var(--peach)]">{v.particle}</span></span>
        </p>
        <p className="mt-1.5 text-xs leading-relaxed">
          <span className="font-semibold text-[var(--peach)]">Cách dùng: </span>{v.usage}
        </p>
      </div>
    );
  };

  const renderKanjiDetail = (card: FlashCardItem) => {
    const kc = card.kanjiCompound;
    if (!kc) return null;
    return (
      <div className="mt-3 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
          Chữ Kanji cấu thành
        </p>
        <ul className="mt-2 space-y-1.5 border-t border-[var(--border)] pt-2">
          {kc.parts.map((k) => (
            <li key={k.char} className="flex items-baseline gap-2 text-sm">
              <span className="jp text-lg font-bold text-[var(--text)]">{k.char}</span>
              <span className="font-semibold text-[var(--peach)]">{k.vi}</span>
              <span className="jp text-xs text-[var(--dim)]">On: {k.on} · Kun: {k.kun}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderExample = (card: FlashCardItem) => {
    if (!card.ex) return null;
    return (
      <div className="mt-2.5 w-full rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">
          Ví dụ{card.kind === "vocab" && card.groupTitle ? ` · ${card.groupTitle}` : ""}
        </p>
        <div className="mt-1 flex items-start gap-2">
          <p className="min-w-0 flex-1 text-sm leading-relaxed">
            <Furi text={card.ex} />
            <span className="mt-0.5 block text-xs text-[var(--dim)]">{card.exVi}</span>
          </p>
          <SpeakBtn text={card.ex} label={`Nghe ví dụ của ${card.jp}`} size={15} />
        </div>
      </div>
    );
  };

  const flipHint = (card: FlashCardItem) =>
    card.kind === "verb"
      ? " — mặt sau có cấu trúc + cách dùng"
      : card.kind === "kanji"
        ? " — mặt sau có nghĩa & chữ Kanji cấu thành"
        : "";

  return (
    <section aria-label="Flashcard">
      <SectionTitle
        no="4"
        title="Flashcard"
        sub="Tự chọn bộ thẻ: chọn học từ vựng, động từ, từ ghép Kanji hay tất cả, rồi tick đúng nhóm muốn ôn. Phím tắt: ← → chuyển thẻ, Space lật thẻ."
      />

      {/* Chọn loại thẻ */}
      <div className="mb-3" role="group" aria-label="Chọn loại thẻ flashcard">
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[var(--dim)]">1 · Học cái gì?</p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", `Tất cả (${vocabTotal + verbTotal + kanjiTotal})`],
              ["vocab", `Chỉ từ vựng (${vocabTotal})`],
              ["verb", `Chỉ động từ (${verbTotal})`],
              ["kanji", `Chỉ từ ghép Kanji (${kanjiTotal})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={source === id}
              onClick={() => {
                setSource(id);
                setShuffledIds(null);
                resetPosition();
              }}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold ${source === id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={mode === "unknown"}
            onClick={() => { setMode((m) => (m === "unknown" ? "all" : "unknown")); resetPosition(); }}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold ${mode === "unknown" ? "bg-[var(--bad)] text-white" : "bg-[var(--surface)]"}`}
          >
            Chỉ ôn chưa nhớ trong bộ đã chọn ({unknownInPool})
          </button>
        </div>
      </div>

      {/* Chọn nhóm từ vựng */}
      {showVocabPicker ? (
        <details className="mb-3 rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
          <summary>2 · Nhóm từ vựng — Đã chọn {selectedGroups.size}/{lesson.vocabGroups.length}</summary>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold">2 · Chọn nhóm từ vựng</p>
            <span className="text-xs text-[var(--dim)]">Đã chọn {lesson.vocabGroups.filter((g) => selectedGroups.has(g.id)).reduce((n, g) => n + g.items.length, 0)}/{vocabTotal} từ</span>
            <span className="ml-auto flex gap-1.5">
              <button type="button" onClick={() => { setSelectedGroups(new Set(lesson.vocabGroups.map((g) => g.id))); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Chọn tất cả</button>
              <button type="button" onClick={() => { setSelectedGroups(new Set()); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Bỏ hết</button>
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {lesson.vocabGroups.map((g) => {
              const on = selectedGroups.has(g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Nhóm từ vựng ${g.title}`}
                  onClick={() => togglePicker(setSelectedGroups, g.id)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${on ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)] text-[var(--dim)]"}`}
                >
                  {on ? "✓ " : ""}{g.title} ({g.items.length})
                </button>
              );
            })}
          </div>
        </details>
      ) : null}

      {/* Chọn động từ */}
      {showVerbPicker ? (
        <details className="mb-3 rounded-[var(--radius)] bg-[var(--surface)] p-3.5">
          <summary>3 · Động từ — Đã chọn {selectedVerbs.size}/{verbTotal}</summary>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold">{source === "verb" ? "2" : "3"} · Chọn động từ</p>
            <span className="text-xs text-[var(--dim)]">Đã chọn {selectedVerbs.size}/{verbTotal} động từ — mặt sau mỗi thẻ có cấu trúc + cách dùng</span>
            <span className="ml-auto flex gap-1.5">
              <button type="button" onClick={() => { setSelectedVerbs(new Set(lesson.verbs.map((v) => v.id))); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Chọn tất cả</button>
              <button type="button" onClick={() => { setSelectedVerbs(new Set()); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Bỏ hết</button>
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {lesson.verbs.map((v) => {
              const on = selectedVerbs.has(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Động từ ${v.jp} — ${v.vi}, nhóm ${v.group}`}
                  onClick={() => togglePicker(setSelectedVerbs, v.id)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${on ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)] text-[var(--dim)]"}`}
                >
                  {on ? "✓ " : ""}<span className="jp">{v.jp}</span> · {v.vi} <span className="opacity-70">(Nhóm {v.group})</span>
                </button>
              );
            })}
          </div>
        </details>
      ) : null}

      {/* Chọn từ ghép Kanji */}
      {showKanjiPicker ? (
        <details className="mb-3 rounded-[var(--radius)] bg-[var(--surface)] p-3.5" open={source === "kanji"}>
          <summary>4 · Bộ thẻ kanji — Đã chọn {selectedKanji.size} chữ</summary>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold">{source === "kanji" ? "2" : "4"} · Chọn từ ghép Kanji</p>
            <span className="text-xs text-[var(--dim)]">Đã chọn {selectedKanji.size}/{kanjiTotal} từ ghép</span>
            <span className="ml-auto flex flex-wrap gap-1.5">
              <button type="button" onClick={() => { setSelectedKanji(new Set(kanjiCompounds.map((kc) => kc.jp))); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Chọn tất cả</button>
              <button type="button" onClick={() => { setSelectedKanji(new Set()); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Bỏ hết</button>
              <button type="button" onClick={() => { setSelectedKanji(new Set(kanjiCompounds.filter((kc) => kc.inLesson).map((kc) => kc.jp))); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Chỉ từ trong bài</button>
              <button type="button" onClick={() => { setSelectedKanji(new Set(kanjiCompounds.filter((kc) => !kc.inLesson).map((kc) => kc.jp))); setShuffledIds(null); resetPosition(); }} className="rounded-full bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">Chỉ từ mở rộng</button>
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {kanjiCompounds.map((kc) => {
              const on = selectedKanji.has(kc.jp);
              return (
                <button
                  key={kc.jp}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Từ ghép ${kc.jp} — ${kc.vi}`}
                  onClick={() => togglePicker(setSelectedKanji, kc.jp)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${on ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface2)] text-[var(--dim)]"}`}
                >
                  {on ? "✓ " : ""}<span className="jp">{kc.jp}</span> · {kc.vi}
                </button>
              );
            })}
          </div>
        </details>
      ) : null}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-[var(--dim)]">Bộ thẻ hiện tại: {deck.length} thẻ</span>
        <button
          type="button"
          onClick={shuffle}
          disabled={deck.length === 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold disabled:opacity-50"
        >
          <Shuffle size={16} /> Trộn thẻ đã chọn
        </button>
        <button
          type="button"
          onClick={() => { setDirection((d) => (d === "jp-vi" ? "vi-jp" : "jp-vi")); setFlipped(false); }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold"
        >
          <RotateCcw size={16} /> {frontIsJp ? "Mặt trước: Nhật → Việt" : "Mặt trước: Việt → Nhật"}
        </button>
      </div>

      {pool.length === 0 ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Bạn chưa chọn nhóm từ, động từ hay từ ghép Kanji nào.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Tick lại ít nhất 1 nhóm từ vựng, động từ hoặc từ ghép Kanji ở phần chọn phía trên để có thẻ học.</p>
        </div>
      ) : deck.length === 0 || !current ? (
        <div className="rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
          <p className="font-semibold">Trong bộ đã chọn chưa có thẻ nào bị đánh dấu Chưa nhớ.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Hãy bấm nút ✗ ở phần Từ vựng / Động từ hoặc ngay dưới thẻ để gom thẻ chưa thuộc vào đây ôn riêng, hoặc tắt chế độ “Chỉ ôn chưa nhớ”.
          </p>
        </div>
      ) : (
        <>
          <div className="flip-scene mx-auto h-[30rem] max-w-md sm:h-[28rem]">
            <div
              className={`flip-inner ${flipped ? "flipped" : ""}`}
              role="button"
              aria-label={flipped ? "Lật về mặt trước" : "Lật thẻ xem nghĩa và cách dùng"}
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === "Enter") setFlipped((f) => !f);
              }}
            >
              <div className="flip-face overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6">
                {frontIsJp ? (
                  <>
                    <WordJp jp={current.jp} reading={current.reading} className="text-4xl font-bold" />
                    <span className="mt-4 inline-flex items-center gap-2">
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-center text-3xl font-bold">{current.vi}</span>
                  </>
                )}
              </div>
              <div className="flip-face flip-back overflow-y-auto rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface2)] p-5" style={{ justifyContent: "flex-start", alignItems: "stretch" }}>
                {frontIsJp ? (
                  <p className="w-full text-center">
                    <span className="text-2xl font-bold">{current.vi}</span>
                    <span className="jp mt-1 block text-base text-[var(--peach)]">{current.jp}（{current.reading}）</span>
                  </p>
                ) : (
                  <div className="w-full text-center">
                    <WordJp jp={current.jp} reading={current.reading} className="text-3xl font-bold" />
                    <span className="mt-2 block"><SpeakBtn text={current.jp} label={`Nghe từ ${current.jp}`} /></span>
                  </div>
                )}
                {current.kind === "verb" ? renderVerbDetail(current) : null}
                {current.kind === "kanji" ? renderKanjiDetail(current) : null}
                {renderExample(current)}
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
              <span className="inline-flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => markAndNext("known")}
                  className="inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-sm font-semibold min-h-10 bg-[var(--surface2)] text-[var(--good)] hover:bg-[var(--border)]"
                >
                  <Check size={17} /> Đã nhớ
                </button>
                <button
                  type="button"
                  onClick={() => markAndNext("unknown")}
                  className="inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-sm font-semibold min-h-10 bg-[var(--surface2)] text-[var(--bad)] hover:bg-[var(--border)]"
                >
                  <X size={17} /> Chưa nhớ
                </button>
              </span>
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
          <p className="mt-3 text-center text-xs text-[var(--dim)]">
            Trạng thái hiện tại:{" "}
            {marks[current.id] === "known"
              ? "Đã nhớ"
              : marks[current.id] === "unknown"
                ? "Chưa nhớ"
                : "Chưa đánh dấu"}
            {" · "}
            <button
              type="button"
              className="underline"
              onClick={() => setMark(current.id, null)}
            >
              Bỏ đánh dấu
            </button>
          </p>
        </>
      )}
    </section>
  );
}

/* ------------------------------ Kanji ------------------------------ */

function KanjiSection() {
  const { lesson } = useLesson();
  const [replay, setReplay] = useState(0);
  const { hideJp, hideVi, revealed, toggleReveal, toggleHideJp, toggleHideVi } = useMaskState();

  const totals = useMemo(() => {
    let all = 0;
    let inLesson = 0;
    for (const k of lesson.kanji) {
      all += k.compounds.length;
      inLesson += k.compounds.filter((c) => c.inLesson).length;
    }
    return { all, inLesson, pct: Math.round((inLesson / all) * 100) };
  }, [lesson]);

  return (
    <section aria-label="Kanji">
      <SectionTitle
        no="5"
        title="Kanji"
        sub={`Chỉ học kanji xuất hiện trong từ vựng của bài này. ${totals.inLesson}/${totals.all} từ ghép (${totals.pct}%) là từ bạn đã học ở phần Từ vựng và Động từ của chính bài.`}
      />
      <StickyMaskBar hint="Đang ẩn thì bấm vào ô ・・・・ để xem lại từng từ ghép hoặc nghĩa.">
        <MaskButton active={hideJp} onClick={toggleHideJp} label="Ẩn từ ghép" />
        <MaskButton active={hideVi} onClick={toggleHideVi} label="Ẩn nghĩa từ ghép" />
      </StickyMaskBar>
      <div className="grid gap-3 sm:grid-cols-2">
        {lesson.kanji.map((k) => (
          <article key={k.char} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <div className="flex items-start gap-4">
              <span
                key={`${k.char}-${replay}`}
                className="kanji-write"
                onClick={() => setReplay((r) => r + 1)}
                title="Bấm để xem lại hiệu ứng viết chữ"
              >
                {k.char}
              </span>
              <div className="min-w-0">
                <p className="jp text-sm text-[var(--peach)]">
                  {k.on} ・ {k.kun}
                </p>
                <p className="text-sm text-[var(--dim)]">{k.vi}</p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3">
              {k.compounds.map((c) => {
                const jpKey = `${k.char}:${c.jp}:jp`;
                const viKey = `${k.char}:${c.jp}:vi`;
                const jpHidden = hideJp && !revealed.has(jpKey);
                const viHidden = hideVi && !revealed.has(viKey);
                return (
                  <li key={c.jp} className="flex items-center gap-2">
                    <span className="inline-flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                      {jpHidden ? (
                        <button
                          type="button"
                          aria-label={`Hiện từ ghép: ${c.jp}`}
                          onClick={() => toggleReveal(jpKey)}
                          className="text-left"
                        >
                          <span className="jp text-base tracking-widest text-[var(--dim)]">・・・・</span>
                        </button>
                      ) : (
                        <WordJp jp={c.jp} reading={c.reading} className="text-base" />
                      )}
                      {viHidden ? (
                        <button
                          type="button"
                          aria-label={`Hiện nghĩa: ${c.jp}`}
                          onClick={() => toggleReveal(viKey)}
                          className="text-left"
                        >
                          <span className="text-sm tracking-widest text-[var(--dim)]">・・・・</span>
                        </button>
                      ) : (
                        <span className="text-sm text-[var(--dim)]">{c.vi}</span>
                      )}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${c.inLesson ? "bg-[var(--good)] text-white" : "bg-[var(--surface2)] text-[var(--dim)]"}`}
                    >
                      {c.inLesson ? "Từ của bài" : "Mở rộng"}
                    </span>
                    <SpeakBtn text={c.jp} label={`Nghe từ ${c.jp}`} size={15} />
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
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

function GrammarSection() {
  const { lesson } = useLesson();
  return (
    <section aria-label="Ngữ pháp">
      <SectionTitle
        no="7"
        title="Ngữ pháp"
        sub={lesson.grammarSub}
      />
      <div className="space-y-4">
        {lesson.grammar.map((g, i) => (
          <article key={g.id} className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <h3 className="flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-bold text-[var(--accent)]">{i + 1}. <Furi text={g.title} /></span>
              <span className="jp rounded-full bg-[var(--surface2)] px-2.5 py-1 text-sm">{g.formula}</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{g.useVi}</p>
            <ul className="mt-3 space-y-2">
              {g.examples.map((ex, j) => (
                <li key={j} className="flex items-start gap-2">
                  <p className="min-w-0 flex-1 text-base leading-relaxed">
                    <Furi text={ex.jp} />
                    <span className="block text-sm text-[var(--dim)]">{ex.vi}</span>
                  </p>
                  <SpeakBtn text={ex.jp} label={`Nghe ví dụ ${j + 1} của mẫu ${g.title}`} size={16} />
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface2)] p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">
                Xuất hiện trong hội thoại
              </p>
              <p className="mt-1 text-base leading-relaxed">
                <Furi text={g.dialogueJp} />
                <span className="block text-sm text-[var(--dim)]">{g.dialogueVi}</span>
              </p>
            </div>
            {g.note ? <p className="mt-2 text-sm text-[var(--peach)]">Lưu ý: {g.note}</p> : null}
          </article>
        ))}
      </div>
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
    if (current >= 0) {
      lineRefs.current[current]?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [current]);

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

      {/* Điều khiển */}
      <div className="dialogue-toolbar-sticky mb-4 flex flex-wrap items-center gap-2">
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
          className={`rounded-full px-3.5 py-2 text-sm font-semibold ${showVi ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
        >
          Dịch Việt
        </button>
        <button
          type="button"
          aria-pressed={hideText}
          onClick={() => setHideText((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ${hideText ? "bg-[var(--peach)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
        >
          {hideText ? <Eye size={16} /> : <EyeOff size={16} />} Ẩn chữ
        </button>
        <label className="inline-flex items-center gap-1.5 text-sm">
          <span className="text-[var(--dim)]">Tốc độ {speed}x</span>
          <input
            type="range"
            min={0.5}
            max={1.5}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="speed-slider"
            aria-label="Tốc độ phát hội thoại"
          />
        </label>
        <label className="inline-flex items-center gap-1.5 text-sm">
          <span className="text-[var(--dim)]">Vai</span>
          <select
            aria-label="Chế độ nhập vai"
            value={roleMode}
            onChange={(e) => setRoleMode(e.target.value as RoleMode)}
            className="rounded-full bg-[var(--surface)] px-2.5 py-2 font-semibold"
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
            className="rounded-full bg-[var(--surface)] px-2.5 py-2 font-semibold"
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
              className="max-w-44 rounded-full bg-[var(--surface)] px-2.5 py-2 font-semibold"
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
        <p className="-mt-2 mb-3 text-sm text-[var(--peach)]">
          Đang ở chế độ nhập vai: tới lượt {nameOf(mutedRole)} thì máy sẽ im lặng — bạn tự nói câu đó, máy chờ rồi mới đọc tiếp.
        </p>
      ) : null}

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
                  className={`inline-block rounded-2xl px-3.5 py-2.5 text-left transition ${isStudent ? "rounded-br-sm" : "rounded-bl-sm"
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
        sub="Lượt 1: nghe không nhìn chữ, chọn ý chính. Lượt 2: hiện chữ để đối chiếu. Lượt 3: nghe lại và nói theo. Câu nghe chỉ dùng từ của bài này."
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
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${pick !== undefined && isAnswer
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
        sub="Nghe 1 câu, máy dừng lại để bạn nhắc theo thật to, rồi mới sang câu tiếp theo. Chọn 1 hội thoại để luyện."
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

function ReadingSection() {
  const { lesson } = useLesson();
  const reading = lesson.reading;
  const [chosen, setChosen] = useState<Record<number, number>>({});
  return (
    <section aria-label="Đọc hiểu">
      <SectionTitle no="" title={`Đọc hiểu · ${reading.title}`} sub="Bài đọc chỉ dùng từ vựng, động từ và ngữ pháp của bài này (cộng vài từ của các bài trước để ôn lại)." />
      <article className="rounded-[var(--radius)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            onClick={() => void speakQueue(reading.paragraphs, 0.95, () => { })}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2 text-sm font-semibold"
          >
            <Volume2 size={16} /> Nghe cả bài đọc
          </button>
        </div>
        {reading.paragraphs.map((p, i) => (
          <p key={i} className="mb-3 text-lg leading-loose last:mb-0">
            <Furi text={p} />
          </p>
        ))}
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
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${pick !== undefined && isAnswer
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
    </section>
  );
}

/* ------------------------------ Bài tập thêm ------------------------------ */

function QuizSection({ bestScore, bestTotal, onSaveScore }: { bestScore: number | null; bestTotal: number | null; onSaveScore: (score: number, total: number) => void }) {
  const { lesson } = useLesson();
  const quiz = lesson.quiz;
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [saved, setSaved] = useState(false);

  const answeredCount = answers.filter((a) => a !== null).length;
  const score = answers.reduce<number>(
    (acc, a, i) => acc + (a !== null && a === quiz[i]!.answer ? 1 : 0),
    0,
  );
  const allAnswered = answeredCount === quiz.length;

  useEffect(() => {
    if (allAnswered && !saved) {
      setSaved(true);
      onSaveScore(score, quiz.length);
    }
  }, [allAnswered, saved, onSaveScore, score, quiz.length]);

  const reset = () => {
    setAnswers(quiz.map(() => null));
    setSaved(false);
  };

  return (
    <section aria-label="Bài tập thêm">
      <SectionTitle
        no=""
        title="Bài tập thêm · 10 câu"
        sub="4 dạng câu hỏi: chọn nghĩa, chọn kanji theo cách đọc, điền vào câu, phân biệt chữ gần giống. Chọn xong là hiện giải thích ngay. Điểm cao nhất được lưu lại."
      />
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
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{q.type}</p>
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
                      className={`rounded-[var(--radius)] px-3 py-2.5 text-left text-sm font-semibold transition ${pick !== null && isAnswer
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

/* --------------------- Lộ trình đầy đủ & cam kết N4+ --------------------- */

function RoadmapSection() {
  return (
    <section aria-label="Lộ trình đầy đủ N5 đến N4+">
      <SectionTitle
        no=""
        title="Lộ trình đầy đủ · 16 bài · N5 → N4+"
        sub="Số bài dãn ra từ 11 bài cũ thành 16 bài vì tách các bài bị dồn (Bệnh viện / Hành chính, cụm bài 12–15 cũ) và thêm Bài 16 cầu nối N4+. Mỗi bài nhẹ hơn (chỉ còn phần lõi đúng chủ đề), tổng lượng kiến thức không giảm — xem bảng đối chiếu ngay dưới đây."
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
          Cam kết N4+ được đảm bảo bằng cách nào — không phải hứa bằng lời
        </h3>
        <p className="mt-2 text-sm leading-relaxed">
          Các con số ở trang này là <strong>mục tiêu bắt buộc</strong> của lộ trình đầy đủ: khi làm đủ
          16 bài đúng theo bảng này, phần <strong>nội dung</strong> sẽ bao phủ đủ chuẩn N4 và có thêm phần
          cầu nối lên N4+ — và điều đó kiểm chứng được bằng checklist đo được ở bảng dưới, không phải bằng cảm tính.
          Cả 16 bài đã làm xong đầy đủ trong trang này theo đúng các mục tiêu đó — về
          Trang chủ để chọn bài và học ngay. Nói thẳng phần còn lại: bạn có <em>đạt</em> N4+ hay không còn phụ thuộc
          vào việc học đều và ôn lại theo vòng lặp (đánh dấu Chưa nhớ → ôn riêng bằng flashcard), phần đó
          không ai học thay bạn được.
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
        Thứ tự giữ đúng bản đã đề xuất. Cả 16 bài đều đã làm xong đầy đủ theo đúng format của
        Bài 1 (bài mẫu) — về Trang chủ để chọn bài và học ngay.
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
          <h3 className="font-bold">Đã chốt · Format mẫu (điểm 2 — đúng)</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Mọi bài còn lại áp dụng y hệt format của Bài 1 này:</p>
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
          <h3 className="font-bold">Đã chốt · Giữ cấu trúc repo (điểm 3 — đúng)</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Làm trên repo nihon-go hiện tại, không viết lại từ đầu:</p>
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
        sub="Điểm 4 đã chốt: làm xong rồi mới hướng dẫn — và đây là bản hướng dẫn. Bạn là người tự đẩy code lên GitHub của mình (qua Pull Request), không ai push thẳng vào repo của bạn. Bạn chỉ cần máy Windows đã có sẵn Node.js, Git và VS Code."
      />
      <div className="mb-4 flex items-start gap-2.5 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-sm leading-relaxed">
        <GitBranch size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
        <p>
          Repo áp dụng: <strong>github.com/minhmq2244/nihon-go</strong>. Nguyên tắc an toàn xuyên suốt cả
          7 bước: làm trên <strong>nhánh riêng</strong> trước, build thử thành công trên máy bạn rồi mới
          merge vào <strong>main</strong> — nên bản web đang chạy không bao giờ bị vỡ giữa chừng.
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
          Kẹt ở bước nào thì chụp màn hình đúng dòng lỗi / màn hình đó gửi lại — sẽ được hướng dẫn xử lý
          đúng bước đó, bạn không cần tự đoán.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------ Trang chủ ------------------------------ */

function HomeSection({
  marks,
  bestScore,
  bestTotal,
  onOpenLesson,
  onOpenRoadmap,
  onOpenGuide,
  onOpenNotebook,
}: {
  marks: Record<string, Mark>;
  bestScore: number | null;
  bestTotal: number | null;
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
      <h2 className="text-2xl font-extrabold">Lộ trình học của bạn · N5 → N4+</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--dim)]">
        16 bài theo đúng thứ tự từ dễ đến khó: học hết bài này mới sang bài sau, mỗi bài đều ôn lại
        từ của các bài trước. Bấm vào một bài trong lộ trình bên dưới để vào học bài đó.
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
          <p className="mt-1 text-sm text-[var(--dim)]">Một bài tính là thuộc hết khi mọi từ &amp; động từ của bài đều được đánh dấu Đã nhớ.</p>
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
          <p className="mt-1 text-sm text-[var(--dim)]">Điểm quiz cao nhất trong các lần làm Bài tập thêm của mọi bài.</p>
        </div>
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
          className="arrow-flip inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)]"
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
                className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${done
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
                <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold">
                  <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{total} từ &amp; động từ</span>
                  <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{l.kanji.length} kanji</span>
                  <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{l.grammar.length} mẫu ngữ pháp</span>
                  <span className="rounded-full bg-[var(--surface2)] px-2 py-1">{l.dialogues.length} hội thoại</span>
                </p>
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
      <button
        type="button"
        onClick={onOpenNotebook}
        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"
      >
        <SquarePen size={16} className="text-[var(--accent)]" /> Sổ từ của tôi
      </button>
    </section>
  );
}

/* ------------------------------ App chính ------------------------------ */

type MainTab = "hoc" | "nghe" | "noi" | "hoithoai" | "doc" | "baitap" | "lotrinh" | "huongdan" | "sotu";
type HocSection = "muctieu" | "tuvung" | "flashcard" | "dongtu" | "kanji" | "sodem" | "nguphap" | "loi";

const HOC_SECTIONS: { id: HocSection; no: string; label: string }[] = [
  { id: "muctieu", no: "1", label: "Mục tiêu" },
  { id: "tuvung", no: "2", label: "Từ vựng" },
  { id: "dongtu", no: "3", label: "Động từ" },
  { id: "flashcard", no: "4", label: "Flashcard" },
  { id: "kanji", no: "5", label: "Kanji" },
  { id: "sodem", no: "6", label: "Số đếm & bảng số" },
  { id: "nguphap", no: "7", label: "Ngữ pháp" },
  { id: "loi", no: "8", label: "Lỗi thường gặp" },
];

export function App() {
  // Ban standalone cho repo GitHub: tien do hoc luu bang localStorage
  // cua trinh duyet (thay cho server cua ban demo Muse). Khoa luu:
  // nihongo16-marks / nihongo16-furigana / nihongo16-best-quiz.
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

  const setMark = useCallback((id: string, status: Mark | null) => {
    setMarks((prev) => {
      const next = { ...prev };
      if (status === null) delete next[id]; else next[id] = status;
      try { localStorage.setItem("nihongo16-marks", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setFurigana = useCallback((on: boolean) => {
    setFuriganaState(on);
    try { localStorage.setItem("nihongo16-furigana", on ? "on" : "off"); } catch { /* ignore */ }
  }, []);

  const saveBestScore = useCallback((score: number, total: number) => {
    setBest((prev) => {
      if (prev && prev.score >= score) return prev;
      const next = { score, total };
      try { localStorage.setItem("nihongo16-best-quiz", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const [lessonId, setLessonId] = useState<string>(LESSONS[0]!.id);
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0]!;
  const lessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);

  const ctxValue = useMemo<LessonState>(
    () => ({ marks, setMark, furigana, lesson }),
    [marks, setMark, furigana, lesson],
  );

  const [tab, setTab] = useState<MainTab>("hoc");
  const [hocSection, setHocSection] = useState<HocSection>("muctieu");

  // Trang chủ (lộ trình) là màn hình mở đầu; bấm vào 1 bài mới vào trang bài học.
  const [view, setView] = useState<"home" | "lesson">("home");

  const openLesson = useCallback((id: string) => {
    setLessonId(id);
    setTab("hoc");
    setHocSection("muctieu");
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

  const navRef = useRef<HTMLElement | null>(null);
  const [navH, setNavH] = useState(53);

  useEffect(() => {
    if (view !== "lesson") return;
    const el = navRef.current;
    if (!el) return;
    const measure = () => setNavH(Math.ceil(el.getBoundingClientRect().height));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [view, tab]);

  const mainTabs: { id: MainTab; label: string; icon: ReactNode }[] = [
    { id: "hoc", label: "Học", icon: <BookOpen size={17} /> },
    { id: "nghe", label: "Luyện nghe", icon: <Headphones size={17} /> },
    { id: "noi", label: "Luyện nói", icon: <Mic size={17} /> },
    { id: "hoithoai", label: "Hội thoại", icon: <MessagesSquare size={17} /> },
    { id: "doc", label: "Đọc hiểu", icon: <ClipboardList size={17} /> },
    { id: "baitap", label: "Bài tập thêm", icon: <SquarePen size={17} /> },
    { id: "lotrinh", label: "Lộ trình N4+", icon: <MapIcon size={17} /> },
    { id: "huongdan", label: "Hướng dẫn lên repo", icon: <GitBranch size={17} /> },
    { id: "sotu", label: "Sổ từ", icon: <SquarePen size={17} /> },
  ];

  return (
    <LessonCtx.Provider value={ctxValue}>
      <div
        className="min-h-screen bg-[var(--bg)] text-[var(--text)]"
        style={{ "--lesson-nav-h": `${navH}px` } as CSSProperties}
      >
        <header className="mx-auto max-w-5xl px-4 pt-5">
          {view === "home" ? (
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <BrandMark />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={isDark}
                  aria-label={isDark ? "Tắt dark mode, chuyển sang sáng" : "Bật dark mode"}
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-semibold ${isDark ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {isDark ? "Sáng" : "Tối"}
                </button>
                <button
                  type="button"
                  aria-pressed={furigana}
                  onClick={() => setFurigana(!furigana)}
                  className={`rounded-full px-3.5 py-2 font-semibold ${furigana ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  Furigana: {furigana ? "Bật" : "Tắt"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <BrandMark onClick={() => setView("home")} />
                <button
                  type="button"
                  onClick={() => setView("home")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-bold"
                >
                  <Home size={16} className="text-[var(--accent)]" /> Trang chủ · Lộ trình
                </button>
              </div>
              <p className="text-sm font-semibold tracking-wide text-[var(--peach)]">
                <Furi text={lesson.jpKicker} />
              </p>
              <h1 className="mt-0.5 text-2xl font-extrabold">Bài {lesson.no} · {lesson.titleVi}</h1>
              <p className="mt-1 text-sm text-[var(--dim)]">
                {lesson.headerBlurb}
              </p>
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
                <span className="text-xs font-semibold text-[var(--dim)]">
                  Bài {lesson.no}/{LESSONS.length} — toàn bộ lộ trình nằm ở Trang chủ
                </span>
              </div>
            </>
          )}
          {view === "lesson" ? (
            <>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                  Đã nhớ <span className="text-[var(--good)]">{knownCount}</span>/{lesson.allWords.length} từ
                </span>
                <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                  Chưa nhớ <span className="text-[var(--bad)]">{unknownCount}</span> từ
                </span>
                {best !== null ? (
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 font-semibold">
                    Quiz cao nhất <span className="text-[var(--accent)]">{best.score}/{best.total}</span>
                  </span>
                ) : null}
                <button
                  type="button"
                  aria-pressed={isDark}
                  aria-label={isDark ? "Tắt dark mode, chuyển sang sáng" : "Bật dark mode"}
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-semibold ${isDark ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {isDark ? "Sáng" : "Tối"}
                </button>
                <button
                  type="button"
                  aria-pressed={furigana}
                  onClick={() => setFurigana(!furigana)}
                  className={`rounded-full px-3.5 py-2 font-semibold ${furigana ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)]"}`}
                >
                  Furigana: {furigana ? "Bật" : "Tắt"}
                </button>
              </div>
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
          <nav ref={navRef} aria-label="Các phần của bài học" className="sticky top-0 z-20 mt-4 border-y border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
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
          {view === "home" ? (
            <HomeSection
              marks={marks}
              bestScore={best?.score ?? null}
              bestTotal={best?.total ?? null}
              onOpenLesson={openLesson}
              onOpenRoadmap={() => {
                setView("lesson");
                setTab("lotrinh");
              }}
              onOpenGuide={() => {
                setView("lesson");
                setTab("huongdan");
              }}
              onOpenNotebook={() => {
                setView("lesson");
                setTab("sotu");
              }}
            />
          ) : null}

          {view === "lesson" && tab === "hoc" ? (
            <div className="md:flex md:gap-6">
              <nav aria-label="Mục lục bài học" className="mb-4 shrink-0 md:mb-0 md:w-52">
                <div className="flex flex-wrap gap-1.5 pb-1 md:sticky md:top-[calc(var(--lesson-nav-h,53px)+0.75rem)] md:flex-col md:flex-nowrap">
                  {HOC_SECTIONS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={hocSection === s.id}
                      onClick={() => setHocSection(s.id)}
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
                {hocSection === "dongtu" ? <VerbsSection key={lesson.id} /> : null}
                {hocSection === "flashcard" ? <Flashcards key={lesson.id} /> : null}
                {hocSection === "kanji" ? <KanjiSection key={lesson.id} /> : null}
                {hocSection === "sodem" ? <NumbersSection key={lesson.id} /> : null}
                {hocSection === "nguphap" ? <GrammarSection key={lesson.id} /> : null}
                {hocSection === "loi" ? <MistakesSection key={lesson.id} /> : null}
              </div>
            </div>
          ) : null}
          {view === "lesson" && tab === "nghe" ? <ListeningSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "noi" ? <SpeakingSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "hoithoai" ? <DialogueSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "doc" ? <ReadingSection key={lesson.id} /> : null}
          {view === "lesson" && tab === "baitap" ? (
            <QuizSection
              key={lesson.id}
              bestScore={best?.score ?? null}
              bestTotal={best?.total ?? null}
              onSaveScore={saveBestScore}
            />
          ) : null}
          {view === "lesson" && tab === "lotrinh" ? <RoadmapSection /> : null}
          {view === "lesson" && tab === "huongdan" ? <RepoGuideSection /> : null}
          {view === "lesson" && tab === "sotu" ? (
            <PersonalNotebook
              lessons={LESSONS}
              onJumpToLesson={(no) => {
                const target = LESSONS.find((l) => l.no === no);
                if (target) openLesson(target.id);
              }}
            />
          ) : null}
        </main>
      </div>
    </LessonCtx.Provider>
  );
}

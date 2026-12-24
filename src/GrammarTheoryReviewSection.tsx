import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Check, ChevronDown, ChevronUp, RotateCcw, Search, Shuffle, Volume2, X } from "lucide-react";
import type { LessonContent } from "./lessons";
import { parseFuri, plainText } from "./furi";
import {
  buildLessonTheoryQuestions,
  hasRecordedExampleAudio,
  playRecordedExampleAudio,
  type TheoryQuestion,
} from "./grammar-theory-review";

type TheoryMark = "known" | "unknown";
type StoredTheoryMarks = Record<string, Record<string, TheoryMark>>;

const STORAGE_KEY = "nihongo16-grammar-review-marks";

function loadLessonTheoryMarks(lessonId: string): Record<string, TheoryMark> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredTheoryMarks;
    const entry = parsed[lessonId];
    return entry && typeof entry === "object" ? entry : {};
  } catch {
    return {};
  }
}

function saveLessonTheoryMarks(lessonId: string, lessonMarks: Record<string, TheoryMark>) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: StoredTheoryMarks = raw ? (JSON.parse(raw) as StoredTheoryMarks) : {};
    parsed[lessonId] = lessonMarks;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    /* ignore */
  }
}

function TheoryFuri({ text, furigana, className }: { text: string; furigana: boolean; className?: string }) {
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

function TheoryPriorityBadge({ priority }: { priority: 1 | 2 | 3 }) {
  if (priority === 1) {
    return (
      <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
        Ưu tiên 1
      </span>
    );
  }
  if (priority === 2) {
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

function sortInitialQuestions(questions: TheoryQuestion[], savedMarks: Record<string, TheoryMark>): TheoryQuestion[] {
  // Đưa các câu đang đánh dấu "Chưa nhớ" từ lần học trước lên đầu danh sách
  const unknownFirst: TheoryQuestion[] = [];
  const rest: TheoryQuestion[] = [];
  for (const q of questions) {
    if (savedMarks[q.id] === "unknown") unknownFirst.push(q);
    else rest.push(q);
  }
  return [...unknownFirst, ...rest];
}

function blurTheoryButton(e: ReactMouseEvent<HTMLElement>) {
  const t = e.target as HTMLElement | null;
  const btn = t && typeof t.closest === "function" ? t.closest("button") : null;
  if (btn instanceof HTMLElement && btn.dataset.keepFocus !== "1") btn.blur();
}

export function GrammarTheoryReviewSection({
  lesson,
  furigana,
}: {
  lesson: LessonContent;
  furigana: boolean;
}) {
  const { questions: baseQuestions, patternCount } = useMemo(
    () => buildLessonTheoryQuestions(lesson),
    [lesson],
  );

  const [marks, setMarks] = useState<Record<string, TheoryMark>>(() => loadLessonTheoryMarks(lesson.id));
  const [orderedQuestions, setOrderedQuestions] = useState<TheoryQuestion[]>(() =>
    sortInitialQuestions(baseQuestions, loadLessonTheoryMarks(lesson.id)),
  );
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [search, setSearch] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  // Đồng bộ khi đổi bài học
  useEffect(() => {
    const freshMarks = loadLessonTheoryMarks(lesson.id);
    setMarks(freshMarks);
    setOrderedQuestions(sortInitialQuestions(baseQuestions, freshMarks));
    setOpenIds(new Set());
    setSearch("");
    setActiveIdx(0);
  }, [lesson.id, baseQuestions]);

  const visibleQuestions = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/[\s　]/g, "");
    if (!q) return orderedQuestions;
    return orderedQuestions.filter((item) => {
      const cleanTitle = plainText(item.grammarTitle).toLowerCase().replace(/[\s　]/g, "");
      const rawTitle = item.grammarTitle.toLowerCase().replace(/[\s　]/g, "");
      return cleanTitle.includes(q) || rawTitle.includes(q);
    });
  }, [orderedQuestions, search]);

  useEffect(() => {
    if (activeIdx >= visibleQuestions.length) {
      setActiveIdx(Math.max(0, visibleQuestions.length - 1));
    }
  }, [visibleQuestions.length, activeIdx]);

  const totalCount = orderedQuestions.length;
  const knownCount = useMemo(
    () => orderedQuestions.filter((q) => marks[q.id] === "known").length,
    [orderedQuestions, marks],
  );
  const unknownCount = useMemo(
    () => orderedQuestions.filter((q) => marks[q.id] === "unknown").length,
    [orderedQuestions, marks],
  );

  const allVisibleOpen =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => openIds.has(q.id));

  const toggleCard = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAllVisible = useCallback(() => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allVisibleOpen) {
        for (const q of visibleQuestions) next.delete(q.id);
      } else {
        for (const q of visibleQuestions) next.add(q.id);
      }
      return next;
    });
  }, [allVisibleOpen, visibleQuestions]);

  const shuffleQuestions = useCallback(() => {
    setOrderedQuestions((prev) => {
      if (prev.length < 2) return prev;
      const arr = [...prev];
      for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j]!, arr[i]!];
      }
      // Đảm bảo chắc chắn thứ tự thay đổi sau mỗi lần bấm
      const sameOrder = arr.every((item, idx) => item.id === prev[idx]?.id);
      if (sameOrder) {
        [arr[0], arr[1]] = [arr[1]!, arr[0]!];
      }
      return arr;
    });
    setOpenIds(new Set());
    setActiveIdx(0);
  }, []);

  const setQuestionMark = useCallback(
    (qId: string, status: TheoryMark) => {
      setMarks((prev) => {
        const next = { ...prev };
        if (next[qId] === status) delete next[qId];
        else next[qId] = status;
        saveLessonTheoryMarks(lesson.id, next);
        return next;
      });
    },
    [lesson.id],
  );

  // Phím tắt: Space hiện/ẩn đáp án thẻ đang chọn, mũi tên lên/xuống chuyển thẻ, S tráo câu hỏi
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
        return;
      }
      if (e.code === "ArrowDown") {
        if (visibleQuestions.length === 0) return;
        e.preventDefault();
        if (t instanceof HTMLElement && t.tagName === "BUTTON") t.blur();
        setActiveIdx((cur) => {
          const next = Math.min(visibleQuestions.length - 1, cur + 1);
          cardRefs.current[next]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
          return next;
        });
      } else if (e.code === "ArrowUp") {
        if (visibleQuestions.length === 0) return;
        e.preventDefault();
        if (t instanceof HTMLElement && t.tagName === "BUTTON") t.blur();
        setActiveIdx((cur) => {
          const next = Math.max(0, cur - 1);
          cardRefs.current[next]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
          return next;
        });
      } else if (e.code === "Space") {
        if (t && t.tagName === "BUTTON") return;
        const cur = visibleQuestions[activeIdx];
        if (!cur) return;
        e.preventDefault();
        toggleCard(cur.id);
      } else if (e.code === "KeyS" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (t instanceof HTMLElement && t.tagName === "BUTTON") t.blur();
        shuffleQuestions();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visibleQuestions, activeIdx, toggleCard, shuffleQuestions]);

  const progressPct = totalCount > 0 ? Math.round((knownCount / totalCount) * 100) : 0;

  return (
    <section aria-label="Ôn ngữ pháp" onClickCapture={blurTheoryButton}>
      <div className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--on-accent)]">
              6
            </span>
            <span>Ôn ngữ pháp ({patternCount} mẫu · {totalCount} câu)</span>
          </h2>
        </div>
      </div>

      {/* Tiến độ ngắn đầu trang */}
      <div className="mb-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>
            Đã nhớ <span className="text-[var(--good)]">{knownCount}/{totalCount}</span> câu
          </span>
          {unknownCount > 0 ? (
            <span className="text-xs font-bold text-[var(--peach)]">
              Chưa nhớ: {unknownCount} câu
            </span>
          ) : null}
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--surface2)]"
          role="progressbar"
          aria-valuenow={knownCount}
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-label={`Tiến độ ôn ngữ pháp: đã nhớ ${knownCount} trên ${totalCount} câu`}
        >
          <div
            className="h-full rounded-full bg-[var(--good)] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Ô tìm kiếm & nút điều khiển */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIdx(0);
            }}
            aria-label="Tìm theo tên mẫu ngữ pháp"
            placeholder="Tìm theo tên mẫu ngữ pháp..."
            className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-9 text-sm outline-none focus:border-[var(--accent)]"
          />
          {search ? (
            <button
              type="button"
              aria-label="Xóa tìm kiếm"
              onClick={() => {
                setSearch("");
                setActiveIdx(0);
              }}
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--surface2)]"
            >
              <X size={14} />
            </button>
          ) : null}
        </div>

        <button
          type="button"
          onClick={shuffleQuestions}
          disabled={orderedQuestions.length < 2}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold hover:bg-[var(--surface2)] disabled:opacity-50"
        >
          <Shuffle size={15} aria-hidden="true" />
          Tráo câu hỏi
        </button>

        <button
          type="button"
          onClick={toggleAllVisible}
          disabled={visibleQuestions.length === 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)] disabled:opacity-50"
        >
          {allVisibleOpen ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án"}
        </button>
      </div>

      {/* Danh sách thẻ câu hỏi */}
      {visibleQuestions.length === 0 ? (
        <p role="status" className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--dim)]">
          Không tìm thấy mẫu ngữ pháp phù hợp.
        </p>
      ) : (
        <div className="space-y-3">
          {visibleQuestions.map((q, idx) => {
            const isOpen = openIds.has(q.id);
            const mark = marks[q.id];
            const isActive = idx === activeIdx;

            const borderCls =
              mark === "unknown"
                ? "border-2 border-[var(--peach)]"
                : "border border-[var(--border)]";
            const fadeCls = mark === "known" ? "opacity-60" : "";
            const activeCls = isActive ? "ring-2 ring-[var(--accent)]/40" : "";

            return (
              <article
                key={q.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
                  setActiveIdx(idx);
                  toggleCard(q.id);
                }}
                className={`cursor-pointer overflow-hidden rounded-[var(--radius)] bg-[var(--surface)] transition ${borderCls} ${fadeCls} ${activeCls}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2.5 p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[var(--surface2)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent)]">
                        Câu {idx + 1}
                      </span>
                      <TheoryPriorityBadge priority={q.priority} />
                      <span className="jp text-xs font-semibold text-[var(--dim)]">
                        <TheoryFuri text={q.grammarTitle} furigana={furigana} />
                      </span>
                      {mark === "unknown" ? (
                        <span className="rounded-full bg-[var(--peach)]/15 px-2 py-0.5 text-[11px] font-bold text-[var(--peach)]">
                          Chưa nhớ
                        </span>
                      ) : mark === "known" ? (
                        <span className="rounded-full bg-[var(--good)]/15 px-2 py-0.5 text-[11px] font-bold text-[var(--good)]">
                          Đã nhớ
                        </span>
                      ) : null}
                    </div>
                    <h3 className="jp mt-2 text-base font-bold leading-snug sm:text-lg">
                      <TheoryFuri text={q.question} furigana={furigana} />
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setActiveIdx(idx);
                        toggleCard(q.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-3 py-1.5 text-xs font-semibold"
                    >
                      {isOpen ? (
                        <>
                          Ẩn đáp án <ChevronUp size={14} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Hiện đáp án <ChevronDown size={14} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-pressed={mark === "known"}
                      onClick={() => {
                        setActiveIdx(idx);
                        setQuestionMark(q.id, "known");
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        mark === "known"
                          ? "bg-[var(--good)] text-white"
                          : "bg-[var(--surface2)] text-[var(--good)] hover:bg-[var(--border)]"
                      }`}
                    >
                      <Check size={14} aria-hidden="true" />
                      Đã nhớ
                    </button>
                    <button
                      type="button"
                      aria-pressed={mark === "unknown"}
                      onClick={() => {
                        setActiveIdx(idx);
                        setQuestionMark(q.id, "unknown");
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        mark === "unknown"
                          ? "bg-[var(--peach)] text-white"
                          : "bg-[var(--surface2)] text-[var(--peach)] hover:bg-[var(--border)]"
                      }`}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Chưa nhớ
                    </button>
                  </div>
                </div>

                {isOpen ? (
                  <div className="border-t border-[var(--border)] bg-[var(--surface2)]/65 p-4 text-sm leading-relaxed">
                    {q.kind === "usage" || q.kind === "confusable" ? (
                      <p className="font-medium text-[var(--text)]">{q.shortAnswer}</p>
                    ) : null}

                    {q.kind === "conjugation" && q.conjugation ? (
                      <div className="space-y-2.5">
                        <p className="font-semibold text-[var(--accent)]">{q.conjugation.baseForm}</p>
                        <dl className="grid gap-2 sm:grid-cols-2">
                          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5">
                            <dt className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">Động từ</dt>
                            <dd className="jp mt-1 text-xs leading-relaxed sm:text-sm">{q.conjugation.verb}</dd>
                          </div>
                          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5">
                            <dt className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">Tính từ い</dt>
                            <dd className="jp mt-1 text-xs leading-relaxed sm:text-sm">{q.conjugation.adjI}</dd>
                          </div>
                          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5">
                            <dt className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">Tính từ な</dt>
                            <dd className="jp mt-1 text-xs leading-relaxed sm:text-sm">{q.conjugation.adjNa}</dd>
                          </div>
                          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5">
                            <dt className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">Danh từ</dt>
                            <dd className="jp mt-1 text-xs leading-relaxed sm:text-sm">{q.conjugation.noun}</dd>
                          </div>
                        </dl>
                      </div>
                    ) : null}

                    {q.kind === "examples" && q.examples ? (
                      <div className="space-y-2">
                        {q.examples.map((ex, eIdx) => {
                          const hasMp3 = hasRecordedExampleAudio(ex.jp);
                          return (
                            <div
                              key={eIdx}
                              className="flex items-start gap-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="jp text-base font-medium">
                                  <TheoryFuri text={ex.jp} furigana={furigana} />
                                </p>
                                <p className="mt-1 text-xs text-[var(--dim)] sm:text-sm">{ex.vi}</p>
                              </div>
                              {hasMp3 ? (
                                <button
                                  type="button"
                                  aria-label={`Nghe ví dụ ${eIdx + 1} của ${q.grammarTitle}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playRecordedExampleAudio(ex.jp);
                                  }}
                                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface2)] text-[var(--peach)] hover:bg-[var(--border)]"
                                >
                                  <Volume2 size={16} />
                                </button>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

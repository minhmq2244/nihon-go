// PersonalNotebook.tsx — Sổ từ của tôi, bản localStorage (không server)
// Cách dùng trong App.tsx (xem HUONG-DAN-CAP-NHAT.md, Bước 3):
//   import { PersonalNotebook } from "./PersonalNotebook";
//   <PersonalNotebook lessons={LESSONS} onJumpToLesson={(no) => { ...chọn bài no, chuyển tab Học... }} />
// lessons: mảng LESSONS từ ./data (cần vocabGroups, verbs, kanji).
// Nếu App.tsx đã có hàm speak() thì truyền vào prop speak, nếu không
// component tự dùng window.speechSynthesis (ja-JP).

import { useMemo, useRef, useState } from "react";
import {
  buildLessonIndex,
  dayLabel,
  dueToday,
  exportWordsJson,
  findLessonForWord,
  groupWordsByDay,
  IMPORT_TEMPLATE_CSV,
  IMPORT_TEMPLATE_JSON,
  importNewWords,
  isDue,
  loadPersonalWords,
  makeWord,
  markKnown,
  markUnknown,
  previewImport,
  savePersonalWords,
  timeLabel,
  type LessonLike,
  type PersonalWord,
  type PersonalWordInput,
} from "./personalWords";

interface Props {
  lessons: LessonLike[];
  onJumpToLesson?: (lessonNo: number) => void;
  speak?: (text: string) => void;
}

type Tab = "list" | "review" | "import" | "format";

function speakFallback(text: string) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP";
    window.speechSynthesis.speak(u);
  } catch {
    /* bỏ qua khi trình duyệt chặn giọng đọc */
  }
}

const emptyForm: PersonalWordInput = {
  jp: "",
  reading: "",
  vi: "",
  exampleJp: "",
  exampleVi: "",
  source: "",
  note: "",
};

export function PersonalNotebook({ lessons, onJumpToLesson, speak }: Props) {
  const [words, setWords] = useState<PersonalWord[]>(() => loadPersonalWords());
  const [tab, setTab] = useState<Tab>("list");
  const [form, setForm] = useState<PersonalWordInput>(emptyForm);
  const [query, setQuery] = useState("");
  const [openDays, setOpenDays] = useState<Set<string>>(() => new Set());
  const [importText, setImportText] = useState("");
  const [importMsg, setImportMsg] = useState("");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const doSpeak = speak ?? speakFallback;
  const lessonIndex = useMemo(() => buildLessonIndex(lessons), [lessons]);
  const now = Date.now();
  const dueWords = useMemo(() => dueToday(words, now), [words, now]);
  const groups = useMemo(() => groupWordsByDay(words, now), [words, now]);

  const update = (next: PersonalWord[]) => {
    setWords(next);
    savePersonalWords(next);
  };

  const filteredGroups = useMemo(() => {
    const q = query.trim();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        words: g.words.filter(
          (w) => w.jp.includes(q) || w.vi.includes(q) || w.reading.includes(q),
        ),
      }))
      .filter((g) => g.words.length > 0);
  }, [groups, query]);

  const addWord = () => {
    if (!form.jp.trim() || !form.vi.trim()) return;
    const next = [makeWord(form), ...words];
    update(next);
    setForm(emptyForm);
  };

  const removeWord = (id: string) => update(words.filter((w) => w.id !== id));

  const reviewOne = (w: PersonalWord, known: boolean) => {
    const next = words.map((x) =>
      x.id === w.id ? (known ? markKnown(x) : markUnknown(x)) : x,
    );
    update(next);
    // Bấm Đã nhớ / Chưa nhớ là tự chuyển sang thẻ sau.
    setFlipped(false);
    setReviewIndex((i) => (dueWords.length <= 1 ? 0 : (i + 1) % dueWords.length));
  };

  const preview = useMemo(
    () => (importText.trim() ? previewImport(importText, words) : null),
    [importText, words],
  );

  const doImport = () => {
    if (!preview) return;
    const added = importNewWords(preview);
    if (added.length === 0) {
      setImportMsg("Không có từ mới để import.");
      return;
    }
    update([...added, ...words]);
    setImportMsg(`Đã import ${added.length} từ mới.`);
    setImportText("");
    setTab("list");
  };

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setImportText(await f.text());
  };

  const toggleDay = (key: string) => {
    setOpenDays((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const reviewWord = dueWords[reviewIndex % Math.max(dueWords.length, 1)];

  return (
    <section>
      <h2>Sổ từ của tôi</h2>
      <p>Từ gặp ngoài bài học, gom về một chỗ để ôn lại.</p>

      {/* Sơ đồ ôn tập — ngắn, thay cho đoạn giải thích dài */}
      <div>
        Từ mới → ôn ngay · Đã nhớ: +2 → +5 → +12 → +30 → +60 ngày · Chưa
        nhớ: mai ôn lại
      </div>

      <div>
        <button onClick={() => setTab("list")}>Danh sách ({words.length})</button>
        <button onClick={() => setTab("review")}>
          Ôn hôm nay ({dueWords.length})
        </button>
        <button onClick={() => setTab("import")}>Import</button>
        <button onClick={() => setTab("format")}>Định dạng &amp; mẫu</button>
        <button
          onClick={() => {
            const blob = new Blob([exportWordsJson(words)], {
              type: "application/json",
            });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "nihongo-words.json";
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          Xuất JSON
        </button>
      </div>

      {tab === "list" && (
        <>
          <div>
            <input
              value={form.jp}
              onChange={(e) => setForm({ ...form, jp: e.target.value })}
              placeholder="Từ tiếng Nhật *"
            />
            <input
              value={form.reading}
              onChange={(e) => setForm({ ...form, reading: e.target.value })}
              placeholder="Cách đọc"
            />
            <input
              value={form.vi}
              onChange={(e) => setForm({ ...form, vi: e.target.value })}
              placeholder="Nghĩa tiếng Việt *"
            />
            <input
              value={form.exampleJp}
              onChange={(e) => setForm({ ...form, exampleJp: e.target.value })}
              placeholder="Câu ví dụ (tiếng Nhật)"
            />
            <input
              value={form.exampleVi}
              onChange={(e) => setForm({ ...form, exampleVi: e.target.value })}
              placeholder="Dịch câu ví dụ"
            />
            <input
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
              placeholder="Nguồn: clip, bài học..."
            />
            <button onClick={addWord} disabled={!form.jp.trim() || !form.vi.trim()}>
              Lưu từ
            </button>
          </div>
          <p>Chỉ cần từ + nghĩa là lưu được. * = bắt buộc</p>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong sổ..."
          />
          <p>
            Đã gom {groups.length} ngày · Hôm nay {groups[0]?.total ?? 0} từ · Đến
            hạn {dueWords.length} từ
          </p>

          {filteredGroups.map((g, gi) => {
            const open = gi === 0 || openDays.has(g.key);
            return (
              <div key={g.key}>
                <button onClick={() => toggleDay(g.key)}>
                  {dayLabel(g.words[0].createdAt, now)} · {g.total} từ · Đã
                  nhớ {g.known} · Đến hạn {g.due} {open ? "▾" : "▸"}
                </button>
                {open &&
                  g.words.map((w) => {
                    const match = findLessonForWord(w, lessonIndex);
                    return (
                      <article key={w.id}>
                        <div>
                          <strong>{w.jp}</strong> {w.reading && `(${w.reading})`}{" "}
                          — {w.vi}
                        </div>
                        {w.exampleJp && (
                          <div>
                            {w.exampleJp} — {w.exampleVi}
                          </div>
                        )}
                        <div>
                          {timeLabel(w.createdAt)}
                          {w.source ? ` · ${w.source}` : ""}
                          {isDue(w, now) ? " · Đến hạn ôn" : ""}
                        </div>
                        {match && (
                          <div>
                            Có trong Bài {match.lessonNo} · {match.lessonTitle}{" "}
                            <button
                              onClick={() => onJumpToLesson?.(match.lessonNo)}
                            >
                              Vào bài ôn
                            </button>
                          </div>
                        )}
                        <button onClick={() => doSpeak(w.jp)}>Nghe</button>
                        <button onClick={() => reviewOne(w, true)}>Đã nhớ</button>
                        <button onClick={() => reviewOne(w, false)}>
                          Chưa nhớ
                        </button>
                        <button onClick={() => removeWord(w.id)}>Xóa</button>
                      </article>
                    );
                  })}
              </div>
            );
          })}
          {words.length === 0 && <p>Chưa có từ nào. Thêm từ đầu tiên ở trên.</p>}
        </>
      )}

      {tab === "review" && (
        <>
          {dueWords.length === 0 || !reviewWord ? (
            <p>Hôm nay không còn từ nào đến hạn. 🎉</p>
          ) : (
            <div>
              <p>
                {reviewIndex + 1}/{dueWords.length} · Đến hạn ôn
              </p>
              {/* Mặt thẻ chỉ còn nội dung chính, không nhãn râu ria */}
              <button onClick={() => setFlipped((f) => !f)}>
                {!flipped ? (
                  <span>{reviewWord.jp}</span>
                ) : (
                  <span>
                    {reviewWord.reading && <div>{reviewWord.reading}</div>}
                    <div>{reviewWord.vi}</div>
                    {reviewWord.exampleJp && <div>{reviewWord.exampleJp}</div>}
                    {reviewWord.exampleVi && <div>{reviewWord.exampleVi}</div>}
                  </span>
                )}
              </button>
              <button onClick={() => doSpeak(reviewWord.jp)}>Nghe</button>
              <button onClick={() => reviewOne(reviewWord, true)}>Đã nhớ</button>
              <button onClick={() => reviewOne(reviewWord, false)}>
                Chưa nhớ
              </button>
            </div>
          )}
        </>
      )}

      {tab === "import" && (
        <>
          <p>Dán JSON hoặc CSV chuẩn NIHONGO_WORDS_v1, xem trước rồi mới import.</p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='[{"jp": "懐かしい", "reading": "なつかしい", "vi": "nhớ nhung, hoài niệm", "exampleJp": "", "exampleVi": "", "source": "", "note": ""}]'
            rows={8}
          />
          <div>
            <button onClick={() => fileRef.current?.click()}>
              Chọn file .json / .csv
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,.csv"
              hidden
              onChange={(e) => void onFile(e.target.files?.[0])}
            />
            <button
              onClick={() => setImportText(IMPORT_TEMPLATE_JSON)}
            >
              Dán mẫu JSON
            </button>
            <button onClick={() => setImportText(IMPORT_TEMPLATE_CSV)}>
              Dán mẫu CSV
            </button>
          </div>
          {preview && (
            <div>
              <p>
                {preview.newCount} từ mới · {preview.duplicateCount} trùng sẽ
                bỏ qua · {preview.errorCount} dòng lỗi sẽ bỏ qua
              </p>
              {preview.rows.map((r, i) => (
                <div key={i}>
                  {r.input.jp || "(thiếu jp)"} — {r.input.vi || "(thiếu vi)"} ·{" "}
                  {r.status === "new"
                    ? "Mới"
                    : r.status === "duplicate-notebook"
                      ? "Đã có trong sổ"
                      : r.status === "duplicate-file"
                        ? "Trùng trong file"
                        : `Lỗi: ${r.error}`}
                </div>
              ))}
              <button onClick={doImport} disabled={preview.newCount === 0}>
                Import {preview.newCount} từ mới vào sổ
              </button>
            </div>
          )}
          {importMsg && <p>{importMsg}</p>}
        </>
      )}

      {tab === "format" && (
        <>
          <p>Chuẩn NIHONGO_WORDS_v1 — đưa file này cho AI khác cũng dùng được.</p>
          <p>
            7 trường: jp, reading, vi, exampleJp, exampleVi, source, note. Chỉ
            jp và vi bắt buộc.
          </p>
          <pre>{IMPORT_TEMPLATE_JSON}</pre>
          <button
            onClick={() => void navigator.clipboard?.writeText(IMPORT_TEMPLATE_JSON)}
          >
            Copy mẫu JSON
          </button>
          <button
            onClick={() => void navigator.clipboard?.writeText(IMPORT_TEMPLATE_CSV)}
          >
            Copy mẫu CSV
          </button>
        </>
      )}
    </section>
  );
}

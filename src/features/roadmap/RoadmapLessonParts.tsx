import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp, Eye, EyeOff, Info, MessageCircle, Search, Volume2, X } from 'lucide-react'
import type { RoadmapEx3, RoadmapLesson, RoadmapVerbPattern } from '../../types'
import { roadmapLessonPath } from '../../lib/roadmapLesson'
import { useSettings } from '../../store/settings'
import { RoadmapPlayerBar, useRoadmapPlayer } from '../../components/RoadmapAudioControls'
import { Jp } from '../../components/Jp'
import { Button, Card, Chip, SpeakButton, cx } from '../../components/ui'

function ExLine({
  ex,
  showRomaji,
  hideJp = false,
  hideVi = false,
}: {
  ex: RoadmapEx3
  showRomaji: boolean
  hideJp?: boolean
  hideVi?: boolean
}) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-muted/45 px-3 py-2">
      <SpeakButton text={ex.jp} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1 space-y-0.5">
        {!hideJp ? (
          <p className="text-sm font-semibold text-ink leading-relaxed sm:text-base">
            <Jp text={ex.jp} />
          </p>
        ) : (
          <p className="text-xs italic text-sub">[Đang che chữ Nhật]</p>
        )}
        {showRomaji && !hideJp && <p className="text-xs font-mono text-sub">{ex.romaji}</p>}
        {!hideVi && <p className="text-xs text-sub sm:text-sm">{ex.vi}</p>}
      </div>
    </div>
  )
}

export function PartOverview({ lesson }: { lesson: RoadmapLesson }) {
  return (
    <div className="space-y-4">
      <Card className="border-accent/25 bg-gradient-to-br from-accent-soft/70 via-surface to-cta/10 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-white">{lesson.meta.stageLabel}</span>
              <span className="rounded-full bg-surface px-3 py-0.5 text-xs font-bold text-accent">~{lesson.meta.estimatedSessions} phiên</span>
            </div>
            <h2 className="text-2xl font-black text-ink sm:text-3xl">
              Bài {lesson.meta.num}: {lesson.meta.title}
            </h2>
            <p className="text-sm text-sub">{lesson.meta.goalSentence}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={roadmapLessonPath(lesson.meta.id, 'vocab')}>
              <Button size="sm" variant="primary">
                Học Từ vựng <ArrowRight size={15} />
              </Button>
            </Link>
            <Link to={roadmapLessonPath(lesson.meta.id, 'dialogue')}>
              <Button size="sm">6 Hội thoại</Button>
            </Link>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-extrabold text-ink">6 tình huống hội thoại (~15 lượt/đoạn)</h3>
          <span className="text-xs font-semibold text-sub">2 nhân vật · 30–60 giây</span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.dialogueMap.map((d) => (
            <Link
              key={d.id}
              to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${d.id}`}
              className="group rounded-xl border border-line bg-muted/30 p-3.5 transition hover:border-accent/50 hover:bg-accent-soft/25"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-black text-white">0{d.num}</span>
                <MessageCircle size={15} className="text-sub group-hover:text-accent" />
              </div>
              <p className="mt-2 text-sm font-bold text-ink group-hover:text-accent">{d.title}</p>
              <p className="mt-0.5 text-xs text-sub">{d.focus}</p>
            </Link>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Trọng tâm ngữ pháp</p>
          <ul className="mt-2 space-y-1 text-sm text-ink">
            {lesson.meta.grammarFocus.map((g) => (
              <li key={g}>• {g}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-warn">Tham chiếu Dekiru cũ</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lesson.meta.dekiruRefs.map((r) => (
              <span key={r.unitId} className="rounded-lg bg-warn-soft px-2.5 py-1 text-xs font-bold text-warn" title={r.summary}>
                {r.label}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

export function PartVocab({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const hideWord = useSettings((s) => s.hideWord)
  const hideMean = useSettings((s) => s.hideMean)
  const [group, setGroup] = useState('all')
  const [query, setQuery] = useState('')
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({})

  const groups = useMemo(() => ['all', ...Array.from(new Set(lesson.vocab.map((v) => v.group)))], [lesson.vocab])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lesson.vocab.filter((v) => {
      if (group !== 'all' && v.group !== group) return false
      if (!q) return true
      return (
        v.jp.toLowerCase().includes(q) ||
        v.kana.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      )
    })
  }, [lesson.vocab, group, query])

  const toggleNote = (id: string) => setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative min-w-56 flex-1">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sub" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm từ vựng, kana, romaji hoặc nghĩa..."
            className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-accent"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <Chip key={g} active={group === g} onClick={() => setGroup(g)} className="px-3 py-1 text-xs">
              {g === 'all' ? `Tất cả (${lesson.vocab.length})` : g}
            </Chip>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-muted/60 text-xs font-bold uppercase tracking-wider text-sub">
                <th className="w-[24%] px-4 py-3">Từ vựng</th>
                <th className="w-[22%] px-4 py-3">Nghĩa</th>
                <th className="w-[42%] px-4 py-3">Ví dụ</th>
                <th className="w-[12%] px-4 py-3 text-right">Hội thoại</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((v) => {
                const noteShown = !!openNotes[v.id]
                return (
                  <tr key={v.id} className="align-top transition hover:bg-accent-soft/15">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <SpeakButton text={v.jp} className="mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          {!hideWord ? (
                            <p className="text-base font-extrabold text-ink">
                              <Jp text={v.jp} />
                            </p>
                          ) : (
                            <p className="text-xs italic text-sub">[Che từ]</p>
                          )}
                          {showRomaji && !hideWord && <p className="font-mono text-xs text-sub">{v.romaji}</p>}
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-sub">
                              {v.formality === 'polite' ? 'Lịch sự' : v.formality === 'casual' ? 'Thân mật' : 'Thông dụng'}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleNote(v.id)}
                              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                            >
                              <Info size={11} /> {noteShown ? 'Ẩn chú' : 'Ghi chú'}
                            </button>
                          </div>
                          {noteShown && <p className="mt-1.5 text-xs leading-relaxed text-sub">{v.usageNote}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {!hideMean ? (
                        <p className="font-bold text-ink">{v.meaning}</p>
                      ) : (
                        <p className="text-xs italic text-sub">[Che nghĩa]</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <SpeakButton text={v.example.jp} className="mt-0.5 shrink-0" />
                        <div className="min-w-0 space-y-0.5">
                          {!hideWord ? (
                            <p className="font-medium text-ink">
                              <Jp text={v.example.jp} />
                            </p>
                          ) : (
                            <p className="text-xs italic text-sub">[Che câu Nhật]</p>
                          )}
                          {showRomaji && !hideWord && <p className="font-mono text-[11px] text-sub">{v.example.romaji}</p>}
                          {!hideMean && <p className="text-xs text-sub">{v.example.vi}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {v.dialogueRef && (
                        <Link
                          to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${v.dialogueRef.dialogueId}&line=${v.dialogueRef.lineId}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-accent hover:border-accent whitespace-nowrap"
                        >
                          <MessageCircle size={12} /> Xem
                        </Link>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export function PartKanji({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[660px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-muted/60 text-xs font-bold uppercase tracking-wider text-sub">
              <th className="w-[16%] px-4 py-3">Chữ &amp; Hán Việt</th>
              <th className="w-[20%] px-4 py-3">Âm On / Kun</th>
              <th className="w-[20%] px-4 py-3">Nghĩa</th>
              <th className="w-[44%] px-4 py-3">Từ ghép tiêu biểu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {lesson.kanji.map((kItem) => (
              <tr key={kItem.id} className="align-middle transition hover:bg-accent-soft/15">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-2xl font-black text-accent"
                      lang="ja"
                    >
                      {kItem.char}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-accent">{kItem.hanviet}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs leading-relaxed text-sub">
                  <div>
                    <strong className="text-ink">On:</strong> {kItem.on}
                  </div>
                  <div>
                    <strong className="text-ink">Kun:</strong> {kItem.kun}
                  </div>
                </td>
                <td className="px-4 py-3 font-bold text-ink">{kItem.meaning}</td>
                <td className="px-4 py-3">
                  <div className="space-y-1">
                    {kItem.compounds.map((c) => (
                      <div key={c.jp} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                        <SpeakButton text={c.jp} />
                        <span className="font-bold text-ink">
                          <Jp text={c.jp} />
                        </span>
                        {showRomaji && <span className="font-mono text-xs text-sub">{c.romaji}</span>}
                        <span className="text-xs text-sub">— {c.meaning}</span>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function VerbDetailModal({ verb, showRomaji, onClose }: { verb: RoadmapVerbPattern; showRomaji: boolean; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs" onClick={onClose}>
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <SpeakButton text={verb.masu} />
              <h3 className="text-2xl font-black text-ink">
                <Jp text={verb.dict} /> · <span className="text-accent"><Jp text={verb.masu} /></span>
              </h3>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-sub">{verb.group}</span>
            </div>
            <p className="mt-1 text-base font-bold text-ink">{verb.meaning}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sub hover:text-ink cursor-pointer"
            aria-label="Đóng"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Trợ từ &amp; Tình huống kết hợp</p>
            {verb.particles.map((pt, idx) => (
              <div key={idx} className="rounded-xl border border-line bg-muted/30 p-3 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-accent px-2 py-0.5 font-bold text-white">{pt.particle}</span>
                  <span className="font-bold text-ink">{pt.question}</span>
                  <span className="text-sub">· {pt.situation}</span>
                </div>
                <ExLine ex={pt.example} showRomaji={showRomaji} />
              </div>
            ))}
          </div>

          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-sub">Câu ghép hoàn chỉnh</p>
            <ExLine ex={verb.fullExample} showRomaji={showRomaji} />
          </div>

          {verb.mistakes.length > 0 && (
            <div className="rounded-xl border border-bad/25 bg-bad-soft/30 p-3 text-xs space-y-1">
              <p className="font-bold uppercase tracking-wider text-bad">Lỗi hay gặp</p>
              {verb.mistakes.map((m, idx) => (
                <p key={idx} className="text-ink">
                  <span className="font-bold text-bad"><Jp text={m.wrong} /></span> → <span className="font-bold text-ok"><Jp text={m.right} /></span> ({m.tip})
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function PartGrammar({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const [groupIdx, setGroupIdx] = useState(0)
  const [showDeep, setShowDeep] = useState(false)
  const [activeVerb, setActiveVerb] = useState<RoadmapVerbPattern | null>(null)

  const g = lesson.grammarGroups[groupIdx] ?? lesson.grammarGroups[0]!
  const coreExamples = [g.basicExamples[0], g.realExamples[0]].filter((x): x is RoadmapEx3 => !!x)

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {lesson.grammarGroups.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setGroupIdx(idx)
              setShowDeep(false)
            }}
            className={cx(
              'rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition cursor-pointer',
              groupIdx === idx
                ? 'border-accent bg-accent text-white shadow-xs'
                : 'border-line bg-surface text-ink hover:border-accent/50 hover:bg-accent-soft',
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <Card className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">{g.formality}</span>
            <h3 className="mt-1.5 text-xl font-extrabold text-ink">{g.title}</h3>
            <p className="mt-0.5 text-sm text-sub">{g.summary}</p>
          </div>
          <Button size="sm" onClick={() => setShowDeep((v) => !v)}>
            {showDeep ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            {showDeep ? 'Thu gọn giải thích' : 'Xem giải thích chi tiết'}
          </Button>
        </div>

        <div className="rounded-xl border border-accent/25 bg-accent-soft/35 px-4 py-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Công thức</p>
          <p className="mt-0.5 text-base font-bold text-ink" lang="ja">
            {g.formula}
          </p>
        </div>

        <div className="grid gap-2.5 md:grid-cols-2">
          {coreExamples.map((ex, idx) => (
            <ExLine key={idx} ex={ex} showRomaji={showRomaji} />
          ))}
        </div>

        {showDeep && (
          <div className="space-y-3 rounded-2xl border border-line bg-muted/25 p-4 text-sm">
            <p className="text-ink">
              <strong className="text-accent">Cách dùng:</strong> {g.usage}
            </p>
            {g.conjugationNotes.length > 0 && (
              <ul className="space-y-1 text-sub">
                {g.conjugationNotes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            )}
            {(g.basicExamples.length > 1 || g.realExamples.length > 1) && (
              <div className="space-y-2 border-t border-line/70 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-accent">Ví dụ &amp; mẫu câu mở rộng ({g.basicExamples.length + g.realExamples.length - 2})</p>
                <div className="grid gap-2 md:grid-cols-2">
                  {[...g.basicExamples.slice(1), ...g.realExamples.slice(1)].map((ex, idx) => (
                    <ExLine key={idx} ex={ex} showRomaji={showRomaji} />
                  ))}
                </div>
              </div>
            )}
            {g.mistakes.length > 0 && (
              <div className="grid gap-2 md:grid-cols-2">
                {g.mistakes.map((m, idx) => (
                  <div key={idx} className="rounded-xl border border-bad/25 bg-bad-soft/30 p-2.5 text-xs">
                    <p className="font-bold text-bad"><Jp text={m.wrong} /></p>
                    <p className="font-bold text-ok"><Jp text={m.right} /></p>
                    <p className="mt-0.5 text-sub">{m.tip}</p>
                  </div>
                ))}
              </div>
            )}
            {g.similarPatterns.map((sp) => (
              <p key={sp.pattern} className="text-xs text-sub">
                <strong className="text-ink">{sp.pattern}:</strong> {sp.diff}
              </p>
            ))}
          </div>
        )}

        {g.verbs && g.verbs.length > 0 && (
          <div className="space-y-2 border-t border-line pt-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-accent">Động từ đi kèm trong cụm</p>
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-muted/60 text-xs font-bold uppercase tracking-wider text-sub">
                    <th className="w-[24%] px-3.5 py-2.5">Động từ</th>
                    <th className="w-[18%] px-3.5 py-2.5">Trợ từ</th>
                    <th className="w-[46%] px-3.5 py-2.5">Câu mẫu</th>
                    <th className="w-[12%] px-3.5 py-2.5 text-right">Chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {g.verbs.map((vb) => {
                    const firstPt = vb.particles[0]
                    return (
                      <tr key={vb.id} className="align-top transition hover:bg-accent-soft/15">
                        <td className="px-3.5 py-2.5">
                          <div className="flex items-start gap-1.5">
                            <SpeakButton text={vb.masu} className="mt-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-ink">
                                <Jp text={vb.masu} />
                              </p>
                              <p className="text-xs text-sub">{vb.meaning}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {vb.particles.map((pt, i) => (
                              <span key={i} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                                {pt.particle}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5">
                          {firstPt && (
                            <div className="flex items-start gap-1.5">
                              <SpeakButton text={firstPt.example.jp} className="mt-0.5 shrink-0" />
                              <div>
                                <p className="font-medium text-ink">
                                  <Jp text={firstPt.example.jp} />
                                </p>
                                {showRomaji && <p className="font-mono text-[11px] text-sub">{firstPt.example.romaji}</p>}
                                <p className="text-xs text-sub">{firstPt.example.vi}</p>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-3.5 py-2.5 text-right">
                          <Button size="sm" onClick={() => setActiveVerb(vb)}>
                            Chi tiết
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Card>

      {activeVerb && <VerbDetailModal verb={activeVerb} showRomaji={showRomaji} onClose={() => setActiveVerb(null)} />}
    </div>
  )
}

export function PartListening({ lesson }: { lesson: RoadmapLesson }) {
  const globalFurigana = useSettings((s) => s.furigana)
  const globalRomaji = useSettings((s) => s.showRomaji)
  const setSettings = useSettings((s) => s.set)

  const [trackIdx, setTrackIdx] = useState(0)
  const track = lesson.listeningTracks[trackIdx] ?? lesson.listeningTracks[0]!
  const [gapMs, setGapMs] = useState(track.defaultGapMs)
  const [showTranscript, setShowTranscript] = useState(true)
  const [showTranslation, setShowTranslation] = useState(true)

  const player = useRoadmapPlayer(track.lines, { gapMs, roleMode: 'all' })

  const selectTrack = (idx: number) => {
    player.stop()
    setTrackIdx(idx)
    const next = lesson.listeningTracks[idx]
    if (next) setGapMs(next.defaultGapMs)
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2">
        {lesson.listeningTracks.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => selectTrack(i)}
            className={cx(
              'rounded-2xl border px-4 py-2.5 text-left text-sm font-semibold transition cursor-pointer',
              trackIdx === i
                ? 'border-accent bg-accent text-white shadow-xs'
                : 'border-line bg-surface text-ink hover:border-accent/50 hover:bg-accent-soft',
            )}
          >
            {t.title}
          </button>
        ))}
      </div>

      <Card className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-ink">{track.title}</h3>
            <p className="text-xs text-sub">{track.description}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Chip active={showTranscript} onClick={() => setShowTranscript((v) => !v)} className="px-3 py-1 text-xs">
              {showTranscript ? <Eye size={13} className="inline mr-1" /> : <EyeOff size={13} className="inline mr-1" />}
              Transcript
            </Chip>
            <Chip active={globalFurigana} onClick={() => setSettings({ furigana: !globalFurigana })} className="px-3 py-1 text-xs">
              Furigana
            </Chip>
            <Chip active={globalRomaji} onClick={() => setSettings({ showRomaji: !globalRomaji })} className="px-3 py-1 text-xs">
              Romaji
            </Chip>
            <Chip active={showTranslation} onClick={() => setShowTranslation((v) => !v)} className="px-3 py-1 text-xs">
              Bản dịch
            </Chip>
          </div>
        </div>

        <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} />

        <div className="space-y-2">
          {track.lines.map((line, i) => {
            const active = player.cur === i
            return (
              <div
                key={line.id}
                className={cx(
                  'flex items-start gap-3 rounded-xl border p-3 transition',
                  active ? 'border-accent bg-accent-soft/45' : 'border-line bg-surface',
                )}
              >
                <button
                  type="button"
                  onClick={() => player.playFrom(i, true)}
                  className={cx(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition cursor-pointer',
                    active ? 'bg-accent text-white' : 'bg-muted text-sub hover:text-accent',
                  )}
                  title="Nghe câu này"
                  aria-label={`Nghe câu ${i + 1}`}
                >
                  <Volume2 size={16} />
                </button>
                <div className="min-w-0 flex-1 space-y-0.5">
                  {showTranscript ? (
                    <>
                      <p className="text-base font-semibold text-ink">
                        <Jp text={line.jp} />
                      </p>
                      {globalRomaji && <p className="font-mono text-xs text-sub">{line.romaji}</p>}
                    </>
                  ) : (
                    <p className="text-sm italic text-sub">[Đang ẩn chữ Nhật]</p>
                  )}
                  {showTranslation && <p className="text-xs text-sub">{line.vi}</p>}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

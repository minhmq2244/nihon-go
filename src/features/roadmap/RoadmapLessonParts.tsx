import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, MessageCircle, Search, Sparkles, Volume2 } from 'lucide-react'
import type { RoadmapEx3, RoadmapLesson } from '../../types'
import { masteryKey, roadmapLessonPath } from '../../lib/roadmapLesson'
import { useProgress } from '../../store/progress'
import { useSettings } from '../../store/settings'
import { MasteryBadge, MasteryPicker } from '../../components/MasteryPicker'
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
    <div className="flex items-start gap-2.5 rounded-xl bg-muted/45 px-3 py-2.5">
      <SpeakButton text={ex.jp} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1 space-y-0.5">
        {!hideJp ? (
          <p className="text-base font-semibold text-ink leading-relaxed">
            <Jp text={ex.jp} />
          </p>
        ) : (
          <p className="text-sm italic text-sub">[Đang che chữ Nhật]</p>
        )}
        {showRomaji && !hideJp && <p className="text-xs font-mono text-sub">{ex.romaji}</p>}
        {!hideVi && <p className="text-sm text-sub">{ex.vi}</p>}
      </div>
    </div>
  )
}

export function PartOverview({ lesson }: { lesson: RoadmapLesson }) {
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-gradient-to-br from-accent-soft via-surface to-cta/10 p-6 sm:p-8">
        <div className="absolute -right-8 -top-12 select-none text-[10rem] font-black leading-none text-accent/5" lang="ja">
          校
        </div>
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {lesson.meta.stageLabel}
            </span>
            <span className="rounded-full border border-accent/30 bg-surface/90 px-3 py-1 text-xs font-bold text-accent">
              Ước lượng: ~{lesson.meta.estimatedSessions} phiên học (6h/ngày = 5 phiên)
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-ink sm:text-4xl">
            Bài {lesson.meta.num}: {lesson.meta.title}
          </h2>
          <p className="mt-2 text-base font-medium text-sub sm:text-lg">{lesson.meta.subtitle}</p>
          <div className="mt-4 rounded-2xl border border-accent/20 bg-surface/85 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Đích giao tiếp sau bài học</p>
            <p className="mt-1 text-base font-semibold text-ink">{lesson.meta.goalSentence}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={roadmapLessonPath(lesson.meta.id, 'vocab')}>
              <Button variant="primary">
                Bắt đầu học Từ vựng <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to={roadmapLessonPath(lesson.meta.id, 'dialogue')}>
              <Button>Nghe thử 6 hội thoại</Button>
            </Link>
          </div>
        </div>
      </section>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Chuỗi 6 tình huống thực tế</p>
            <h3 className="mt-1 text-xl font-extrabold text-ink">Chia nhỏ theo từng cụm kiến thức (~15 lượt/đoạn)</h3>
          </div>
          <span className="rounded-xl bg-muted px-3 py-1 text-xs font-bold text-sub">2 nhân vật · 30–60 giây/đoạn</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.dialogueMap.map((d) => (
            <Link
              key={d.id}
              to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${d.id}`}
              className="group rounded-2xl border border-line bg-muted/35 p-4 transition hover:border-accent/50 hover:bg-accent-soft/25"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-xs font-black text-white">
                  0{d.num}
                </span>
                <MessageCircle size={16} className="text-sub group-hover:text-accent" />
              </div>
              <p className="mt-2.5 font-bold text-ink group-hover:text-accent">{d.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-sub">{d.focus}</p>
            </Link>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Trọng tâm cụm ngữ pháp</p>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            {lesson.meta.grammarFocus.map((g) => (
              <li key={g} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-warn">Tham chiếu Dekiru cũ nhúng trong bài</p>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            {lesson.meta.dekiruRefs.map((r) => (
              <li key={r.unitId} className="flex items-start gap-2">
                <span className="shrink-0 rounded bg-warn-soft px-1.5 py-0.5 text-xs font-bold text-warn">{r.label}</span>
                <span className="text-sub">{r.summary}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

export function PartVocab({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const hideWord = useSettings((s) => s.hideWord)
  const hideMean = useSettings((s) => s.hideMean)
  const mastery = useProgress((s) => s.mastery ?? {})
  const [group, setGroup] = useState('all')
  const [query, setQuery] = useState('')
  const [onlyUnsteady, setOnlyUnsteady] = useState(false)

  const groups = useMemo(() => ['all', ...Array.from(new Set(lesson.vocab.map((v) => v.group)))], [lesson.vocab])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lesson.vocab.filter((v) => {
      if (group !== 'all' && v.group !== group) return false
      const st = mastery[masteryKey(lesson.meta.id, 'vocab', v.id)] ?? 'unlearned'
      if (onlyUnsteady && st !== 'unlearned' && st !== 'learning') return false
      if (!q) return true
      return (
        v.jp.toLowerCase().includes(q) ||
        v.kana.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      )
    })
  }, [lesson.vocab, lesson.meta.id, group, query, onlyUnsteady, mastery])

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-56 flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sub" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ Nhật, kana, romaji hoặc nghĩa..."
              className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-accent"
            />
          </div>
          <Chip active={onlyUnsteady} onClick={() => setOnlyUnsteady((v) => !v)} className="px-3 py-1.5 text-xs">
            Chỉ lọc: Chưa nhớ / Đang học
          </Chip>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <Chip key={g} active={group === g} onClick={() => setGroup(g)} className="px-3 py-1.5 text-xs">
              {g === 'all' ? `Tất cả (${lesson.vocab.length})` : g}
            </Chip>
          ))}
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.map((v) => {
          const k = masteryKey(lesson.meta.id, 'vocab', v.id)
          const st = mastery[k] ?? 'unlearned'
          return (
            <Card key={v.id} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <SpeakButton text={v.jp} />
                    {!hideWord ? (
                      <span className="text-xl font-extrabold text-ink sm:text-2xl">
                        <Jp text={v.jp} />
                      </span>
                    ) : (
                      <span className="rounded-lg bg-muted px-3 py-1 text-sm font-semibold text-sub">[Đang che từ]</span>
                    )}
                    {showRomaji && !hideWord && <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-sub">{v.romaji}</span>}
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-accent">
                      {v.formality === 'polite' ? 'Lịch sự' : v.formality === 'casual' ? 'Thân mật' : 'Thông dụng'}
                    </span>
                  </div>
                  {!hideMean ? (
                    <p className="text-base font-bold text-accent">{v.meaning}</p>
                  ) : (
                    <p className="text-sm italic text-sub">[Đang che nghĩa]</p>
                  )}
                  <p className="text-sm leading-relaxed text-sub">{v.usageNote}</p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <MasteryBadge status={st} />
                  {v.dialogueRef && (
                    <Link
                      to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${v.dialogueRef.dialogueId}&line=${v.dialogueRef.lineId}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-line bg-muted/50 px-2.5 py-1 text-xs font-semibold text-accent hover:border-accent"
                    >
                      <MessageCircle size={13} /> Mở trong hội thoại
                    </Link>
                  )}
                </div>
              </div>

              <div className="mt-3">
                <ExLine ex={v.example} showRomaji={showRomaji} hideJp={hideWord} hideVi={hideMean} />
              </div>

              <div className="mt-3 border-t border-line/60 pt-3">
                <MasteryPicker itemKey={k} compact />
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export function PartKanji({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const mastery = useProgress((s) => s.mastery ?? {})

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {lesson.kanji.map((kItem) => {
        const key = masteryKey(lesson.meta.id, 'kanji', kItem.id)
        const st = mastery[key] ?? 'unlearned'
        return (
          <Card key={kItem.id} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-4xl font-black text-accent" lang="ja">
                    {kItem.char}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">{kItem.hanviet}</p>
                    <h3 className="text-lg font-extrabold text-ink">{kItem.meaning}</h3>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-sub">
                      <span><strong className="text-ink">On:</strong> {kItem.on}</span>
                      <span><strong className="text-ink">Kun:</strong> {kItem.kun}</span>
                    </div>
                  </div>
                </div>
                <MasteryBadge status={st} />
              </div>

              {kItem.note && <p className="mt-2.5 text-xs text-sub">{kItem.note}</p>}

              <div className="mt-3 space-y-1.5">
                {kItem.compounds.map((c) => (
                  <div key={c.jp} className="flex items-center justify-between gap-2 rounded-xl bg-muted/45 px-3 py-2 text-sm">
                    <div className="flex items-center gap-2">
                      <SpeakButton text={c.jp} />
                      <span className="font-bold text-ink">
                        <Jp text={c.jp} />
                      </span>
                      {showRomaji && <span className="font-mono text-xs text-sub">{c.romaji}</span>}
                    </div>
                    <span className="text-xs font-medium text-sub">{c.meaning}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-line/60 pt-3">
              <MasteryPicker itemKey={key} compact />
            </div>
          </Card>
        )
      })}
    </div>
  )
}

export function PartGrammar({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const mastery = useProgress((s) => s.mastery ?? {})

  return (
    <div className="space-y-6">
      {lesson.grammarGroups.map((g) => {
        const gKey = masteryKey(lesson.meta.id, 'grammar', g.id)
        const gStatus = mastery[gKey] ?? 'unlearned'
        return (
          <Card key={g.id} className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent-soft px-3 py-0.5 text-xs font-bold text-accent">{g.formality}</span>
                  <MasteryBadge status={gStatus} />
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-sub">{g.summary}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-accent/25 bg-accent-soft/35 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Công thức trọn cụm</p>
              <p className="mt-1 text-base font-bold text-ink" lang="ja">
                {g.formula}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sub">{g.usage}</p>
            </div>

            {g.conjugationNotes.length > 0 && (
              <div className="rounded-2xl border border-line bg-muted/35 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-sub">Cách chia & Lưu ý đọc</p>
                <ul className="mt-2 space-y-1 text-sm text-ink">
                  {g.conjugationNotes.map((n) => (
                    <li key={n}>• {n}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-sub">Ví dụ cơ bản</p>
                {g.basicExamples.map((ex, idx) => (
                  <ExLine key={idx} ex={ex} showRomaji={showRomaji} />
                ))}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-accent">Ví dụ thực tế ở trường</p>
                {g.realExamples.map((ex, idx) => (
                  <ExLine key={idx} ex={ex} showRomaji={showRomaji} />
                ))}
              </div>
            </div>

            {g.mistakes.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-bad">Lỗi thường gặp & Cách sửa</p>
                <div className="grid gap-2 md:grid-cols-2">
                  {g.mistakes.map((m, idx) => (
                    <div key={idx} className="rounded-xl border border-bad/25 bg-bad-soft/35 p-3 text-sm">
                      <p className="font-semibold text-bad" lang="ja"><Jp text={m.wrong} /></p>
                      <p className="mt-1 font-semibold text-ok" lang="ja"><Jp text={m.right} /></p>
                      <p className="mt-1 text-xs text-sub">{m.tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {g.similarPatterns.length > 0 && (
              <div className="rounded-xl border border-line bg-muted/25 p-3.5 text-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-sub">Phân biệt mẫu gần giống</p>
                {g.similarPatterns.map((sp) => (
                  <p key={sp.pattern} className="mt-1.5 text-sub">
                    <strong className="text-ink">{sp.pattern}:</strong> {sp.diff}
                  </p>
                ))}
              </div>
            )}

            <div className="border-t border-line/60 pt-3">
              <MasteryPicker itemKey={gKey} />
            </div>

            {g.verbs && g.verbs.length > 0 && (
              <div className="space-y-3 border-t border-line pt-4">
                <p className="flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wider text-accent">
                  <Sparkles size={15} /> Động từ đi kèm trong cụm (Động từ + Trợ từ + Tình huống)
                </p>
                <div className="grid gap-4 lg:grid-cols-2">
                  {g.verbs.map((vb) => {
                    const vbKey = masteryKey(lesson.meta.id, 'verb', vb.id)
                    return (
                      <div key={vb.id} className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <SpeakButton text={vb.masu} />
                            <span className="text-lg font-extrabold text-ink"><Jp text={vb.dict} /></span>
                            <span className="text-sub">·</span>
                            <span className="text-base font-bold text-accent"><Jp text={vb.masu} /></span>
                          </div>
                          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-sub">{vb.group}</span>
                        </div>
                        <p className="text-sm font-bold text-ink">{vb.meaning}</p>

                        <div className="space-y-2">
                          {vb.particles.map((pt, i) => (
                            <div key={i} className="rounded-xl bg-muted/40 p-2.5 text-xs space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-accent px-2 py-0.5 font-bold text-white">{pt.particle}</span>
                                <span className="font-bold text-ink">{pt.question}</span>
                                <span className="text-sub">· {pt.situation}</span>
                              </div>
                              <ExLine ex={pt.example} showRomaji={showRomaji} />
                            </div>
                          ))}
                        </div>

                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-sub">Câu ghép hoàn chỉnh</p>
                          <ExLine ex={vb.fullExample} showRomaji={showRomaji} />
                        </div>

                        {vb.mistakes.map((m, idx) => (
                          <p key={idx} className="text-xs text-sub">
                            <span className="font-bold text-bad"><Jp text={m.wrong} /></span> → <span className="font-bold text-ok"><Jp text={m.right} /></span> ({m.tip})
                          </p>
                        ))}

                        <MasteryPicker itemKey={vbKey} compact />
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </Card>
        )
      })}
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

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              {track.category === 'word' ? 'Nghe từ & cụm' : track.category === 'sentence' ? 'Nghe câu phản xạ' : 'Nghe đoạn hội thoại'}
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-ink">{track.title}</h3>
            <p className="mt-1 text-sm text-sub">{track.description}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Chip active={showTranscript} onClick={() => setShowTranscript((v) => !v)} className="px-3 py-1.5 text-xs">
              {showTranscript ? <Eye size={13} className="inline mr-1" /> : <EyeOff size={13} className="inline mr-1" />}
              Transcript
            </Chip>
            <Chip active={globalFurigana} onClick={() => setSettings({ furigana: !globalFurigana })} className="px-3 py-1.5 text-xs">
              Furigana
            </Chip>
            <Chip active={globalRomaji} onClick={() => setSettings({ showRomaji: !globalRomaji })} className="px-3 py-1.5 text-xs">
              Romaji
            </Chip>
            <Chip active={showTranslation} onClick={() => setShowTranslation((v) => !v)} className="px-3 py-1.5 text-xs">
              Bản dịch
            </Chip>
          </div>
        </div>

        <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} />

        <div className="space-y-2.5">
          {track.lines.map((line, i) => {
            const active = player.cur === i
            return (
              <div
                key={line.id}
                className={cx(
                  'flex items-start gap-3 rounded-2xl border p-3.5 transition',
                  active ? 'border-accent bg-accent-soft/45' : 'border-line bg-surface',
                )}
              >
                <button
                  type="button"
                  onClick={() => player.playFrom(i, true)}
                  className={cx(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition cursor-pointer',
                    active ? 'bg-accent text-white' : 'bg-muted text-sub hover:text-accent',
                  )}
                  title="Nghe câu này"
                  aria-label={`Nghe câu ${i + 1}`}
                >
                  <Volume2 size={17} />
                </button>
                <div className="min-w-0 flex-1 space-y-1">
                  {line.speakerLabel && (
                    <span className="inline-block rounded bg-muted px-2 py-0.5 text-[11px] font-bold text-sub">
                      {line.speakerLabel}
                    </span>
                  )}
                  {showTranscript ? (
                    <>
                      <p className="text-base font-semibold text-ink sm:text-lg">
                        <Jp text={line.jp} />
                      </p>
                      {globalRomaji && <p className="font-mono text-xs text-sub">{line.romaji}</p>}
                    </>
                  ) : (
                    <p className="text-sm italic text-sub">
                      [Đang ẩn chữ Nhật — bấm nghe hoặc bật lại Transcript để đối chiếu]
                    </p>
                  )}
                  {showTranslation && <p className="text-sm text-sub">{line.vi}</p>}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

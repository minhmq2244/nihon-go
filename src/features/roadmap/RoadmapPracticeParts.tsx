import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  MicOff,
  RotateCw,
  Shuffle,
  Sparkles,
  UserCheck,
  Volume2,
  X,
} from 'lucide-react'
import type { MasteryStatus, RoadmapLesson } from '../../types'
import { useUnit } from '../../lib/data'
import {
  ROADMAP_SECTIONS,
  collectLessonMastery,
  masteryKey,
  roadmapLessonPath,
} from '../../lib/roadmapLesson'
import { speak } from '../../lib/speech'
import { MASTERY_LABELS, useProgress } from '../../store/progress'
import { useSettings } from '../../store/settings'
import { MasteryBadge, MasteryPicker } from '../../components/MasteryPicker'
import { RoadmapPlayerBar, useRoadmapPlayer, type RolePlayMode } from '../../components/RoadmapAudioControls'
import { Jp } from '../../components/Jp'
import { Button, Card, Chip, Loading, ProgressBar, SpeakButton, cx } from '../../components/ui'

export function PartDialogue({ lesson }: { lesson: RoadmapLesson }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const showRomaji = useSettings((s) => s.showRomaji)
  const [showVi, setShowVi] = useState(true)
  const [roleMode, setRoleMode] = useState<RolePlayMode>('all')
  const [gapMs, setGapMs] = useState(500)

  const paramDialogue = searchParams.get('d')
  const highlightLine = searchParams.get('line')
  const selectedIndex = Math.max(
    0,
    lesson.dialogues.findIndex((d) => d.id === paramDialogue),
  )
  const [dialogueIdx, setDialogueIdx] = useState(selectedIndex)

  useEffect(() => {
    if (paramDialogue) {
      const idx = lesson.dialogues.findIndex((d) => d.id === paramDialogue)
      if (idx >= 0) setDialogueIdx(idx)
    }
  }, [paramDialogue, lesson.dialogues])

  const dialogue = lesson.dialogues[dialogueIdx] ?? lesson.dialogues[0]!
  const player = useRoadmapPlayer(dialogue.lines, { gapMs, roleMode })

  const switchDialogue = (idx: number) => {
    player.stop()
    setDialogueIdx(idx)
    const target = lesson.dialogues[idx]
    if (target) {
      setSearchParams({ d: target.id }, { replace: true })
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {lesson.dialogues.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            onClick={() => switchDialogue(idx)}
            className={cx(
              'rounded-2xl border p-3.5 text-left transition cursor-pointer',
              dialogueIdx === idx
                ? 'border-accent bg-accent-soft/55 shadow-xs'
                : 'border-line bg-surface hover:border-accent/40 hover:bg-muted/40',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={cx('rounded-lg px-2 py-0.5 text-xs font-black', dialogueIdx === idx ? 'bg-accent text-white' : 'bg-muted text-sub')}>
                Hội thoại {d.num}
              </span>
              <span className="text-xs font-medium text-sub">
                {d.lines.length} lượt · ~{d.durationSecHint}s
              </span>
            </div>
            <p className="mt-2 font-bold text-ink">{d.title}</p>
          </button>
        ))}
      </div>

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-white">
                Đoạn {dialogue.num}/6 · ~{dialogue.durationSecHint} giây
              </span>
              {dialogue.refTags.map((tag) => (
                <span key={tag} className="rounded-full bg-warn-soft px-2.5 py-0.5 text-xs font-bold text-warn">
                  Ôn {tag.toUpperCase()}
                </span>
              ))}
            </div>
            <h3 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">{dialogue.title}</h3>
            <p className="mt-1 text-sm text-sub">{dialogue.situation}</p>
            <p className="mt-1 text-xs font-semibold text-accent">Trọng tâm: {dialogue.knowledgeFocus}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Chip active={showVi} onClick={() => setShowVi((v) => !v)} className="px-3 py-1.5 text-xs">
              {showVi ? 'Ẩn dịch Việt' : 'Hiện dịch Việt'}
            </Chip>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-3">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sub">
            <UserCheck size={14} className="text-accent" /> Chế độ nhập vai:
          </span>
          <Chip active={roleMode === 'all'} onClick={() => setRoleMode('all')} className="px-3 py-1 text-xs">
            Nghe cả 2 vai
          </Chip>
          <Chip active={roleMode === 'A'} onClick={() => setRoleMode('A')} className="px-3 py-1 text-xs">
            Tôi đóng vai: {dialogue.roleLabels.A}
          </Chip>
          <Chip active={roleMode === 'B'} onClick={() => setRoleMode('B')} className="px-3 py-1 text-xs">
            Tôi đóng vai: {dialogue.roleLabels.B}
          </Chip>
        </div>

        <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} startLabel={roleMode === 'all' ? 'Phát cả hội thoại' : 'Bắt đầu nhập vai'} />

        <div className="space-y-2.5">
          {dialogue.lines.map((line, i) => {
            const active = player.cur === i
            const isUserTurn = roleMode !== 'all' && line.speaker === roleMode
            const isHighlighted = highlightLine === line.id
            const label = line.speaker === 'A' ? dialogue.roleLabels.A : dialogue.roleLabels.B

            return (
              <div
                key={line.id}
                className={cx(
                  'rounded-2xl border p-3.5 transition',
                  active
                    ? isUserTurn
                      ? 'border-ok bg-ok-soft/50 ring-2 ring-ok/30'
                      : 'border-accent bg-accent-soft/50'
                    : isHighlighted
                      ? 'border-warn bg-warn-soft/35'
                      : 'border-line bg-surface',
                )}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => player.playFrom(i, true)}
                    className={cx(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition cursor-pointer',
                      active ? 'bg-accent text-white' : 'bg-muted text-sub hover:text-accent',
                    )}
                    title="Nghe lượt này"
                  >
                    <Volume2 size={16} />
                  </button>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cx(
                          'rounded-md px-2 py-0.5 text-xs font-bold',
                          line.speaker === 'A' ? 'bg-accent-soft text-accent' : 'bg-violet-soft text-violet',
                        )}
                      >
                        {line.speaker} · {label}
                      </span>
                      {active && isUserTurn && (
                        <span className="rounded-full bg-ok px-2.5 py-0.5 text-[11px] font-bold text-white">
                          Lượt của bạn — hãy đọc to!
                        </span>
                      )}
                      {isHighlighted && (
                        <span className="rounded-full bg-warn px-2 py-0.5 text-[11px] font-bold text-white">
                          Từ vựng vừa chọn
                        </span>
                      )}
                    </div>
                    <p className="text-base font-semibold leading-relaxed text-ink sm:text-lg">
                      <Jp text={line.jp} />
                    </p>
                    {showRomaji && <p className="font-mono text-xs text-sub">{line.romaji}</p>}
                    {showVi && <p className="text-sm text-sub">{line.vi}</p>}
                    {line.note && <p className="text-xs font-medium text-accent">Ghi chú: {line.note}</p>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

export function PartShadowing({ lesson }: { lesson: RoadmapLesson }) {
  const [mode, setMode] = useState<'learn' | 'challenge'>('learn')
  const [dialogueIdx, setDialogueIdx] = useState(0)
  const [step, setStep] = useState(1)
  const [gapMs, setGapMs] = useState(900)
  const showRomaji = useSettings((s) => s.showRomaji)
  const dialogue = lesson.dialogues[dialogueIdx] ?? lesson.dialogues[0]!
  const player = useRoadmapPlayer(dialogue.lines, { gapMs, roleMode: 'all' })

  const [slotChoices, setSlotChoices] = useState<Record<string, number[]>>({})

  const hideVi = step >= 3
  const hideJpText = step >= 4

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={mode === 'learn'} onClick={() => setMode('learn')}>
            Chế độ Học (4 bước giảm hỗ trợ)
          </Chip>
          <Chip active={mode === 'challenge'} onClick={() => { player.stop(); setMode('challenge') }}>
            Chế độ Thử thách (Tự thay thế thông tin)
          </Chip>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-sub">
          <MicOff size={14} /> Không ghi âm · Tự nói đuổi theo mẫu
        </span>
      </Card>

      {mode === 'learn' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {lesson.dialogues.map((d, idx) => (
              <Chip
                key={d.id}
                active={dialogueIdx === idx}
                onClick={() => {
                  player.stop()
                  setDialogueIdx(idx)
                }}
                className="px-3 py-1.5 text-xs"
              >
                {d.num}. {d.title}
              </Chip>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.shadowing.learnSteps.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setStep(s.step)}
                className={cx(
                  'rounded-2xl border p-3.5 text-left transition cursor-pointer',
                  step === s.step ? 'border-accent bg-accent-soft/50' : 'border-line bg-surface hover:bg-muted/40',
                )}
              >
                <p className="text-xs font-extrabold text-accent">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-sub">{s.guide}</p>
              </button>
            ))}
          </div>

          <Card className="space-y-4 p-5">
            <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} startLabel={`Shadowing · Bước ${step}`} />

            <div className="space-y-2">
              {dialogue.lines.map((line, i) => {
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
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg cursor-pointer',
                        active ? 'bg-accent text-white' : 'bg-muted text-sub hover:text-accent',
                      )}
                    >
                      <Volume2 size={15} />
                    </button>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      {!hideJpText ? (
                        <p className="text-base font-semibold text-ink">
                          <Jp text={step >= 3 ? line.jp.replace(/（[^（）]+）/g, '') : line.jp} />
                        </p>
                      ) : (
                        <p className="text-sm font-medium italic text-sub">
                          [Bước 4 — Đọc đuổi không nhìn chữ: nghe nhịp và bật câu theo trí nhớ]
                        </p>
                      )}
                      {showRomaji && !hideJpText && <p className="font-mono text-xs text-sub">{line.romaji}</p>}
                      {!hideVi && <p className="text-xs text-sub">{line.vi}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-4">
          {lesson.shadowing.challenges.map((ch) => {
            const picks = slotChoices[ch.id] ?? ch.slots.map(() => 0)
            let builtJp = ch.baseJp
            let builtRomaji = ch.baseRomaji
            let builtVi = ch.baseVi

            ch.slots.forEach((slot, sIdx) => {
              const opt = slot.options[picks[sIdx] ?? 0] ?? slot.options[0]!
              builtJp = builtJp.replace(/\[[^\]]+\]/, opt.jp)
              builtRomaji = builtRomaji.replace(/\[[^\]]+\]/, opt.romaji)
              builtVi = builtVi.replace(/\[[^\]]+\]/, opt.vi)
            })

            return (
              <Card key={ch.id} className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-soft px-2.5 py-0.5 text-xs font-bold text-violet">
                      <Sparkles size={12} /> Tự thay thế thông tin
                    </span>
                    <h3 className="mt-1.5 text-lg font-extrabold text-ink">{ch.title}</h3>
                    <p className="text-sm text-sub">{ch.promptVi}</p>
                  </div>
                  <Button size="sm" variant="primary" onClick={() => void speak(builtJp)}>
                    <Volume2 size={15} /> Nghe câu bạn ghép
                  </Button>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {ch.slots.map((slot, sIdx) => (
                    <div key={slot.label} className="rounded-xl border border-line bg-muted/35 p-3">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-sub">{slot.label}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {slot.options.map((opt, oIdx) => (
                          <Chip
                            key={opt.jp}
                            active={(picks[sIdx] ?? 0) === oIdx}
                            onClick={() =>
                              setSlotChoices((prev) => {
                                const next = [...(prev[ch.id] ?? ch.slots.map(() => 0))]
                                next[sIdx] = oIdx
                                return { ...prev, [ch.id]: next }
                              })
                            }
                            className="px-2.5 py-1 text-xs"
                          >
                            {opt.vi}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-accent/30 bg-accent-soft/35 p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <SpeakButton text={builtJp} />
                    <p className="text-lg font-bold text-ink">
                      <Jp text={builtJp} />
                    </p>
                  </div>
                  {showRomaji && <p className="pl-10 font-mono text-xs text-sub">{builtRomaji}</p>}
                  <p className="pl-10 text-sm text-sub">{builtVi}</p>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

interface FlashItem {
  key: string
  front: string
  subFront?: string
  backTitle: string
  backSub: string
  exampleJp?: string
  exampleVi?: string
  romaji?: string
  audioText: string
}

export function PartFlashcard({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const mastery = useProgress((s) => s.mastery ?? {})
  const setMastery = useProgress((s) => s.setMastery)
  const [deckKind, setDeckKind] = useState<'vocab' | 'kanji'>('vocab')
  const [onlyNeedsReview, setOnlyNeedsReview] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const [index, setIndex] = useState(0)
  const [seed, setSeed] = useState(0)

  const cards = useMemo(() => {
    const raw: FlashItem[] =
      deckKind === 'vocab'
        ? lesson.vocab.map((v) => ({
            key: masteryKey(lesson.meta.id, 'vocab', v.id),
            front: v.jp,
            subFront: showRomaji ? v.romaji : undefined,
            backTitle: v.meaning,
            backSub: v.usageNote,
            exampleJp: v.example.jp,
            exampleVi: v.example.vi,
            romaji: v.example.romaji,
            audioText: v.jp,
          }))
        : lesson.kanji.map((k) => ({
            key: masteryKey(lesson.meta.id, 'kanji', k.id),
            front: k.char,
            subFront: `${k.hanviet} · On: ${k.on} · Kun: ${k.kun}`,
            backTitle: k.meaning,
            backSub: k.compounds.map((c) => `${c.jp} (${c.meaning})`).join(' · '),
            exampleJp: k.compounds[0]?.jp,
            exampleVi: k.compounds[0]?.meaning,
            romaji: k.compounds[0]?.romaji,
            audioText: k.compounds[0]?.jp ?? k.char,
          }))

    const filtered = onlyNeedsReview
      ? raw.filter((c) => {
          const st = mastery[c.key] ?? 'unlearned'
          return st === 'unlearned' || st === 'learning'
        })
      : raw

    if (seed === 0) return filtered
    const arr = [...filtered]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + seed * 13) % (i + 1)
      ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
    }
    return arr
  }, [deckKind, lesson, onlyNeedsReview, mastery, showRomaji, seed])

  const safeIdx = Math.min(index, Math.max(0, cards.length - 1))
  const card = cards[safeIdx]

  const rate = (status: MasteryStatus) => {
    if (!card) return
    setMastery(card.key, status)
    setFlipped(false)
    setIndex((i) => (cards.length <= 1 ? 0 : (i + 1) % cards.length))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Chip
            active={deckKind === 'vocab'}
            onClick={() => {
              setDeckKind('vocab')
              setIndex(0)
              setFlipped(false)
            }}
          >
            Bộ Từ vựng ({lesson.vocab.length})
          </Chip>
          <Chip
            active={deckKind === 'kanji'}
            onClick={() => {
              setDeckKind('kanji')
              setIndex(0)
              setFlipped(false)
            }}
          >
            Bộ Kanji ({lesson.kanji.length})
          </Chip>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip
            active={onlyNeedsReview}
            onClick={() => {
              setOnlyNeedsReview((v) => !v)
              setIndex(0)
              setFlipped(false)
            }}
            className="px-3 py-1.5 text-xs"
          >
            Chỉ thẻ chưa vững
          </Chip>
          <Button size="sm" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle size={14} /> Trộn thẻ
          </Button>
        </div>
      </div>

      {!card ? (
        <Card className="p-8 text-center">
          <p className="text-lg font-bold text-ok">Tuyệt vời! Bạn không còn thẻ nào ở mức Chưa nhớ / Đang học trong bộ này.</p>
          <Button className="mt-4" onClick={() => setOnlyNeedsReview(false)}>
            Xem lại toàn bộ thẻ
          </Button>
        </Card>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-sub">
            <span>
              Thẻ {safeIdx + 1} / {cards.length}
            </span>
            <MasteryBadge status={mastery[card.key] ?? 'unlearned'} />
          </div>
          <ProgressBar value={(safeIdx + 1) / cards.length} />

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault()
                setFlipped((f) => !f)
              }
            }}
            className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-3xl border border-line bg-surface p-6 text-center shadow-md transition hover:border-accent/40 sm:p-8"
          >
            {!flipped ? (
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-sub">
                  <RotateCw size={12} /> Bấm để lật xem nghĩa
                </span>
                <p className={cx('font-black text-ink', deckKind === 'kanji' ? 'text-6xl' : 'text-3xl sm:text-4xl')}>
                  <Jp text={card.front} />
                </p>
                {card.subFront && <p className="font-mono text-sm text-sub">{card.subFront}</p>}
                <div className="pt-2">
                  <SpeakButton text={card.audioText} className="h-10 w-10 bg-accent-soft text-accent" />
                </div>
              </div>
            ) : (
              <div className="w-full space-y-3">
                <p className="text-2xl font-extrabold text-accent">{card.backTitle}</p>
                <p className="text-sm text-sub">{card.backSub}</p>
                {card.exampleJp && (
                  <div className="mx-auto max-w-lg rounded-2xl bg-muted/50 p-3.5 text-left">
                    <div className="flex items-center gap-2">
                      <SpeakButton text={card.exampleJp} />
                      <p className="font-semibold text-ink">
                        <Jp text={card.exampleJp} />
                      </p>
                    </div>
                    {showRomaji && card.romaji && <p className="pl-10 font-mono text-xs text-sub">{card.romaji}</p>}
                    {card.exampleVi && <p className="pl-10 text-sm text-sub">{card.exampleVi}</p>}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <Button
              size="sm"
              onClick={() => {
                setFlipped(false)
                setIndex((i) => (i - 1 + cards.length) % cards.length)
              }}
            >
              <ChevronLeft size={16} /> Trước
            </Button>
            <div className="flex flex-wrap justify-center gap-1.5">
              {(['unlearned', 'learning', 'remembered', 'usable'] as const).map((st) => (
                <Button
                  key={st}
                  size="sm"
                  variant={st === 'usable' ? 'ok' : st === 'unlearned' ? 'bad' : 'default'}
                  onClick={() => rate(st)}
                >
                  {MASTERY_LABELS[st]}
                </Button>
              ))}
            </div>
            <Button
              size="sm"
              onClick={() => {
                setFlipped(false)
                setIndex((i) => (i + 1) % cards.length)
              }}
            >
              Sau <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function OldUnitQuickModal({ unitId, targetTab, onClose }: { unitId: string; targetTab: string; onClose: () => void }) {
  const { data: unit, error } = useUnit(unitId)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs" onClick={onClose}>
      <div
        className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-warn">Kho Tham chiếu Dekiru cũ</p>
            <h3 className="text-xl font-extrabold text-ink">
              {unit ? `Bài ${unit.meta.num} · ${unit.meta.subtitle}` : `Đang tải ${unitId.toUpperCase()}...`}
            </h3>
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

        {error && <p className="mt-4 text-sm text-bad">{error}</p>}
        {!unit && !error && <Loading />}

        {unit && (
          <div className="mt-4 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Điểm ngữ pháp trong bài cũ</p>
              <div className="mt-2 space-y-2">
                {unit.grammarPoints.map((gp) => (
                  <div key={gp.id} className="rounded-xl border border-line bg-muted/35 p-3">
                    <p className="font-bold text-ink">
                      <Jp text={gp.title} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Từ vựng tiêu biểu ({Math.min(12, unit.vocab.length)}/{unit.vocab.length})</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {unit.vocab.slice(0, 12).map((v) => (
                  <div key={v.jp} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm">
                    <div className="flex items-center gap-2">
                      <SpeakButton text={v.jp} />
                      <span className="font-bold text-ink"><Jp text={v.jp} /></span>
                    </div>
                    <span className="text-xs text-sub">{v.meaning}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-line pt-3">
              <Button size="sm" onClick={onClose}>Đóng</Button>
              <Link to={`/u/${unitId}/${targetTab}`}>
                <Button size="sm" variant="primary">
                  Mở đầy đủ Bài {unit.meta.num} cũ <ExternalLink size={14} />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function PartReference({ lesson }: { lesson: RoadmapLesson }) {
  const showRomaji = useSettings((s) => s.showRomaji)
  const mastery = useProgress((s) => s.mastery ?? {})
  const [openRef, setOpenRef] = useState<{ unitId: string; tab: string } | null>(null)

  return (
    <div className="space-y-4">
      <Card className="border-warn/30 bg-warn-soft/30 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-warn">Nguyên tắc ôn trong ngữ cảnh</p>
        <p className="mt-1 text-sm leading-relaxed text-ink">
          Toàn bộ 11 bài Dekiru cũ được gom trọng tâm vào 3 bài đầu tiên. Bạn không cần làm bài kiểm tra lý thuyết cũ; hãy dùng lại chúng ngay trong câu nghe/hội thoại mới dưới đây và bấm mở nhanh bài cũ khi cần tra.
        </p>
      </Card>

      {lesson.oldReferences.map((r) => {
        const key = masteryKey(lesson.meta.id, 'ref', r.id)
        const st = mastery[key] ?? 'unlearned'
        return (
          <Card key={r.id} className="space-y-3 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-warn-soft px-3 py-0.5 text-xs font-bold text-warn">{r.sourceLabel}</span>
                  <MasteryBadge status={st} />
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{r.topic}</h3>
                <p className="mt-1 text-sm text-sub">{r.whyHere}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {r.dialogueId && (
                  <Link to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${r.dialogueId}`}>
                    <Button size="sm">Nghe trong hội thoại</Button>
                  </Link>
                )}
                <Button size="sm" variant="primary" onClick={() => setOpenRef({ unitId: r.sourceUnitId, tab: r.oldTargetTab })}>
                  <BookOpen size={14} /> Mở nhanh {r.sourceLabel}
                </Button>
              </div>
            </div>

            <div className="rounded-2xl bg-muted/45 p-3.5">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">Xuất hiện trong ngữ cảnh mới Bài {lesson.meta.num}</p>
              <div className="flex items-start gap-2.5">
                <SpeakButton text={r.newContextLine.jp} />
                <div className="space-y-0.5">
                  <p className="font-semibold text-ink"><Jp text={r.newContextLine.jp} /></p>
                  {showRomaji && <p className="font-mono text-xs text-sub">{r.newContextLine.romaji}</p>}
                  <p className="text-sm text-sub">{r.newContextLine.vi}</p>
                </div>
              </div>
            </div>

            <MasteryPicker itemKey={key} compact />
          </Card>
        )
      })}

      {openRef && <OldUnitQuickModal unitId={openRef.unitId} targetTab={openRef.tab} onClose={() => setOpenRef(null)} />}
    </div>
  )
}

export function PartSummary({ lesson }: { lesson: RoadmapLesson }) {
  const mastery = useProgress((s) => s.mastery)
  const sets = useProgress((s) => s.sets)
  const { counts, needsReview } = useMemo(() => collectLessonMastery(lesson, mastery), [lesson, mastery])

  const visitedSections = ROADMAP_SECTIONS.filter((s) => sets[`${lesson.meta.id}:roadmap:${s.id}`])

  return (
    <div className="space-y-5">
      <Card className="border-ok/30 bg-ok-soft/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ok">
              <CheckCircle2 size={15} /> Đã lưu cục bộ trên trình duyệt (localStorage)
            </p>
            <h3 className="mt-1.5 text-2xl font-extrabold text-ink">Kết thúc phiên · Bài {lesson.meta.num}</h3>
            <p className="mt-1 text-sm text-sub">
              Phiên bản đầu không chấm điểm. Toàn bộ phần đã xem ({visitedSections.length}/10) và trạng thái 4 mức của từng mục đã được lưu tự động.
            </p>
          </div>
          <Link to={roadmapLessonPath(lesson.meta.id, 'flashcard')}>
            <Button variant="primary">
              <Layers size={16} /> Ôn Flashcard mục chưa vững
            </Button>
          </Link>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Chưa nhớ', count: counts.unlearned, cls: 'border-bad/30 bg-bad-soft/40 text-bad' },
          { label: 'Đang học', count: counts.learning, cls: 'border-warn/30 bg-warn-soft/40 text-warn' },
          { label: 'Đã nhớ', count: counts.remembered, cls: 'border-accent/30 bg-accent-soft/40 text-accent' },
          { label: 'Có thể sử dụng', count: counts.usable, cls: 'border-ok/30 bg-ok-soft/40 text-ok' },
        ].map((box) => (
          <Card key={box.label} className={cx('p-4', box.cls)}>
            <p className="text-xs font-bold uppercase tracking-wider">{box.label}</p>
            <p className="mt-1 text-3xl font-black">{box.count}</p>
            <p className="text-xs opacity-80">mục nội dung</p>
          </Card>
        ))}
      </div>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-lg font-extrabold text-ink">Danh sách nội dung cần học lại ({needsReview.length})</h4>
            <p className="text-sm text-sub">Gồm các mục đang ở trạng thái “Chưa nhớ” hoặc “Đang học”.</p>
          </div>
          <Link to="/review" className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">
            Mở toàn bộ danh sách ở trang Ôn tập <ArrowRight size={14} />
          </Link>
        </div>

        {needsReview.length === 0 ? (
          <p className="mt-4 text-sm font-semibold text-ok">Bạn đã đánh dấu Đã nhớ / Có thể sử dụng hết toàn bộ mục của Bài {lesson.meta.num}!</p>
        ) : (
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {needsReview.slice(0, 20).map((item) => (
              <Link
                key={item.key}
                to={roadmapLessonPath(lesson.meta.id, item.section)}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3 hover:border-accent/40"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">
                    <Jp text={item.title} />
                  </p>
                  <p className="truncate text-xs text-sub">{item.sub}</p>
                </div>
                <MasteryBadge status={item.status} />
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  ListChecks,
  MicOff,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  UserCheck,
  Volume2,
  X,
} from 'lucide-react'
import type { RoadmapLesson, RoadmapPosCategory } from '../../types'
import { useUnit } from '../../lib/data'
import { ROADMAP_SECTIONS, roadmapLessonPath } from '../../lib/roadmapLesson'
import { speak } from '../../lib/speech'
import { useProgress } from '../../store/progress'
import { useSettings } from '../../store/settings'
import { RoadmapPlayerBar, useRoadmapPlayer, type RolePlayMode } from '../../components/RoadmapAudioControls'
import { Jp } from '../../components/Jp'
import { Button, Card, Chip, Loading, ProgressBar, SpeakButton, cx } from '../../components/ui'

export function PartDialogue({ lesson }: { lesson: RoadmapLesson }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const showRomaji = useSettings((s) => s.showRomaji)
  const [showVi, setShowVi] = useState(true)
  const [hideMyJp, setHideMyJp] = useState(false)
  const [peeked, setPeeked] = useState<Record<string, boolean>>({})
  const [roleMode, setRoleMode] = useState<RolePlayMode>('all')
  const [gapMs, setGapMs] = useState(500)
  const lineRefs = useRef<Record<string, HTMLDivElement | null>>({})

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
  const myRole: 'A' | 'B' = roleMode === 'B' ? 'B' : 'A'

  useEffect(() => {
    const activeLine = player.cur !== null ? dialogue.lines[player.cur]?.id : highlightLine
    if (!activeLine) return
    const el = lineRefs.current[activeLine]
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [player.cur, highlightLine, dialogue.lines])

  const switchDialogue = (idx: number) => {
    player.stop()
    setPeeked({})
    setDialogueIdx(idx)
    const target = lesson.dialogues[idx]
    if (target) setSearchParams({ d: target.id }, { replace: true })
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {lesson.dialogues.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            onClick={() => switchDialogue(idx)}
            className={cx(
              'rounded-xl border p-3 text-left transition cursor-pointer',
              dialogueIdx === idx
                ? 'border-accent bg-accent-soft/55 shadow-xs'
                : 'border-line bg-surface hover:border-accent/40 hover:bg-muted/40',
            )}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className={cx('rounded-md px-2 py-0.5 font-black', dialogueIdx === idx ? 'bg-accent text-white' : 'bg-muted text-sub')}>
                Hội thoại {d.num}
              </span>
              <span className="text-sub">{d.lines.length} lượt · ~{d.durationSecHint}s</span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-ink">{d.title}</p>
          </button>
        ))}
      </div>

      <Card className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3">
          <div>
            <h3 className="text-lg font-extrabold text-ink sm:text-xl">{dialogue.title}</h3>
            <p className="mt-0.5 text-xs text-sub">{dialogue.situation}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Chip active={showVi} onClick={() => setShowVi((v) => !v)} className="px-3 py-1 text-xs">
              {showVi ? <Eye size={13} className="inline mr-1" /> : <EyeOff size={13} className="inline mr-1" />}
              Dịch Việt
            </Chip>
            <Chip
              active={hideMyJp}
              onClick={() => {
                setHideMyJp((v) => !v)
                setPeeked({})
              }}
              className="px-3 py-1 text-xs"
            >
              {hideMyJp ? <EyeOff size={13} className="inline mr-1" /> : <Eye size={13} className="inline mr-1" />}
              Ẩn chữ lượt tôi
            </Chip>
          </div>
        </div>

        <div className="sticky top-28 z-10 space-y-2.5 rounded-2xl border border-line bg-surface/95 p-3 shadow-xs backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-bold text-sub">
              <UserCheck size={14} className="text-accent" /> Đóng vai:
            </span>
            <Chip active={roleMode === 'all'} onClick={() => setRoleMode('all')} className="px-2.5 py-1 text-xs">
              Nghe cả 2 vai
            </Chip>
            <Chip active={roleMode === 'A'} onClick={() => setRoleMode('A')} className="px-2.5 py-1 text-xs">
              {dialogue.roleLabels.A}
            </Chip>
            <Chip active={roleMode === 'B'} onClick={() => setRoleMode('B')} className="px-2.5 py-1 text-xs">
              {dialogue.roleLabels.B}
            </Chip>
          </div>

          <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} startLabel={roleMode === 'all' ? 'Phát cả đoạn' : 'Bắt đầu nhập vai'} />
        </div>

        <div className="space-y-3 rounded-3xl border border-line bg-muted/30 p-3.5 sm:p-5">
          {dialogue.lines.map((line, i) => {
            const mine = line.speaker === myRole
            const active = player.cur === i
            const isUserTurn = roleMode !== 'all' && line.speaker === roleMode
            const isHighlighted = highlightLine === line.id
            const label = line.speaker === 'A' ? dialogue.roleLabels.A : dialogue.roleLabels.B
            const avatarChar = label.trim().charAt(0).toUpperCase() || line.speaker
            const jpHidden = mine && hideMyJp && !peeked[line.id]

            return (
              <div
                key={line.id}
                ref={(el) => {
                  lineRefs.current[line.id] = el
                }}
                className={cx('flex items-end gap-2', mine ? 'justify-end' : 'justify-start')}
              >
                {!mine && (
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-soft text-xs font-black text-violet border border-violet/25"
                    title={label}
                  >
                    {avatarChar}
                  </span>
                )}

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (jpHidden) setPeeked((p) => ({ ...p, [line.id]: true }))
                    player.playFrom(i, true)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      if (jpHidden) setPeeked((p) => ({ ...p, [line.id]: true }))
                      player.playFrom(i, true)
                    }
                  }}
                  className={cx(
                    'group max-w-[85%] sm:max-w-[78%] cursor-pointer rounded-2xl border px-4 py-3 text-left shadow-xs transition',
                    mine
                      ? 'rounded-br-xs border-accent/25 bg-accent-soft/80 text-ink'
                      : 'rounded-bl-xs border-line bg-surface text-ink',
                    active && (isUserTurn ? 'ring-2 ring-ok shadow-md' : 'ring-2 ring-accent shadow-md'),
                    !active && isHighlighted && 'ring-2 ring-warn',
                  )}
                  title="Bấm để nghe câu này"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={cx('text-[11px] font-bold', mine ? 'text-accent' : 'text-violet')}>
                      {label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {active && isUserTurn && (
                        <span className="rounded-full bg-ok px-2 py-0.5 text-[10px] font-bold text-white">Lượt của bạn!</span>
                      )}
                      <Volume2 size={14} className={cx('transition', active ? 'text-accent' : 'text-sub opacity-60 group-hover:opacity-100')} />
                    </div>
                  </div>

                  {!jpHidden ? (
                    <>
                      <p className="mt-1 text-base font-semibold leading-relaxed text-ink">
                        <Jp text={line.jp} />
                      </p>
                      {showRomaji && <p className="font-mono text-xs text-sub">{line.romaji}</p>}
                    </>
                  ) : (
                    <p className="mt-1 rounded-lg bg-surface/70 px-2.5 py-1.5 text-xs font-semibold italic text-accent">
                      [Tự nói câu tiếng Nhật · bấm vào bóng để hé xem &amp; nghe]
                    </p>
                  )}

                  {showVi && <p className="mt-1 text-xs text-sub sm:text-sm">{line.vi}</p>}
                </div>

                {mine && (
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-black text-white shadow-xs"
                    title={label}
                  >
                    {avatarChar}
                  </span>
                )}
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Chip active={mode === 'learn'} onClick={() => setMode('learn')}>
            Chế độ Học (4 bước)
          </Chip>
          <Chip
            active={mode === 'challenge'}
            onClick={() => {
              player.stop()
              setMode('challenge')
            }}
          >
            Chế độ Thử thách (Thay thế thông tin)
          </Chip>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-sub">
          <MicOff size={13} /> Không ghi âm
        </span>
      </div>

      {mode === 'learn' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {lesson.dialogues.map((d, idx) => (
              <Chip
                key={d.id}
                active={dialogueIdx === idx}
                onClick={() => {
                  player.stop()
                  setDialogueIdx(idx)
                }}
                className="px-3 py-1 text-xs"
              >
                {d.num}. {d.title}
              </Chip>
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.shadowing.learnSteps.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setStep(s.step)}
                className={cx(
                  'rounded-xl border p-3 text-left transition cursor-pointer',
                  step === s.step ? 'border-accent bg-accent-soft/50' : 'border-line bg-surface hover:bg-muted/40',
                )}
              >
                <p className="text-xs font-extrabold text-accent">{s.title}</p>
                <p className="mt-0.5 text-xs text-sub">{s.guide}</p>
              </button>
            ))}
          </div>

          <Card className="space-y-3 p-4 sm:p-5">
            <RoadmapPlayerBar p={player} gapMs={gapMs} onGapChange={setGapMs} startLabel={`Shadowing · Bước ${step}`} />

            <div className="space-y-2">
              {dialogue.lines.map((line, i) => {
                const active = player.cur === i
                return (
                  <div
                    key={line.id}
                    className={cx(
                      'flex items-start gap-3 rounded-xl border p-2.5 transition',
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
                        <p className="text-xs italic text-sub">[Bước 4 — Đọc đuổi không nhìn chữ]</p>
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
              <Card key={ch.id} className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-violet">
                      <Sparkles size={12} /> {ch.title}
                    </span>
                    <p className="text-xs text-sub">{ch.promptVi}</p>
                  </div>
                  <Button size="sm" variant="primary" onClick={() => void speak(builtJp)}>
                    <Volume2 size={14} /> Nghe câu ghép
                  </Button>
                </div>

                <div className="grid gap-2.5 md:grid-cols-3">
                  {ch.slots.map((slot, sIdx) => (
                    <div key={slot.label} className="rounded-xl border border-line bg-muted/35 p-2.5">
                      <p className="mb-1.5 text-[11px] font-bold uppercase text-sub">{slot.label}</p>
                      <div className="flex flex-wrap gap-1">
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
                            className="px-2.5 py-0.5 text-xs"
                          >
                            {opt.vi}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-accent/30 bg-accent-soft/35 p-3 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <SpeakButton text={builtJp} />
                    <p className="text-base font-bold text-ink">
                      <Jp text={builtJp} />
                    </p>
                  </div>
                  {showRomaji && <p className="pl-10 font-mono text-xs text-sub">{builtRomaji}</p>}
                  <p className="pl-10 text-xs text-sub">{builtVi}</p>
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
  posCategory?: RoadmapPosCategory
  posLabel?: string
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
  const [deckKind, setDeckKind] = useState<'vocab' | 'kanji'>('vocab')
  const [vocabFilter, setVocabFilter] = useState<'all' | RoadmapPosCategory>('all')
  const [frontSide, setFrontSide] = useState<'jp' | 'vi'>('jp')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerQuery, setPickerQuery] = useState('')
  const [selectedKeys, setSelectedKeys] = useState<string[] | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [index, setIndex] = useState(0)
  const [seed, setSeed] = useState(0)
  const [slideAnim, setSlideAnim] = useState<{ dir: 'next' | 'prev' | null; tick: number }>({ dir: null, tick: 0 })

  const allVocabItems = useMemo<FlashItem[]>(() => {
    const stripF = (s: string) => s.replace(/（[^）]+）/g, '').trim()
    const seen = new Set(lesson.vocab.map((v) => stripF(v.jp)))
    const vItems: FlashItem[] = lesson.vocab.map((v) => ({
      key: v.id,
      posCategory: v.posCategory ?? 'noun',
      posLabel: v.pos ?? 'Danh từ',
      front: v.jp,
      subFront: showRomaji ? v.romaji : undefined,
      backTitle: v.meaning,
      backSub: v.usageNote,
      exampleJp: v.example.jp,
      exampleVi: v.example.vi,
      romaji: v.example.romaji,
      audioText: v.jp,
    }))
    for (const g of lesson.grammarGroups) {
      for (const vb of g.verbs ?? []) {
        const cleanM = stripF(vb.masu)
        const cleanD = stripF(vb.dict)
        if (seen.has(cleanM) || seen.has(cleanD)) continue
        seen.add(cleanM)
        vItems.push({
          key: `${lesson.meta.id}-${vb.id}`,
          posCategory: 'verb',
          posLabel: `Động từ · ${vb.group}`,
          front: vb.masu,
          subFront: vb.dict !== vb.masu ? `${vb.group} · ${vb.dict}` : vb.group,
          backTitle: vb.meaning,
          backSub: vb.structureHint ?? vb.structureNote ?? vb.group,
          exampleJp: vb.fullExample.jp,
          exampleVi: vb.fullExample.vi,
          romaji: vb.fullExample.romaji,
          audioText: vb.masu,
        })
      }
    }
    return vItems
  }, [lesson, showRomaji])

  const allKanjiItems = useMemo<FlashItem[]>(
    () =>
      lesson.kanji.map((k) => ({
        key: k.id,
        posLabel: `Kanji · ${k.hanviet}`,
        front: k.char,
        subFront: `${k.hanviet} · On: ${k.on} · Kun: ${k.kun}`,
        backTitle: k.meaning,
        backSub: k.compounds.map((c) => `${c.jp} (${c.meaning})`).join(' · '),
        exampleJp: k.compounds[0]?.jp,
        exampleVi: k.compounds[0]?.meaning,
        romaji: k.compounds[0]?.romaji,
        audioText: k.compounds[0]?.jp ?? k.char,
      })),
    [lesson],
  )

  const vocabCounts = useMemo(
    () => ({
      all: allVocabItems.length,
      noun: allVocabItems.filter((x) => x.posCategory === 'noun').length,
      adj: allVocabItems.filter((x) => x.posCategory === 'adj').length,
      verb: allVocabItems.filter((x) => x.posCategory === 'verb').length,
    }),
    [allVocabItems],
  )

  const poolItems = useMemo(() => {
    if (deckKind === 'kanji') return allKanjiItems
    if (vocabFilter === 'all') return allVocabItems
    return allVocabItems.filter((item) => item.posCategory === vocabFilter)
  }, [deckKind, vocabFilter, allVocabItems, allKanjiItems])

  const cards = useMemo(() => {
    const picked = selectedKeys ? poolItems.filter((item) => selectedKeys.includes(item.key)) : poolItems
    if (seed === 0) return picked
    const arr = [...picked]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + seed * 13) % (i + 1)
      ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
    }
    return arr
  }, [poolItems, selectedKeys, seed])

  const pickerFiltered = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase()
    if (!q) return poolItems
    return poolItems.filter(
      (item) =>
        item.front.toLowerCase().includes(q) ||
        item.backTitle.toLowerCase().includes(q) ||
        (item.subFront ?? '').toLowerCase().includes(q),
    )
  }, [poolItems, pickerQuery])

  const activeSet = useMemo(() => new Set(selectedKeys ?? poolItems.map((x) => x.key)), [selectedKeys, poolItems])

  const togglePickKey = (key: string) => {
    const next = new Set(selectedKeys ?? poolItems.map((x) => x.key))
    if (next.has(key)) next.delete(key)
    else next.add(key)
    setSelectedKeys(next.size === poolItems.length ? null : Array.from(next))
    setIndex(0)
    setFlipped(false)
  }

  const safeIdx = cards.length > 0 ? Math.min(index, cards.length - 1) : 0
  const card = cards[safeIdx]
  const cardCount = cards.length

  const goStep = (dir: 'prev' | 'next') => {
    if (cardCount === 0) return
    setFlipped(false)
    setSlideAnim((s) => ({ dir, tick: s.tick + 1 }))
    setIndex((i) => (dir === 'next' ? (i + 1) % cardCount : (i - 1 + cardCount) % cardCount))
  }

  useEffect(() => {
    if (cardCount === 0) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)
      ) {
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setFlipped(false)
        setSlideAnim((s) => ({ dir: 'prev', tick: s.tick + 1 }))
        setIndex((i) => (i - 1 + cardCount) % cardCount)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setFlipped(false)
        setSlideAnim((s) => ({ dir: 'next', tick: s.tick + 1 }))
        setIndex((i) => (i + 1) % cardCount)
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        setFlipped((f) => !f)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cardCount])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Chip
            active={deckKind === 'vocab'}
            onClick={() => {
              setDeckKind('vocab')
              setSelectedKeys(null)
              setIndex(0)
              setFlipped(false)
            }}
          >
            Bộ Từ vựng ({vocabCounts.all})
          </Chip>
          <Chip
            active={deckKind === 'kanji'}
            onClick={() => {
              setDeckKind('kanji')
              setSelectedKeys(null)
              setIndex(0)
              setFlipped(false)
            }}
          >
            Bộ Kanji ({allKanjiItems.length})
          </Chip>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={selectedKeys ? 'primary' : 'default'}
            onClick={() => setPickerOpen((o) => !o)}
          >
            <ListChecks size={14} /> Chọn từ riêng {selectedKeys ? `(${cards.length}/${poolItems.length})` : ''}
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setFrontSide((s) => (s === 'jp' ? 'vi' : 'jp'))
              setFlipped(false)
            }}
            title="Đổi ngôn ngữ hiển thị ở mặt trước thẻ"
          >
            <ArrowLeftRight size={14} /> Mặt trước: {frontSide === 'jp' ? 'Tiếng Nhật' : 'Tiếng Việt'}
          </Button>
          <Button size="sm" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle size={14} /> Trộn thẻ
          </Button>
        </div>
      </div>

      {deckKind === 'vocab' && (
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `Tất cả (${vocabCounts.all})` },
              { id: 'noun', label: `Danh từ & Cụm (${vocabCounts.noun})` },
              { id: 'adj', label: `Tính từ (${vocabCounts.adj})` },
              { id: 'verb', label: `Động từ (${vocabCounts.verb})` },
            ] as const
          ).map((item) => (
            <Chip
              key={item.id}
              active={vocabFilter === item.id}
              onClick={() => {
                setVocabFilter(item.id)
                setSelectedKeys(null)
                setIndex(0)
                setFlipped(false)
              }}
              className="px-3 py-1 text-xs"
            >
              {item.label}
            </Chip>
          ))}
        </div>
      )}

      {pickerOpen && (
        <Card className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-extrabold text-ink">
              Chọn các thẻ muốn ôn ({activeSet.size}/{poolItems.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Button
                size="sm"
                onClick={() => {
                  setSelectedKeys(null)
                  setIndex(0)
                  setFlipped(false)
                }}
              >
                Chọn tất cả
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  setSelectedKeys([])
                  setIndex(0)
                  setFlipped(false)
                }}
              >
                Bỏ chọn hết
              </Button>
              <Button size="sm" variant="primary" onClick={() => setPickerOpen(false)}>
                Xong
              </Button>
            </div>
          </div>

          <div className="relative">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sub" />
            <input
              type="search"
              value={pickerQuery}
              onChange={(e) => setPickerQuery(e.target.value)}
              placeholder="Lọc nhanh từ hoặc nghĩa để tích chọn..."
              className="w-full rounded-xl border border-line bg-surface py-1.5 pl-8 pr-3 text-xs outline-none focus:border-accent"
            />
          </div>

          <div className="grid max-h-60 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
            {pickerFiltered.map((item) => {
              const checked = activeSet.has(item.key)
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => togglePickKey(item.key)}
                  className={cx(
                    'flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer',
                    checked
                      ? 'border-accent/50 bg-accent-soft/45 text-ink'
                      : 'border-line bg-surface text-sub hover:border-accent/30',
                  )}
                >
                  <span
                    className={cx(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                      checked ? 'border-accent bg-accent text-white' : 'border-line bg-surface',
                    )}
                  >
                    {checked && <Check size={11} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-ink">
                      <Jp text={item.front} />
                    </p>
                    <p className="truncate text-[11px] text-sub">{item.backTitle}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </Card>
      )}

      <div className="mx-auto max-w-xl space-y-4">
        <div className="flex items-center justify-between text-xs font-bold text-sub">
          <span>{cards.length > 0 ? `Thẻ ${safeIdx + 1} / ${cards.length}` : '0 thẻ được chọn'}</span>
          <span>Bấm thẻ để lật 3D · Mặt trước: {frontSide === 'jp' ? 'Tiếng Nhật' : 'Tiếng Việt'}</span>
        </div>
        <ProgressBar value={cards.length > 0 ? (safeIdx + 1) / cards.length : 0} />

        {!card ? (
          <Card className="space-y-3 p-8 text-center">
            <p className="text-sm font-semibold text-sub">Bạn chưa chọn thẻ nào để ôn.</p>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                setSelectedKeys(null)
                setIndex(0)
                setFlipped(false)
              }}
            >
              Chọn lại tất cả thẻ
            </Button>
          </Card>
        ) : (
          <div
            key={`${card.key}-${slideAnim.tick}`}
            className={cx(
              'quizlet-perspective',
              slideAnim.dir === 'next' && 'quizlet-slide-next',
              slideAnim.dir === 'prev' && 'quizlet-slide-prev',
            )}
          >
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  setFlipped((f) => !f)
                }
              }}
              className={cx('quizlet-card-inner', flipped && 'is-flipped')}
            >
              {/* Mặt trước */}
              <div className="quizlet-card-face quizlet-card-face-front items-center justify-center overflow-y-auto p-6 text-center sm:p-8">
                {frontSide === 'jp' ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {card.posLabel && (
                        <span className="rounded-full border border-line bg-muted/60 px-2.5 py-0.5 text-[11px] font-bold text-sub">
                          {card.posLabel}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-0.5 text-xs font-semibold text-sub">
                        <RotateCw size={11} /> Lật xem nghĩa
                      </span>
                    </div>
                    <p className={cx('font-black text-ink', deckKind === 'kanji' ? 'text-6xl' : 'text-3xl sm:text-4xl')}>
                      <Jp text={card.front} />
                    </p>
                    {card.subFront && <p className="font-mono text-sm text-sub">{card.subFront}</p>}
                    <div className="pt-1">
                      <SpeakButton text={card.audioText} className="h-10 w-10 bg-accent-soft text-accent" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {card.posLabel && (
                        <span className="rounded-full border border-line bg-muted/60 px-2.5 py-0.5 text-[11px] font-bold text-sub">
                          {card.posLabel}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-0.5 text-xs font-semibold text-sub">
                        <RotateCw size={11} /> Lật xem tiếng Nhật
                      </span>
                    </div>
                    <p className="text-2xl font-black text-ink sm:text-3xl">{card.backTitle}</p>
                    {card.exampleVi && (
                      <p className="mx-auto max-w-md rounded-xl bg-muted/50 px-3.5 py-2 text-xs text-sub">
                        Gợi ý: {card.exampleVi}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Mặt sau */}
              <div className="quizlet-card-face quizlet-card-face-back items-center justify-center overflow-y-auto p-6 text-center sm:p-8">
                {frontSide === 'jp' ? (
                  <div className="w-full space-y-3">
                    <p className="text-2xl font-extrabold text-accent">{card.backTitle}</p>
                    <p className="text-xs text-sub sm:text-sm">{card.backSub}</p>
                    {card.exampleJp && (
                      <div className="mx-auto max-w-md rounded-2xl bg-muted/50 p-3 text-left">
                        <div className="flex items-center gap-2">
                          <SpeakButton text={card.exampleJp} />
                          <p className="text-sm font-semibold text-ink">
                            <Jp text={card.exampleJp} />
                          </p>
                        </div>
                        {showRomaji && card.romaji && <p className="pl-10 font-mono text-xs text-sub">{card.romaji}</p>}
                        {card.exampleVi && <p className="pl-10 text-xs text-sub">{card.exampleVi}</p>}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full space-y-3">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <SpeakButton text={card.audioText} className="h-9 w-9 bg-accent-soft text-accent" />
                      <p className={cx('font-black text-accent', deckKind === 'kanji' ? 'text-5xl' : 'text-2xl sm:text-3xl')}>
                        <Jp text={card.front} />
                      </p>
                    </div>
                    {card.subFront && <p className="font-mono text-xs text-sub sm:text-sm">{card.subFront}</p>}
                    <p className="text-xs text-sub">{card.backSub}</p>
                    {card.exampleJp && (
                      <div className="mx-auto max-w-md rounded-2xl bg-muted/50 p-3 text-left">
                        <div className="flex items-center gap-2">
                          <SpeakButton text={card.exampleJp} />
                          <p className="text-sm font-semibold text-ink">
                            <Jp text={card.exampleJp} />
                          </p>
                        </div>
                        {showRomaji && card.romaji && <p className="pl-10 font-mono text-xs text-sub">{card.romaji}</p>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <Button size="sm" onClick={() => goStep('prev')} disabled={cards.length === 0}>
            <ChevronLeft size={16} /> Thẻ trước
          </Button>
          <Button size="sm" variant="primary" onClick={() => setFlipped((f) => !f)} disabled={!card}>
            <RotateCw size={15} /> Lật thẻ
          </Button>
          <Button size="sm" onClick={() => goStep('next')} disabled={cards.length === 0}>
            Thẻ sau <ChevronRight size={16} />
          </Button>
        </div>
      </div>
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
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Điểm ngữ pháp</p>
              <div className="mt-2 space-y-1.5">
                {unit.grammarPoints.map((gp) => (
                  <div key={gp.id} className="rounded-xl border border-line bg-muted/35 p-2.5 text-sm font-bold text-ink">
                    <Jp text={gp.title} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Từ vựng tiêu biểu</p>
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
  const [openRef, setOpenRef] = useState<{ unitId: string; tab: string } | null>(null)

  return (
    <div className="space-y-3">
      <p className="text-sm text-sub">
        Kiến thức Dekiru Bài 1–11 cũ được nhúng trực tiếp vào câu mới; bấm mở nhanh bài cũ khi cần tra lại.
      </p>

      {lesson.oldReferences.length === 0 ? (
        <Card className="space-y-3 p-5">
          <p className="text-sm font-semibold text-ink">
            Bài {lesson.meta.num} tập trung vào mẫu câu N4 thực tế — toàn bộ Dekiru Bài 1–11 cũ đã được lồng ghép xong ở Bài 1–3.
          </p>
          <p className="text-xs text-sub">
            Bạn vẫn có thể tra lại ngữ pháp hoặc từ vựng nền tảng Dekiru 1–11 bất kỳ lúc nào trong Kho ôn tập.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/review">
              <Button size="sm" variant="primary">
                <BookOpen size={14} /> Mở Kho Dekiru 1–11
              </Button>
            </Link>
            <Link to={roadmapLessonPath('l01', 'reference')}>
              <Button size="sm">Xem bảng tham chiếu ở Bài 1</Button>
            </Link>
          </div>
        </Card>
      ) : (
        lesson.oldReferences.map((r) => (
          <Card key={r.id} className="space-y-2.5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="rounded-full bg-warn-soft px-2.5 py-0.5 text-xs font-bold text-warn">{r.sourceLabel}</span>
                <h3 className="mt-1 text-base font-extrabold text-ink">{r.topic}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {r.dialogueId && (
                  <Link to={`${roadmapLessonPath(lesson.meta.id, 'dialogue')}?d=${r.dialogueId}`}>
                    <Button size="sm">Nghe hội thoại</Button>
                  </Link>
                )}
                <Button size="sm" variant="primary" onClick={() => setOpenRef({ unitId: r.sourceUnitId, tab: r.oldTargetTab })}>
                  <BookOpen size={14} /> Mở nhanh {r.sourceLabel}
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-muted/45 p-3">
              <SpeakButton text={r.newContextLine.jp} />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink"><Jp text={r.newContextLine.jp} /></p>
                {showRomaji && <p className="font-mono text-xs text-sub">{r.newContextLine.romaji}</p>}
                <p className="text-xs text-sub">{r.newContextLine.vi}</p>
              </div>
            </div>
          </Card>
        ))
      )}

      {openRef && <OldUnitQuickModal unitId={openRef.unitId} targetTab={openRef.tab} onClose={() => setOpenRef(null)} />}
    </div>
  )
}

export function PartSummary({ lesson }: { lesson: RoadmapLesson }) {
  const sets = useProgress((s) => s.sets)
  const visitedSections = ROADMAP_SECTIONS.filter((s) => sets[`${lesson.meta.id}:roadmap:${s.id}`])

  return (
    <div className="space-y-4">
      <Card className="border-ok/30 bg-ok-soft/30 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ok">
              <CheckCircle2 size={14} /> Đã lưu cục bộ (không chấm điểm)
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-ink">
              Kết thúc phiên · Bài {lesson.meta.num} ({visitedSections.length}/10 phần)
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={roadmapLessonPath(lesson.meta.id, 'flashcard')}>
              <Button size="sm" variant="primary">
                <Layers size={15} /> Ôn Flashcard
              </Button>
            </Link>
            <Link to="/review">
              <Button size="sm">Kho Dekiru 1–11</Button>
            </Link>
          </div>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-sub">10 phần của bài học</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {ROADMAP_SECTIONS.map((s) => {
            const done = !!sets[`${lesson.meta.id}:roadmap:${s.id}`]
            return (
              <Link
                key={s.id}
                to={roadmapLessonPath(lesson.meta.id, s.id)}
                className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm hover:border-accent/50"
              >
                <span className="font-semibold text-ink">{s.shortLabel}</span>
                <span className={cx('text-xs font-bold', done ? 'text-ok' : 'text-sub')}>{done ? 'Đã mở ✓' : 'Chưa mở'}</span>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

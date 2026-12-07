import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Repeat, Repeat1, SkipBack, SkipForward, Square } from 'lucide-react'
import { speak, stopSpeaking } from '../lib/speech'
import { useSettings } from '../store/settings'
import { SpeedControl } from './SpeedControl'
import { cx } from './ui'

export type LoopMode = 'off' | 'line' | 'all'
export type RolePlayMode = 'all' | 'A' | 'B'

export interface RoadmapPlayLine {
  id: string
  jp: string
  speaker?: 'A' | 'B'
  pauseAfterMs?: number
}

export interface RoadmapPlayer {
  cur: number | null
  pos: number
  paused: boolean
  active: boolean
  waitingRole: boolean
  loopMode: LoopMode
  cycleLoop: () => void
  playFrom: (i: number, single?: boolean) => void
  pause: () => void
  resume: () => void
  toggle: () => void
  stop: () => void
  prev: () => void
  next: () => void
  skipWait: () => void
}

export function useRoadmapPlayer(
  lines: readonly RoadmapPlayLine[],
  opts: { gapMs: number; roleMode?: RolePlayMode } = { gapMs: 500, roleMode: 'all' },
): RoadmapPlayer {
  const [cur, setCur] = useState<number | null>(null)
  const [pos, setPos] = useState(0)
  const [paused, setPaused] = useState(false)
  const [waitingRole, setWaitingRole] = useState(false)
  const [loopMode, setLoopMode] = useState<LoopMode>('off')
  const run = useRef(0)
  const skipWaitRef = useRef<(() => void) | null>(null)
  const latest = useRef({ lines, opts, cur, pos, loopMode })
  latest.current = { lines, opts, cur, pos, loopMode }

  useEffect(
    () => () => {
      run.current++
      skipWaitRef.current?.()
      stopSpeaking()
    },
    [],
  )

  const finish = () => {
    setCur(null)
    setPaused(false)
    setWaitingRole(false)
    setPos(0)
  }

  const sleep = (ms: number, my: number) =>
    new Promise<void>((resolve) => {
      if (ms <= 0 || run.current !== my) return resolve()
      const timer = setTimeout(() => {
        if (skipWaitRef.current === done) skipWaitRef.current = null
        resolve()
      }, ms)
      const done = () => {
        clearTimeout(timer)
        if (skipWaitRef.current === done) skipWaitRef.current = null
        resolve()
      }
      skipWaitRef.current = done
    })

  const playFrom = (from: number, single = false) => {
    const my = ++run.current
    skipWaitRef.current?.()
    stopSpeaking()
    setPaused(false)
    setWaitingRole(false)

    void (async () => {
      let i = Math.max(0, Math.min(from, latest.current.lines.length - 1))
      while (i < latest.current.lines.length) {
        const list = latest.current.lines
        if (run.current !== my || !list.length) return
        const item = list[i]!
        setCur(i)
        setPos(i)

        const rMode = latest.current.opts.roleMode ?? 'all'
        const isUserTurn = rMode !== 'all' && item.speaker === rMode && !single

        if (isUserTurn) {
          setWaitingRole(true)
          const estSpeakMs = Math.min(5500, Math.max(1800, item.jp.length * 110))
          await sleep(estSpeakMs + latest.current.opts.gapMs, my)
          setWaitingRole(false)
        } else {
          await speak(item.jp, { role: item.speaker ?? 'A', rate: useSettings.getState().rate })
        }

        if (run.current !== my) return

        const mode = latest.current.loopMode
        if (mode === 'line') {
          await sleep(Math.max(200, latest.current.opts.gapMs), my)
          continue
        }

        if (single) {
          finish()
          return
        }

        const nextIdx = i + 1 < list.length ? i + 1 : mode === 'all' ? 0 : -1
        if (nextIdx === -1) break
        const waitMs = Math.max(0, latest.current.opts.gapMs)
        if (waitMs > 0) await sleep(waitMs, my)
        i = nextIdx
      }
      if (run.current === my) finish()
    })()
  }

  const pause = () => {
    run.current++
    skipWaitRef.current?.()
    stopSpeaking()
    setCur(null)
    setWaitingRole(false)
    setPaused(true)
  }

  const stop = () => {
    run.current++
    skipWaitRef.current?.()
    stopSpeaking()
    setCur(null)
    setWaitingRole(false)
    setPaused(false)
    setPos(0)
  }

  const at = () => latest.current.cur ?? latest.current.pos
  const resume = () => playFrom(latest.current.pos)
  const cycleLoop = () => setLoopMode((m) => (m === 'off' ? 'line' : m === 'line' ? 'all' : 'off'))
  const skipWait = () => skipWaitRef.current?.()

  return {
    cur,
    pos,
    paused,
    active: cur !== null || paused,
    waitingRole,
    loopMode,
    cycleLoop,
    playFrom,
    pause,
    resume,
    toggle: () => (latest.current.cur !== null ? pause() : paused ? resume() : playFrom(0)),
    stop,
    prev: () => playFrom(Math.max(0, at() - 1)),
    next: () => playFrom(Math.min(lines.length - 1, at() + 1)),
    skipWait,
  }
}

const iconBtn = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-sub shadow-xs transition hover:bg-muted hover:text-ink cursor-pointer disabled:opacity-40'

export function RoadmapPlayerBar({
  p,
  gapMs,
  onGapChange,
  startLabel = 'Phát cả đoạn',
}: {
  p: RoadmapPlayer
  gapMs: number
  onGapChange: (ms: number) => void
  startLabel?: string
}) {
  const { rate, set } = useSettings()
  const playing = p.cur !== null
  const loopLabel = p.loopMode === 'line' ? 'Lặp 1 câu' : p.loopMode === 'all' ? 'Lặp cả đoạn' : 'Không lặp'

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-muted/40 p-3.5">
      <div className="flex flex-wrap items-center gap-2">
        {p.active && (
          <button type="button" className={iconBtn} onClick={p.prev} title="Câu trước" aria-label="Câu trước">
            <SkipBack size={18} />
          </button>
        )}
        <button
          type="button"
          onClick={p.toggle}
          className={cx(
            'flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold shadow-xs transition cursor-pointer',
            playing ? 'border border-line bg-surface text-ink hover:bg-muted' : 'bg-accent text-white hover:brightness-110',
          )}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? 'Tạm dừng' : p.paused ? 'Tiếp tục' : startLabel}
        </button>
        <button
          type="button"
          onClick={p.cycleLoop}
          title={loopLabel}
          className={cx(
            'flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition cursor-pointer',
            p.loopMode !== 'off' ? 'border-accent/50 bg-accent-soft text-accent' : 'border-line bg-surface text-sub hover:text-ink',
          )}
        >
          {p.loopMode === 'line' ? <Repeat1 size={16} /> : <Repeat size={16} />}
          <span>{loopLabel}</span>
        </button>
        {p.waitingRole && (
          <button
            type="button"
            onClick={p.skipWait}
            className="h-10 rounded-xl bg-ok px-3.5 text-xs font-bold text-white shadow-xs transition hover:brightness-110 cursor-pointer"
          >
            Xong lượt mình → Tiếp
          </button>
        )}
        {p.active && (
          <>
            <button type="button" className={iconBtn} onClick={p.next} title="Câu sau" aria-label="Câu sau">
              <SkipForward size={18} />
            </button>
            <button type="button" className={cx(iconBtn, 'text-bad hover:text-bad')} onClick={p.stop} title="Dừng hẳn" aria-label="Dừng hẳn">
              <Square size={15} />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SpeedControl rate={rate} onChange={(r) => set({ rate: r })} compact />
        <label className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-sub">
          <span>Ngắt câu:</span>
          <select
            value={gapMs}
            onChange={(e) => onGapChange(Number(e.target.value))}
            className="bg-transparent font-bold text-ink outline-none cursor-pointer"
            aria-label="Khoảng ngắt giữa các câu"
          >
            <option value={0}>0 ms (Liên tục)</option>
            <option value={300}>300 ms (Nhanh)</option>
            <option value={600}>600 ms (Chuẩn)</option>
            <option value={1000}>1000 ms (Chậm)</option>
            <option value={1500}>1500 ms (Nhại theo)</option>
            <option value={2000}>2000 ms (Tự phản xạ)</option>
          </select>
        </label>
      </div>
    </div>
  )
}

import type { MasteryStatus } from '../types'
import { MASTERY_LABELS, useProgress } from '../store/progress'
import { cx } from './ui'

const ORDER: readonly MasteryStatus[] = ['unlearned', 'learning', 'remembered', 'usable']

const STYLES: Record<MasteryStatus, { active: string; badge: string }> = {
  unlearned: {
    active: 'border-bad/50 bg-bad-soft text-bad font-bold',
    badge: 'bg-bad-soft text-bad border-bad/30',
  },
  learning: {
    active: 'border-warn/50 bg-warn-soft text-warn font-bold',
    badge: 'bg-warn-soft text-warn border-warn/30',
  },
  remembered: {
    active: 'border-accent/50 bg-accent-soft text-accent font-bold',
    badge: 'bg-accent-soft text-accent border-accent/30',
  },
  usable: {
    active: 'border-ok/50 bg-ok-soft text-ok font-bold',
    badge: 'bg-ok-soft text-ok border-ok/30',
  },
}

export function MasteryBadge({ status }: { status: MasteryStatus }) {
  return (
    <span className={cx('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold', STYLES[status].badge)}>
      {MASTERY_LABELS[status]}
    </span>
  )
}

export function MasteryPicker({ itemKey, compact = false }: { itemKey: string; compact?: boolean }) {
  const status = useProgress((s) => s.mastery?.[itemKey] ?? 'unlearned')
  const setMastery = useProgress((s) => s.setMastery)

  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Trạng thái ghi nhớ">
      {ORDER.map((st) => {
        const active = status === st
        return (
          <button
            key={st}
            type="button"
            aria-pressed={active}
            onClick={() => setMastery(itemKey, st)}
            className={cx(
              'rounded-full border transition cursor-pointer',
              compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs sm:text-sm',
              active ? STYLES[st].active : 'border-line bg-surface text-sub hover:bg-muted hover:text-ink',
            )}
          >
            {MASTERY_LABELS[st]}
          </button>
        )
      })}
    </div>
  )
}

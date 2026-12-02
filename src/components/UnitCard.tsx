import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { unitLabel } from '../lib/data'
import { useUnitProgress } from '../lib/progressInfo'
import type { UnitMeta } from '../types'
import { Jp } from './Jp'
import { ProgressBar, cx } from './ui'

export function UnitCard({ u, current }: { u: UnitMeta; current: boolean }) {
  const { ratio } = useUnitProgress(u.id)
  const status = ratio >= 0.85 ? 'done' : ratio > 0 || current ? 'doing' : 'todo'
  return (
    <Link to={`/u/${u.id}`}>
      <div
        className={cx(
          'h-full rounded-2xl border bg-surface p-5 sm:p-6 transition-all hover:-translate-y-1 hover:shadow-lg',
          status === 'done' && 'border-ok/60',
          status === 'doing' && 'border-2 border-accent shadow-sm',
          status === 'todo' && 'border-line',
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-accent uppercase tracking-wider">{unitLabel(u)}</span>
          <span
            className={cx(
              'rounded-full px-2.5 py-1 text-xs font-bold',
              status === 'done' && 'bg-ok-soft text-ok',
              status === 'doing' && 'bg-accent-soft text-accent',
              status === 'todo' && 'bg-muted text-sub',
            )}
          >
            {status === 'done' ? (
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} /> Hoàn thành
              </span>
            ) : status === 'doing' ? (
              'Đang học'
            ) : (
              'Chưa học'
            )}
          </span>
        </div>
        <p className="mt-2.5 text-xl sm:text-2xl font-bold leading-snug">
          <Jp text={u.title} />
        </p>
        <p className="mt-1 text-base text-sub">{u.subtitle}</p>
        <ProgressBar value={ratio} className="mt-4 h-2.5" />
      </div>
    </Link>
  )
}

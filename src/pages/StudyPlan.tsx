import { useMemo, useState, type ComponentType } from 'react'
import { CalendarDays, CheckCircle2, Clock3, Headphones, Layers, MessageCircle, Target, type LucideProps } from 'lucide-react'
import { DAILY_BLOCKS, STUDY_PLAN, getWeekPlan, type StudyBlockKind } from '../lib/studyPlan'
import { Button, Card, Chip, cx } from '../components/ui'

const BLOCK_STYLES: Record<StudyBlockKind, string> = {
  new: 'border-accent/30 bg-accent-soft/40',
  listening: 'border-indigo-300/70 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/20',
  speaking: 'border-emerald-300/70 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20',
  review: 'border-amber-300/70 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/20',
  light: 'border-sky-300/70 bg-sky-50/70 dark:border-sky-800 dark:bg-sky-950/20',
}

const BLOCK_ICONS: Record<StudyBlockKind, ComponentType<LucideProps>> = {
  new: Target,
  listening: Headphones,
  speaking: MessageCircle,
  review: Layers,
  light: Clock3,
}

export function StudyPlan() {
  const [week, setWeek] = useState(1)
  const [day, setDay] = useState(1)
  const plan = getWeekPlan(week)
  const selectedDay = plan.days[day - 1] ?? plan.days[0]!
  const totalDays = STUDY_PLAN.length * 7
  const progress = useMemo(() => ((week - 1) * 7 + day) / totalDays, [week, day, totalDays])
  const totalMinutes = DAILY_BLOCKS.reduce((sum, b) => sum + b.minutes, 0)

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-accent/25 bg-gradient-to-br from-accent-soft via-surface to-cta/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <CalendarDays size={14} /> Lộ trình nước rút sang Nhật 01/2027
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              6 giờ/ngày · 7 ngày/tuần (42 giờ/tuần)
            </h1>
            <p className="mt-2 max-w-3xl text-base font-medium leading-relaxed text-sub sm:text-lg">
              Chia thành 5 phiên tập trung ({totalMinutes} phút/ngày, không học liên tục). Thứ 2–Thứ 7 tiến độ chính; Chủ nhật là ngày củng cố nhẹ hơn.
            </p>
          </div>
          <div className="min-w-48 rounded-2xl border border-line bg-surface/80 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-sub">Tiến độ kế hoạch</p>
            <p className="mt-1 text-3xl font-extrabold text-accent">
              Tuần {week}/{STUDY_PLAN.length}
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-accent" style={{ width: `${progress * 100}%` }} />
            </div>
            <p className="mt-2 text-xs font-semibold text-sub">
              {plan.dateRange} · {selectedDay.dayLabel}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Card className="h-fit p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-sub">
            <Target size={17} className="text-accent" /> Chọn tuần học
          </div>
          <div className="space-y-1.5">
            {STUDY_PLAN.map((item) => (
              <button
                key={item.week}
                type="button"
                onClick={() => {
                  setWeek(item.week)
                  setDay(1)
                }}
                className={cx(
                  'w-full rounded-xl px-3 py-2.5 text-left transition cursor-pointer',
                  week === item.week ? 'bg-accent text-white' : 'text-ink hover:bg-muted',
                )}
              >
                <span className="block text-[11px] font-bold opacity-75">
                  TUẦN {item.week} · {item.dateRange}
                </span>
                <span className="font-semibold">{item.title}</span>
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-accent">
                  Tuần {week} · {plan.focus}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-ink">{plan.title}</h2>
                <p className="mt-1 text-sub">Đầu ra: {plan.outcome}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {plan.days.map((d) => (
                  <Chip key={d.day} active={day === d.day} onClick={() => setDay(d.day)} className="px-3 py-1.5 text-xs">
                    {d.dayLabel}
                  </Chip>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold uppercase tracking-wider text-accent">{selectedDay.dayLabel}</p>
                  {selectedDay.isLightConsolidation && (
                    <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-bold text-ok">
                      Ngày củng cố nhẹ
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-extrabold text-ink">{selectedDay.title}</h2>
              </div>
              <Button size="sm" variant="ok">
                <CheckCircle2 size={15} /> Nhịp 5 phiên = 6 giờ
              </Button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DAILY_BLOCKS.map((block) => {
                const Icon = BLOCK_ICONS[block.kind]
                return (
                  <div key={block.session} className={cx('rounded-2xl border p-4', BLOCK_STYLES[block.kind])}>
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-surface/80 p-2 text-accent">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-sub">{block.durationLabel}</p>
                        <h3 className="mt-1 font-bold text-ink">{block.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-sub">{block.detail}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Card className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-amber-600">Tham chiếu học lại hôm nay</p>
              <p className="mt-1 text-base font-semibold text-ink">{selectedDay.review}</p>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-accent">Kiến thức chính</p>
              <p className="mt-1 text-base font-semibold text-ink">{selectedDay.newLesson}</p>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">Shadowing & Hội thoại</p>
              <p className="mt-1 text-base font-semibold text-ink">{selectedDay.conversation}</p>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-violet-600">Chốt phiên</p>
              <p className="mt-1 text-base font-semibold text-ink">{selectedDay.checkpoint}</p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

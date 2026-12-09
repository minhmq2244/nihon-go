import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, ClipboardCheck, Headphones, Repeat, Target } from 'lucide-react'
import { unitLabel, useIndex, useRoadmapCurriculum } from '../lib/data'
import { ROADMAP_SECTIONS, normalizeRoadmapSection, roadmapLessonPath } from '../lib/roadmapLesson'
import { streakOf, today, useProgress } from '../store/progress'
import { useSettings } from '../store/settings'
import { Card, Loading, ProgressBar, cx } from '../components/ui'

function GoalRing({ value, goal }: { value: number; goal: number }) {
  const r = 35
  const c = 2 * Math.PI * r
  const p = Math.min(1, value / goal)
  return (
    <svg viewBox="0 0 84 84" className="h-28 w-28">
      <circle cx="42" cy="42" r={r} fill="none" stroke="var(--c-muted)" strokeWidth="7" />
      <circle
        cx="42"
        cy="42"
        r={r}
        fill="none"
        stroke={p >= 1 ? 'var(--c-ok)' : 'var(--c-accent)'}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${c * p} ${c}`}
        transform="rotate(-90 42 42)"
      />
      <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--c-ink)">
        {value}/{goal}
      </text>
    </svg>
  )
}

export function Home() {
  const { data: index } = useIndex()
  const { data: curriculum } = useRoadmapCurriculum()
  const { sets, tests, days, lessonLastSection } = useProgress()
  const goal = useSettings((s) => s.dailyGoal)
  if (!index || !curriculum) return <Loading />

  const currentLesson = curriculum.lessons.find((l) => l.ready) ?? curriculum.lessons[0]!
  const lastSecId = normalizeRoadmapSection(lessonLastSection?.[currentLesson.id])
  const lastSecDef = ROADMAP_SECTIONS.find((s) => s.id === lastSecId) ?? ROADMAP_SECTIONS[0]!
  const touchedSections = ROADMAP_SECTIONS.filter((s) => sets[`${currentLesson.id}:roadmap:${s.id}`]).length

  const streak = streakOf(days)
  const todayCount = days[today()] ?? 0
  const recent = Object.entries(tests)
    .flatMap(([id, list]) => list.map((t) => ({ id, ...t })))
    .sort((a, b) => b.at - a.at)[0]
  const recentName = recent
    ? (() => {
        const u = index.units.find((x) => x.id === recent.id.split(':')[0])
        return u ? `Kiểm tra cuối ${unitLabel(u)}` : (index.exams.find((e) => e.id === recent.id)?.title ?? recent.id)
      })()
    : null

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Chào bạn 👋{' '}
            <span lang="ja" className="text-xl sm:text-2xl font-bold text-accent">
              今日も がんばりましょう！
            </span>
          </h1>
          <p className="mt-1 text-base text-sub font-medium">
            {streak ? `Chuỗi ${streak} ngày liên tiếp · nhịp 6 giờ/ngày 🔥` : 'Mục tiêu sang Nhật 01/2027 · Bắt đầu Bài 1 Trường học hôm nay.'}
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-3">
        <Link to={roadmapLessonPath(currentLesson.id, lastSecId)} className="md:col-span-2">
          <div className="h-full rounded-3xl bg-gradient-to-r from-accent via-accent to-accent/90 p-6 sm:p-8 text-white shadow-lg transition-all hover:shadow-xl hover:brightness-105 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {touchedSections > 0 ? 'Tiếp tục bài học' : 'Bắt đầu bài học'}
                </span>
                <span className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/90">
                  Phần {lastSecDef.num}/10 · {lastSecDef.label}
                </span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug tracking-tight">
                Bài {currentLesson.num} · {currentLesson.title}
              </h2>
              <p className="mt-1.5 text-base text-white/90 font-medium">{currentLesson.subtitle}</p>
            </div>
            <div className="mt-6">
              <div className="h-2.5 overflow-hidden rounded-full bg-white/25">
                <div className="h-full rounded-full bg-cta transition-all" style={{ width: `${Math.round((touchedSections / 10) * 100)}%` }} />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-base font-bold text-on-cta shadow-md">
                  {touchedSections > 0 ? 'Học tiếp Bài 1' : 'Vào học Bài 1'} <ArrowRight size={18} />
                </span>
                <span className="text-xs font-semibold text-white/80">~{currentLesson.estimatedSessions} phiên</span>
              </div>
            </div>
          </div>
        </Link>
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <p className="flex items-center gap-2 text-base font-bold text-sub">
            <Target size={18} className="text-accent" /> Hoạt động hôm nay
          </p>
          <div className="my-3">
            <GoalRing value={todayCount} goal={goal} />
          </div>
          <p className="text-sm font-medium text-sub">
            {todayCount >= goal ? '🎉 Đã đạt mục tiêu hôm nay!' : `Còn ${goal - todayCount} lượt ôn nữa`}
          </p>
        </Card>
      </div>

      <Link to="/study-plan" className="group block">
        <Card className="border-accent/30 bg-gradient-to-r from-accent-soft/70 via-surface to-cta/10 p-5 transition hover:border-accent hover:shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-accent p-2.5 text-white">
                <CalendarDays size={22} />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Nhịp 6 giờ/ngày · 7 ngày/tuần</span>
                <h2 className="mt-0.5 text-lg font-extrabold text-ink sm:text-xl">Lộ trình Trường học → Konbini → N4 ({curriculum.targetArrival})</h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-cta px-4 py-2 text-sm font-bold text-on-cta">
              Mở lịch học <ArrowRight size={16} />
            </span>
          </div>
        </Card>
      </Link>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/review" className="group">
          <Card className="h-full p-5 transition-all border-accent/35 hover:border-accent hover:shadow-md flex flex-col justify-between space-y-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                <Repeat size={14} /> Tham chiếu cũ
              </span>
              <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-accent">Kho Dekiru Bài 1–11</h3>
              <p className="mt-1 text-sm text-sub">Tra cứu nhanh kiến thức cũ và ôn SRS.</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-accent">
              Mở kho tham chiếu <ArrowRight size={14} />
            </span>
          </Card>
        </Link>

        <Link to="/learning-path/l01/dialogue" className="group">
          <Card className="h-full p-5 transition-all border-line hover:border-accent hover:shadow-md flex flex-col justify-between space-y-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sub">
                <BookOpen size={14} /> Trường học
              </span>
              <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-accent">6 Hội thoại Bài 1</h3>
              <p className="mt-1 text-sm text-sub">Nhập vai 2 nhân vật, ~15 lượt/đoạn.</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-sub group-hover:text-accent">
              Vào hội thoại <ArrowRight size={14} />
            </span>
          </Card>
        </Link>

        <Link to="/passive-listening" className="group">
          <Card className="h-full p-5 transition-all border-emerald-500/30 hover:border-emerald-500 hover:shadow-md flex flex-col justify-between space-y-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Headphones size={14} /> Nghe thụ động
              </span>
              <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-emerald-600">Nghe liên tục (Passive)</h3>
              <p className="mt-1 text-sm text-sub">Phát hội thoại kèm lời đồng bộ và hẹn giờ.</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Bật nghe ngay <ArrowRight size={14} />
            </span>
          </Card>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/units">
          <Card className="h-full p-5 transition-all hover:border-accent hover:shadow-md">
            <p className="flex items-center gap-2 text-base font-bold text-accent">
              <BookOpen size={20} /> Tiến độ Bài 1
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">{touchedSections}/10 phần</p>
            <ProgressBar value={touchedSections / 10} className="mt-2.5 h-2" />
          </Card>
        </Link>
        <Link to="/exams">
          <Card className="h-full p-5 transition-all hover:border-violet hover:shadow-md">
            <p className="flex items-center gap-2 text-base font-bold text-violet">
              <ClipboardCheck size={20} /> Kiểm tra N4 tham khảo
            </p>
            {recent ? (
              <>
                <p className="mt-2 text-3xl font-extrabold text-ink">
                  {recent.correct}/{recent.total}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-sub">{recentName}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-sub">Mở kho đề JLPT N4 khi cần kiểm tra sức bền.</p>
            )}
          </Card>
        </Link>
      </div>

      <Card className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">Lộ trình 11 bài (A · B · C)</h3>
          <Link to="/units" className="text-sm font-semibold text-accent hover:underline">
            Xem tất cả →
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {curriculum.lessons.map((l) => {
            const current = l.id === currentLesson.id
            return (
              <Link
                key={l.id}
                to={roadmapLessonPath(l.id, 'overview')}
                className={cx(
                  'flex h-15 w-15 shrink-0 flex-col items-center justify-center rounded-2xl border-2 transition-all hover:scale-105 shadow-xs',
                  current
                    ? 'border-accent bg-accent text-white shadow-md'
                    : l.ready
                      ? 'border-ok bg-ok-soft text-ok font-bold'
                      : 'border-line bg-surface text-sub hover:border-accent/40 hover:text-ink',
                )}
                title={`Bài ${l.num}: ${l.title}`}
              >
                <span className="text-[10px] font-semibold opacity-85 uppercase">Bài</span>
                <span className="text-lg font-extrabold leading-none">{l.num}</span>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

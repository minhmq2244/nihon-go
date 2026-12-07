import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, ClipboardCheck, Headphones, Repeat, Target } from 'lucide-react'
import { unitLabel, useIndex, useRoadmapCurriculum } from '../lib/data'
import { ROADMAP_SECTIONS, normalizeRoadmapSection, roadmapLessonPath } from '../lib/roadmapLesson'
import { needsReviewKeys, streakOf, today, useProgress } from '../store/progress'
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
  const { sets, tests, days, mastery, lessonLastSection } = useProgress()
  const goal = useSettings((s) => s.dailyGoal)
  if (!index || !curriculum) return <Loading />

  const currentLesson = curriculum.lessons.find((l) => l.ready) ?? curriculum.lessons[0]!
  const lastSecId = normalizeRoadmapSection(lessonLastSection?.[currentLesson.id])
  const lastSecDef = ROADMAP_SECTIONS.find((s) => s.id === lastSecId) ?? ROADMAP_SECTIONS[0]!
  const touchedSections = ROADMAP_SECTIONS.filter((s) => sets[`${currentLesson.id}:roadmap:${s.id}`]).length

  const needReviewCount = needsReviewKeys(mastery).length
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
          <p className="mt-1.5 text-base sm:text-lg text-sub font-medium">
            {streak ? `Bạn đã học ${streak} ngày liên tiếp — giữ vững nhịp 6 giờ/ngày nhé! 🔥` : 'Mục tiêu sang Nhật 01/2027 · Bắt đầu Bài 1 Trường học hôm nay.'}
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-3">
        <Link to={roadmapLessonPath(currentLesson.id, lastSecId)} className="md:col-span-2">
          <div className="h-full rounded-3xl bg-gradient-to-r from-accent via-accent to-accent/90 p-6 sm:p-8 text-white shadow-lg transition-all hover:shadow-xl hover:brightness-105 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {touchedSections > 0 ? 'Tiếp tục lộ trình mới' : 'Bắt đầu lộ trình mới'}
                </span>
                <span className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/90">
                  Phần {lastSecDef.num}/10 · {lastSecDef.label}
                </span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug tracking-tight">
                Bài {currentLesson.num} · {currentLesson.title}
              </h2>
              <p className="mt-1.5 text-base sm:text-lg text-white/90 font-medium">{currentLesson.subtitle}</p>
            </div>
            <div className="mt-6">
              <div className="h-2.5 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-cta transition-all"
                  style={{ width: `${Math.round((touchedSections / 10) * 100)}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-base font-bold text-on-cta shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform">
                  {touchedSections > 0 ? 'Học tiếp Bài 1' : 'Vào học Bài 1 (10 phần)'} <ArrowRight size={18} />
                </span>
                <span className="text-xs font-semibold text-white/80">~{currentLesson.estimatedSessions} phiên học</span>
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
          <p className="text-base font-medium text-sub">
            {todayCount >= goal ? '🎉 Đã đạt mục tiêu hôm nay!' : `Còn ${goal - todayCount} lượt ghi nhớ nữa`}
          </p>
        </Card>
      </div>

      <Link to="/study-plan" className="group block">
        <Card className="border-accent/30 bg-gradient-to-r from-accent-soft/70 via-surface to-cta/10 p-5 transition hover:border-accent hover:shadow-md sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-accent p-2.5 text-white">
                <CalendarDays size={22} />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Nhịp 6 giờ/ngày · 7 ngày/tuần</span>
                <h2 className="mt-1 text-xl font-extrabold text-ink">Trường học → Konbini → Củng cố N4 (mốc {curriculum.targetArrival})</h2>
                <p className="mt-1 text-sm font-medium text-sub">5 phiên mỗi ngày: 90’ Mới + 90’ Nghe + 90’ Shadowing/Hội thoại + 60’ Flashcard/Tham chiếu + 30’ Ôn nhẹ.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-cta px-4 py-2.5 text-sm font-bold text-on-cta">
              Mở lịch 6h/ngày <ArrowRight size={16} />
            </span>
          </div>
        </Card>
      </Link>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/review" className="group">
          <Card className="h-full p-5 sm:p-6 transition-all border-accent/35 bg-gradient-to-br from-accent-soft/60 via-surface to-surface hover:border-accent hover:shadow-md flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                <Repeat size={14} /> Cần học lại & Tham chiếu cũ
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-accent transition">
                Danh sách 4 trạng thái & Dekiru 1–11
              </h3>
              <p className="text-sm text-sub">
                Ôn các mục Chưa nhớ / Đang học và tra nhanh kho Dekiru Bài 1–11.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-accent">
              Mở ôn tập ({needReviewCount}) <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Card>
        </Link>

        <Link to="/learning-path/l01/dialogue" className="group">
          <Card className="h-full p-5 sm:p-6 transition-all border-line hover:border-accent hover:shadow-md flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sub">
                <BookOpen size={14} /> Ưu tiên 1 · Trường học
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-accent transition">
                6 Hội thoại nhập vai Bài 1
              </h3>
              <p className="text-sm text-sub">
                Gặp thầy cô, bạn cùng lớp, hỏi phòng, giờ học, hỏi lại và xin phép (~15 lượt/đoạn).
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-sub group-hover:text-accent">
              Vào hội thoại <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Card>
        </Link>

        <Link to="/passive-listening" className="group">
          <Card className="h-full p-5 sm:p-6 transition-all border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-surface to-surface hover:border-emerald-500 hover:shadow-md flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Headphones size={14} /> Nghe thụ động
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-emerald-600 transition">
                Nghe thụ động (Passive Listening)
              </h3>
              <p className="text-sm text-sub">
                Nghe liên tục các bài hội thoại đời sống kèm lời đồng bộ và hẹn giờ tắt.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Bật nghe ngay <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Card>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/learning-path/l01/summary">
          <Card className="h-full p-5 sm:p-6 transition-all hover:border-warn hover:shadow-md">
            <p className="flex items-center gap-2 text-base font-bold text-warn">
              <Repeat size={20} /> Mục cần học lại
            </p>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-ink">{needReviewCount}</p>
            <p className="mt-1 text-[15px] font-medium text-sub">mục ở mức Chưa nhớ / Đang học</p>
          </Card>
        </Link>
        <Link to="/units">
          <Card className="h-full p-5 sm:p-6 transition-all hover:border-accent hover:shadow-md">
            <p className="flex items-center gap-2 text-base font-bold text-accent">
              <BookOpen size={20} /> Tiến độ Bài 1
            </p>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-ink">{touchedSections}/10 phần</p>
            <ProgressBar value={touchedSections / 10} className="mt-2.5 h-2.5" />
          </Card>
        </Link>
        <Link to="/exams">
          <Card className="h-full p-5 sm:p-6 transition-all hover:border-violet hover:shadow-md">
            <p className="flex items-center gap-2 text-base font-bold text-violet">
              <ClipboardCheck size={20} /> Kiểm tra N4 tham khảo
            </p>
            {recent ? (
              <>
                <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-ink">
                  {recent.correct}/{recent.total}
                </p>
                <p className="mt-1 truncate text-[15px] font-medium text-sub">{recentName}</p>
              </>
            ) : (
              <p className="mt-2 text-base text-sub">Mở kho đề JLPT N4 khi cần kiểm tra sức bền.</p>
            )}
          </Card>
        </Link>
      </div>

      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">Lộ trình 11 bài giao tiếp (A · B · C)</h3>
          <Link to="/units" className="text-sm font-semibold text-accent hover:underline">
            Xem chi tiết lộ trình →
          </Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1">
          {curriculum.lessons.map((l) => {
            const current = l.id === currentLesson.id
            return (
              <Link
                key={l.id}
                to={roadmapLessonPath(l.id, 'overview')}
                className={cx(
                  'flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 shadow-xs',
                  current
                    ? 'border-accent bg-accent text-white shadow-md'
                    : l.ready
                      ? 'border-ok bg-ok-soft text-ok font-bold'
                      : 'border-line bg-surface text-sub hover:border-accent/40 hover:text-ink',
                )}
                title={`Bài ${l.num}: ${l.title}`}
              >
                <span className="text-[11px] font-semibold opacity-85 uppercase tracking-wide">Bài</span>
                <span className="text-lg font-extrabold leading-none mt-0.5">{l.num}</span>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

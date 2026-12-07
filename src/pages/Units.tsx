import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock, Layers, Repeat } from 'lucide-react'
import { useRoadmapCurriculum } from '../lib/data'
import { roadmapLessonPath } from '../lib/roadmapLesson'
import { useProgress } from '../store/progress'
import { Button, Card, Loading, ProgressBar, cx } from '../components/ui'

export function Units() {
  const { data: curriculum, error } = useRoadmapCurriculum()
  const sets = useProgress((s) => s.sets)
  const lastSection = useProgress((s) => s.lessonLastSection ?? {})

  if (error) return <p className="text-bad">{error}</p>
  if (!curriculum) return <Loading />

  const stages = [
    { id: 'A' as const, badge: 'Ưu tiên 1 · Trường học', title: 'Giai đoạn A · Giao tiếp ở trường tiếng Nhật', desc: 'Chào thầy cô, làm quen bạn cùng lớp, hỏi phòng/lịch học, hỏi lại, nộp bài và xin phép. Gom trọn 11 bài Dekiru cũ vào 3 bài đầu.' },
    { id: 'B' as const, badge: 'Ưu tiên 2 · Konbini', title: 'Giai đoạn B · Konbini & Mua sắm', desc: 'Tìm hàng, hỏi giá, phản xạ câu hỏi quầy thu ngân (túi, đũa, hâm nóng, thanh toán) và các dịch vụ gửi hàng/đổi trả.' },
    { id: 'C' as const, badge: 'Củng cố N4 -> N3', title: 'Giai đoạn C · Củng cố N4 & Đời sống thực tế', desc: 'Tàu điện, nhà ở/rác, bệnh viện, làm thêm baito và tổng hợp phản xạ N4 làm nền sang N3.' },
  ]

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-6 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-9">
        <div className="absolute -right-10 -top-16 text-[12rem] font-black leading-none text-accent/[0.045]" lang="ja">道</div>
        <div className="relative max-w-3xl">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-accent">
            Lộ trình độc lập · Mục tiêu sang Nhật {curriculum.targetArrival}
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl">Trường học → Konbini → N4</h1>
          <p className="mt-3 text-base leading-relaxed text-sub sm:text-lg">
            Lộ trình mới bắt đầu lại từ Bài 1, tách biệt khỏi thứ tự Dekiru cũ. Toàn bộ kiến thức Dekiru Bài 1–11 được gom vào khu <strong>Tham chiếu học lại</strong> của 3 bài đầu tiên.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-sub">
            <span className="rounded-lg bg-muted px-3 py-1.5">{curriculum.lessons.length} bài · 3 giai đoạn</span>
            <span className="rounded-lg bg-muted px-3 py-1.5">Nhịp {curriculum.dailyHours} giờ/ngày · {curriculum.daysPerWeek} ngày/tuần</span>
            <span className="rounded-lg bg-muted px-3 py-1.5">Kana mặc định · Romaji hỗ trợ</span>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Danh sách bài học</p>
          <h2 className="mt-1 text-2xl font-black text-ink">11 bài giao tiếp theo thứ tự ưu tiên</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/study-plan">
            <Button size="sm">
              <Clock size={15} /> Lịch 6h/ngày
            </Button>
          </Link>
          <Link to="/review?tab=lessons">
            <Button size="sm">
              <Repeat size={15} /> Kho Tham chiếu Dekiru 1–11
            </Button>
          </Link>
        </div>
      </div>

      {stages.map((st) => {
        const list = curriculum.lessons.filter((l) => l.stage === st.id)
        return (
          <section key={st.id} className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">{st.badge}</p>
                <h2 className="mt-1 text-xl font-black text-ink sm:text-2xl">{st.title}</h2>
                <p className="mt-1 text-sm text-sub">{st.desc}</p>
              </div>
              <span className="text-sm font-semibold text-sub">{list.length} bài</span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((lesson) => {
                const touchedCount = Object.keys(sets).filter((k) => k.startsWith(`${lesson.id}:roadmap:`)).length
                const target = roadmapLessonPath(lesson.id, (lastSection[lesson.id] as 'overview') || 'overview')
                return (
                  <Card
                    key={lesson.id}
                    className={cx(
                      'flex flex-col justify-between p-5 transition',
                      lesson.ready ? 'border-accent/45 bg-accent-soft/20 shadow-md' : 'opacity-90',
                    )}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className={cx('rounded-xl px-3 py-1 text-xs font-black', lesson.ready ? 'bg-accent text-white' : 'bg-muted text-sub')}>
                          Bài {lesson.num}
                        </span>
                        <span className="text-xs font-semibold text-sub">~{lesson.estimatedSessions} phiên</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-extrabold text-ink">{lesson.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-sub">{lesson.subtitle}</p>
                      </div>

                      <div className="space-y-1 text-xs text-sub">
                        {lesson.grammarFocus.slice(0, 2).map((gf) => (
                          <p key={gf} className="truncate">
                            • {gf}
                          </p>
                        ))}
                      </div>

                      {lesson.dekiruRefs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {lesson.dekiruRefs.map((r) => (
                            <span key={r.unitId} className="rounded-md bg-warn-soft px-2 py-0.5 text-[11px] font-bold text-warn">
                              {r.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 space-y-3 border-t border-line/60 pt-4">
                      {lesson.ready ? (
                        <>
                          <ProgressBar value={touchedCount / 10} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-sub">
                            <span>Đã mở {touchedCount}/10 phần</span>
                            <span className="font-bold text-ok">Sẵn sàng học</span>
                          </div>
                          <Link to={target} className="block">
                            <Button variant="primary" className="w-full">
                              <BookOpen size={16} /> Vào học Bài {lesson.num} (10 phần) <ArrowRight size={15} />
                            </Button>
                          </Link>
                        </>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-sub">
                            <Layers size={14} /> Khung lộ trình (chờ sau Bài 1 mẫu)
                          </span>
                          <Link to={roadmapLessonPath(lesson.id, 'overview')} className="text-xs font-bold text-accent hover:underline">
                            Xem khung →
                          </Link>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

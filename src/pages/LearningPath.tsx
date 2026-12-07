import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, CheckCircle2, MessageCircle, Repeat, Target } from 'lucide-react'
import { useRoadmapCurriculum } from '../lib/data'
import { roadmapLessonPath } from '../lib/roadmapLesson'
import { useProgress } from '../store/progress'
import { Card, Loading, ProgressBar, cx } from '../components/ui'

export function LearningPath() {
  const { data: curriculum, error } = useRoadmapCurriculum()
  const sets = useProgress((s) => s.sets)
  if (error) return <p className="text-bad">{error}</p>
  if (!curriculum) return <Loading />

  const stageDefs = [
    {
      id: 'A' as const,
      title: 'Giai đoạn A · Trường tiếng Nhật (Bài 1–3)',
      subtitle: 'Chào hỏi giáo viên, bạn cùng lớp, phòng học, lịch học, hỏi lại, xin phép, nộp bài và gom đủ 11 bài Dekiru cũ.',
      outcome: 'Giao tiếp trôi chảy các tình huống lớp học và kích hoạt lại toàn bộ nền tảng Bài 1–11 cũ.',
      priority: true,
    },
    {
      id: 'B' as const,
      title: 'Giai đoạn B · Konbini & Mua sắm (Bài 4–6)',
      subtitle: 'Hỏi hàng, giá cả, phản xạ câu hỏi quầy thu ngân (túi, hâm nóng, đũa thìa, thanh toán) và dịch vụ cửa hàng tiện lợi.',
      outcome: 'Nghe hiểu kính ngữ dịch vụ nhanh ở konbini và xử lý khi nghe chưa kịp.',
      priority: true,
    },
    {
      id: 'C' as const,
      title: 'Giai đoạn C · Củng cố N4 & Đời sống (Bài 7–11)',
      subtitle: 'Tàu điện, nhà ở/rác, bệnh viện, làm thêm baito và tổng hợp N4 làm bước đệm sang N3.',
      outcome: 'Phủ trọn kiến thức JLPT N4 qua tình huống giao tiếp đời sống thực tế.',
      priority: false,
    },
  ]

  const l01Touched = Object.keys(sets).filter((k) => k.startsWith('l01:roadmap:')).length

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-6 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-9">
        <div className="absolute -right-12 -top-20 text-[14rem] font-black leading-none text-accent/[0.045]" lang="ja">道</div>
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-accent">
            <Target size={14} /> Lộ trình giao tiếp mới · Mốc {curriculum.targetArrival}
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl">Trường học → Konbini → N4</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-sub sm:text-lg">
            Mỗi bài là một vòng học hoàn chỉnh 10 phần: Tình huống, Từ vựng, Kanji, Ngữ pháp & Động từ trọn cụm, Nghe đa lượt, Hội thoại nhập vai, Shadowing, Flashcard 4 trạng thái và Tham chiếu học lại.
          </p>
        </div>
      </section>

      <Card className="border-accent/35 bg-accent-soft/35 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-accent p-2.5 text-white">
              <MessageCircle size={20} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Bài học đang mở · Mẫu chuẩn</p>
              <h2 className="mt-1 text-2xl font-black text-ink">Bài 1: Ngày đầu ở trường tiếng Nhật</h2>
              <p className="mt-1 text-sm text-sub">Đã hoàn thiện đủ 10 phần · 6 hội thoại (~15 lượt) · Đã xem {l01Touched}/10 phần.</p>
            </div>
          </div>
          <Link
            to={roadmapLessonPath('l01', 'overview')}
            className="inline-flex items-center gap-2 rounded-xl bg-cta px-4 py-2.5 text-sm font-bold text-on-cta shadow-sm transition hover:-translate-y-0.5"
          >
            Vào học Bài 1 <ArrowRight size={16} />
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {stageDefs.map((st, idx) => {
          const lessons = curriculum.lessons.filter((l) => l.stage === st.id)
          const totalSessions = lessons.reduce((sum, l) => sum + l.estimatedSessions, 0)
          const readyCount = lessons.filter((l) => l.ready).length
          return (
            <Card key={st.id} className={cx('flex flex-col justify-between p-5 sm:p-6', st.priority && 'border-accent/30')}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">Chặng {idx + 1}</span>
                  <span className="text-xs font-semibold text-sub">~{totalSessions} phiên</span>
                </div>
                <h2 className="text-xl font-extrabold text-ink">{st.title}</h2>
                <p className="text-sm leading-relaxed text-sub">{st.subtitle}</p>
                <p className="text-sm font-semibold text-ink">Đầu ra: {st.outcome}</p>
                <ProgressBar value={readyCount / Math.max(1, lessons.length)} className="h-2" />
                <div className="space-y-1.5 pt-1">
                  {lessons.map((l) => (
                    <Link
                      key={l.id}
                      to={roadmapLessonPath(l.id, 'overview')}
                      className="flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-sm hover:border-accent/50"
                    >
                      <span className="truncate font-semibold text-ink">
                        Bài {l.num}: {l.title}
                      </span>
                      <span className={cx('shrink-0 text-xs font-bold', l.ready ? 'text-ok' : 'text-sub')}>
                        {l.ready ? 'Học ngay' : `~${l.estimatedSessions}p`}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 shrink-0 text-accent" size={20} />
            <div>
              <h2 className="font-bold text-ink">Nhịp học 6 giờ/ngày · 7 ngày/tuần</h2>
              <p className="mt-1 text-sm text-sub">
                Chia 5 phiên rõ ràng: 90’ kiến thức mới + 90’ nghe + 90’ shadowing & hội thoại + 60’ flashcard & tham chiếu cũ + 30’ ôn nhẹ.
              </p>
              <Link to="/study-plan" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">
                Xem lịch học chi tiết <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-start gap-3">
            <Repeat className="mt-0.5 shrink-0 text-warn" size={20} />
            <div>
              <h2 className="font-bold text-ink">Tham chiếu Dekiru Bài 1–11 cũ</h2>
              <p className="mt-1 text-sm text-sub">
                Toàn bộ 11 bài cũ được gom vào Bài 1–3 trong ngữ cảnh giao tiếp mới, không bắt làm bài kiểm tra lý thuyết lại từ đầu.
              </p>
              <Link to="/review" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">
                Mở Danh sách cần học lại & Kho cũ <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 shrink-0 text-ok" size={20} />
          <p className="text-sm leading-relaxed text-sub">
            Mọi bài học mới đều không chấm điểm và tự lưu phần đang xem + trạng thái 4 mức (`Chưa nhớ / Đang học / Đã nhớ / Có thể sử dụng`) trực tiếp vào trình duyệt của bạn.
          </p>
        </div>
      </Card>
    </div>
  )
}

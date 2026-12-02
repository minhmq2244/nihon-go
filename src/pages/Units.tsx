import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardCheck, Repeat } from 'lucide-react'
import { VOL_NAMES, sortMainUnits, useIndex } from '../lib/data'
import { useProgress } from '../store/progress'
import { Html } from '../components/Jp'
import { UnitCard } from '../components/UnitCard'
import { Button, Card, Loading } from '../components/ui'

export function Units() {
  const { data: index } = useIndex()
  const lastId = useProgress((s) => s.lastPlace?.unitId)
  const [overview, setOverview] = useState(false)
  if (!index) return <Loading />

  const exam = index.exams.find((e) => e.vol === 4)
  const mainUnits = sortMainUnits(index.units.filter((u) => u.vol === 4))

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">Học theo bài</h1>
          <p className="mt-2 text-base sm:text-lg text-sub font-medium">
            Giáo trình sau Bài 11 theo các tình huống đời sống tại Nhật. Mỗi bài gồm đầy đủ lý thuyết, từ vựng, Kanji, ngữ pháp, viết, đọc, nghe, hội thoại và kiểm tra.
          </p>
        </div>
        <Link to="/review">
          <Button size="sm" variant="default">
            <Repeat size={15} /> Cần ôn lại Bài 1–11?
          </Button>
        </Link>
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-ink">{VOL_NAMES[4]}</h2>
          <div className="flex gap-2.5">
            <Button size="sm" onClick={() => setOverview(!overview)}>
              {overview ? 'Ẩn' : 'Xem'} bảng phủ kiến thức
            </Button>
            {exam && (
              <Link to={`/exams/${exam.id}`}>
                <Button size="sm" variant="primary">
                  <ClipboardCheck size={16} /> Đề tổng hợp · {exam.questionCount} câu
                </Button>
              </Link>
            )}
          </div>
        </div>
        {overview && (
          <Card className="mb-5 p-6">
            <Html html={index.overview.vol4Html} />
          </Card>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mainUnits.map((u) => (
            <UnitCard key={u.id} u={u} current={u.id === lastId} />
          ))}
        </div>
      </section>
    </div>
  )
}

import { describe, expect, it } from 'vitest'
import curriculumJson from '../../content/roadmap/curriculum.json'
import l01Json from '../../content/roadmap/l01.json'
import l02Json from '../../content/roadmap/l02.json'
import l03Json from '../../content/roadmap/l03.json'
import l04Json from '../../content/roadmap/l04.json'
import l05Json from '../../content/roadmap/l05.json'
import l06Json from '../../content/roadmap/l06.json'
import l07Json from '../../content/roadmap/l07.json'
import l08Json from '../../content/roadmap/l08.json'
import l09Json from '../../content/roadmap/l09.json'
import l10Json from '../../content/roadmap/l10.json'
import l11Json from '../../content/roadmap/l11.json'
import type { RoadmapCurriculum, RoadmapLesson } from '../types'

const curriculum = curriculumJson as RoadmapCurriculum
const lessons: RoadmapLesson[] = [
  l01Json as RoadmapLesson,
  l02Json as RoadmapLesson,
  l03Json as RoadmapLesson,
  l04Json as RoadmapLesson,
  l05Json as RoadmapLesson,
  l06Json as RoadmapLesson,
  l07Json as RoadmapLesson,
  l08Json as RoadmapLesson,
  l09Json as RoadmapLesson,
  l10Json as RoadmapLesson,
  l11Json as RoadmapLesson,
]

describe('All 11 roadmap lessons (l01..l11)', () => {
  it('marks all 11 lessons ready in curriculum.json and matches lesson files 1:1', () => {
    expect(curriculum.lessons).toHaveLength(11)
    curriculum.lessons.forEach((meta, idx) => {
      expect(meta.ready).toBe(true)
      const lesson = lessons[idx]
      expect(lesson.meta.id).toBe(meta.id)
      expect(lesson.meta.num).toBe(meta.num)
      expect(lesson.meta.ready).toBe(true)
      expect(lesson.meta.title).toBe(meta.title)
    })
  })

  it('has complete vocab, kanji, grammarGroups, verbs, listeningTracks, 6 dialogues x 14-16 turns, and shadowing for every lesson', () => {
    for (const lesson of lessons) {
      expect(lesson.vocab.length).toBeGreaterThanOrEqual(45)
      expect(lesson.kanji.length).toBeGreaterThanOrEqual(20)
      expect(lesson.grammarGroups.length).toBeGreaterThanOrEqual(4)

      const totalVerbs = lesson.grammarGroups.reduce((sum, g) => sum + (g.verbs?.length ?? 0), 0)
      expect(totalVerbs).toBeGreaterThanOrEqual(14)

      expect(lesson.listeningTracks.length).toBeGreaterThanOrEqual(6)
      const totalListeningLines = lesson.listeningTracks.reduce((sum, t) => sum + t.lines.length, 0)
      expect(totalListeningLines).toBeGreaterThanOrEqual(30)

      expect(lesson.dialogueMap).toHaveLength(6)
      expect(lesson.dialogues).toHaveLength(6)

      const lineIndex = new Set<string>()
      lesson.dialogues.forEach((d, idx) => {
        expect(d.id).toBe(lesson.dialogueMap[idx].id)
        expect(d.lines.length).toBeGreaterThanOrEqual(14)
        expect(d.lines.length).toBeLessThanOrEqual(16)
        expect(d.roleLabels.A.length).toBeGreaterThan(0)
        expect(d.roleLabels.B.length).toBeGreaterThan(0)
        for (const ln of d.lines) {
          expect(ln.speaker === 'A' || ln.speaker === 'B').toBe(true)
          expect(ln.jp.length).toBeGreaterThan(0)
          expect(ln.romaji.length).toBeGreaterThan(0)
          expect(ln.vi.length).toBeGreaterThan(0)
          lineIndex.add(`${d.id}:${ln.id}`)
        }
      })

      for (const v of lesson.vocab) {
        expect(v.pos).toBeTruthy()
        expect(v.posCategory === 'noun' || v.posCategory === 'adj' || v.posCategory === 'verb').toBe(true)
        if (v.dialogueRef) {
          expect(lineIndex.has(`${v.dialogueRef.dialogueId}:${v.dialogueRef.lineId}`)).toBe(true)
        }
      }

      const adjCount = lesson.vocab.filter((v) => v.posCategory === 'adj').length
      expect(adjCount).toBeGreaterThanOrEqual(10)

      for (const grp of lesson.grammarGroups) {
        for (const vb of grp.verbs ?? []) {
          expect(vb.structure).toBeTruthy()
          expect(vb.structureHint).toBeTruthy()
          expect(vb.structureNote).toBeTruthy()
          expect((vb.buildSteps ?? []).length).toBeGreaterThanOrEqual(2)
          for (const pt of vb.particles) {
            expect(pt.snippetJp).toBeTruthy()
          }
        }
      }

      expect(lesson.shadowing.learnSteps).toHaveLength(4)
      expect(lesson.shadowing.challenges.length).toBeGreaterThanOrEqual(6)
      for (const ch of lesson.shadowing.challenges) {
        const slotCount = ch.slots.length
        expect(slotCount).toBeGreaterThan(0)
        expect(ch.baseJp.match(/\[[^\]]+\]/g) ?? []).toHaveLength(slotCount)
        expect(ch.baseRomaji.match(/\[[^\]]+\]/g) ?? []).toHaveLength(slotCount)
        expect(ch.baseVi.match(/\[[^\]]+\]/g) ?? []).toHaveLength(slotCount)
      }
    }
  })

  it('embeds all 11 Dekiru foundation units (b01..b11) across Bài 1–3', () => {
    const covered = new Set<string>()
    for (const lesson of lessons.slice(0, 3)) {
      expect(lesson.oldReferences.length).toBeGreaterThanOrEqual(4)
      for (const ref of lesson.oldReferences) {
        covered.add(ref.sourceUnitId)
        expect(ref.newContextLine.jp.length).toBeGreaterThan(0)
      }
    }
    for (let i = 1; i <= 11; i++) {
      expect(covered.has(`b${String(i).padStart(2, '0')}`)).toBe(true)
    }
  })
})

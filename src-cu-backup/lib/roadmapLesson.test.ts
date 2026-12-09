import { describe, expect, it } from 'vitest'
import curriculumJson from '../../content/roadmap/curriculum.json'
import l01Json from '../../content/roadmap/l01.json'
import type { RoadmapCurriculum, RoadmapLesson } from '../types'
import { needsReviewKeys, useProgress } from '../store/progress'
import { ROADMAP_SECTIONS, collectLessonMastery, masteryKey, normalizeRoadmapSection, roadmapLessonPath } from './roadmapLesson'

const curriculum = curriculumJson as unknown as RoadmapCurriculum
const l01 = l01Json as unknown as RoadmapLesson

describe('new communication roadmap & Bai 1 content', () => {
  it('orders stages A (school) -> B (konbini) -> C (N4) starting from Lesson 1 and covers all 11 Dekiru units in Lessons 1-3', () => {
    expect(curriculum.lessons[0]?.id).toBe('l01')
    expect(curriculum.lessons[0]?.num).toBe(1)
    expect(curriculum.lessons[0]?.stage).toBe('A')
    expect(curriculum.lessons[0]?.ready).toBe(true)

    const coveredOldUnits = new Set(curriculum.lessons.slice(0, 3).flatMap((l) => l.dekiruRefs.map((r) => r.unitId)))
    for (let i = 1; i <= 11; i++) {
      const id = `b${String(i).padStart(2, '0')}`
      expect(coveredOldUnits.has(id)).toBe(true)
    }
    expect(curriculum.lessons.slice(3).every((l) => l.dekiruRefs.length === 0)).toBe(true)
  })

  it('defines the 10 standard sections and stable route helpers', () => {
    expect(ROADMAP_SECTIONS).toHaveLength(10)
    expect(ROADMAP_SECTIONS.map((s) => s.id)).toEqual([
      'overview',
      'vocab',
      'kanji',
      'grammar',
      'listening',
      'dialogue',
      'shadowing',
      'flashcard',
      'reference',
      'summary',
    ])
    expect(roadmapLessonPath('l01', 'dialogue')).toBe('/learning-path/l01/dialogue')
    expect(normalizeRoadmapSection('foundation-review')).toBe('reference')
    expect(normalizeRoadmapSection('unknown')).toBe('overview')
  })

  it('provides 6 school dialogues in Bai 1 with 2 roles, ~15 lines, pause timings and valid translations', () => {
    expect(l01.dialogues).toHaveLength(6)
    for (const d of l01.dialogues) {
      expect(d.lines.length).toBeGreaterThanOrEqual(14)
      expect(d.lines.length).toBeLessThanOrEqual(16)
      expect(d.durationSecHint).toBeGreaterThanOrEqual(30)
      expect(d.durationSecHint).toBeLessThanOrEqual(60)
      const speakers = new Set(d.lines.map((l) => l.speaker))
      expect(speakers.has('A')).toBe(true)
      expect(speakers.has('B')).toBe(true)
      for (const line of d.lines) {
        expect(line.jp.trim().length).toBeGreaterThan(0)
        expect(line.romaji.trim().length).toBeGreaterThan(0)
        expect(line.vi.trim().length).toBeGreaterThan(0)
        expect(line.pauseAfterMs).toBeGreaterThan(0)
      }
    }
  })

  it('links every vocab dialogueRef to an existing dialogue and line in Bai 1', () => {
    const lineIndex = new Map<string, Set<string>>()
    for (const d of l01.dialogues) {
      lineIndex.set(d.id, new Set(d.lines.map((l) => l.id)))
    }
    for (const v of l01.vocab) {
      expect(v.example.jp).toBeTruthy()
      expect(v.example.romaji).toBeTruthy()
      expect(v.example.vi).toBeTruthy()
      if (v.dialogueRef) {
        expect(lineIndex.get(v.dialogueRef.dialogueId)?.has(v.dialogueRef.lineId)).toBe(true)
      }
    }
  })

  it('keeps full school vocab, kanji, grammar groups, verbs, listening tracks and shadowing challenges', () => {
    expect(l01.vocab.length).toBeGreaterThanOrEqual(55)
    expect(l01.kanji.length).toBeGreaterThanOrEqual(24)
    expect(l01.grammarGroups.length).toBeGreaterThanOrEqual(5)
    const verbs = l01.grammarGroups.flatMap((g) => g.verbs ?? [])
    expect(verbs.length).toBeGreaterThanOrEqual(20)
    for (const vb of verbs) {
      expect(vb.particles.length).toBeGreaterThanOrEqual(1)
      expect(vb.fullExample.jp).toBeTruthy()
      expect(vb.fullExample.vi).toBeTruthy()
    }
    expect(l01.listeningTracks.length).toBeGreaterThanOrEqual(7)
    expect(l01.listeningTracks.reduce((sum, t) => sum + t.lines.length, 0)).toBeGreaterThanOrEqual(35)
    expect(l01.shadowing.learnSteps).toHaveLength(4)
    expect(l01.shadowing.challenges.length).toBeGreaterThanOrEqual(7)
    expect(l01.oldReferences.map((r) => r.sourceUnitId)).toEqual(['b01', 'b02', 'b03', 'b07', 'b10'])
  })

  it('tracks 4 mastery states and computes the needs-review list', () => {
    useProgress.getState().reset()
    const k1 = masteryKey('l01', 'vocab', l01.vocab[0]!.id)
    const k2 = masteryKey('l01', 'vocab', l01.vocab[1]!.id)
    useProgress.getState().setMastery(k1, 'usable')
    useProgress.getState().setMastery(k2, 'learning')

    const { mastery } = useProgress.getState()
    expect(mastery?.[k1]).toBe('usable')
    expect(needsReviewKeys(mastery, 'l01')).toEqual([{ key: k2, status: 'learning' }])

    const summary = collectLessonMastery(l01, mastery)
    expect(summary.counts.usable).toBe(1)
    expect(summary.counts.learning).toBe(1)
    expect(summary.needsReview.some((x) => x.key === k1)).toBe(false)
    expect(summary.needsReview.some((x) => x.key === k2)).toBe(true)
  })
})

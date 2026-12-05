import { describe, expect, it } from 'vitest'
import {
  B01_LESSON_SECTIONS,
  b01LessonPath,
  b01ProgressKey,
  lessonSectionProgress,
  type B01LessonSectionId,
} from './learningLesson'

describe('Bài 1 learning lesson manifest', () => {
  it('keeps the free-navigation lesson sections in learning order', () => {
    expect(B01_LESSON_SECTIONS.map((section) => section.id)).toEqual([
      'overview',
      'vocab',
      'kanji',
      'grammar',
      'dialogue',
      'shadowing',
      'reading',
      'foundation-review',
      'final-review',
    ])
    expect(B01_LESSON_SECTIONS.every((section) => section.href.startsWith('/learning-path/b01/'))).toBe(true)
  })

  it('creates stable, namespaced paths and progress keys', () => {
    expect(b01LessonPath()).toBe('/learning-path/b01/overview')
    expect(b01LessonPath('shadowing')).toBe('/learning-path/b01/shadowing')
    expect(b01ProgressKey('grammar')).toBe('b01:learning-path:grammar')
    expect(b01ProgressKey('final-review')).toBe('b01:learning-path:final-review')
    expect(new Set(B01_LESSON_SECTIONS.map((section) => section.progressKey)).size).toBe(B01_LESSON_SECTIONS.length)
  })

  it('does not invent an older unit for Bài 1 foundation review', () => {
    const foundation = B01_LESSON_SECTIONS.find((section) => section.id === 'foundation-review')
    expect(foundation?.kind).toBe('foundation-review')
    expect(foundation?.priorUnitId).toBeUndefined()
    expect(foundation?.honestFallback).toBe(true)
  })

  it('calculates section progress from marks and sets without requiring a gate', () => {
    const id: B01LessonSectionId = 'shadowing'
    expect(lessonSectionProgress(id, { marks: {}, sets: {} })).toEqual({ done: 0, total: 1, ratio: 0 })
    expect(lessonSectionProgress(id, { marks: {}, sets: { [b01ProgressKey(id)]: { last: { correct: 1, total: 1, at: 1 }, best: 1 } } })).toEqual({ done: 1, total: 1, ratio: 1 })
  })
})

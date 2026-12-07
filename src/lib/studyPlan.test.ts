import { describe, expect, it } from 'vitest'
import { DAILY_BLOCKS, STUDY_PLAN, getWeekPlan } from './studyPlan'

describe('accelerated N4 study plan (6h/day, 7 days/week)', () => {
  it('contains five sprint weeks with seven study days each and light Sunday consolidation', () => {
    expect(STUDY_PLAN).toHaveLength(5)
    expect(STUDY_PLAN.every((week) => week.days.length === 7)).toBe(true)
    expect(STUDY_PLAN.every((week) => week.days[6]?.isLightConsolidation === true)).toBe(true)
  })

  it('keeps the requested progression from school to konbini and N4 mastery', () => {
    expect(getWeekPlan(1).title).toContain('Trường học')
    expect(getWeekPlan(2).focus).toContain('Konbini')
    expect(getWeekPlan(3).title).toContain('Konbini')
    expect(getWeekPlan(5).focus).toContain('N4')
  })

  it('splits each day into 5 focused sessions totaling 360 minutes (6 hours)', () => {
    expect(DAILY_BLOCKS).toHaveLength(5)
    expect(DAILY_BLOCKS.map((b) => b.minutes)).toEqual([90, 90, 90, 60, 30])
    expect(DAILY_BLOCKS.reduce((sum, b) => sum + b.minutes, 0)).toBe(360)
  })
})

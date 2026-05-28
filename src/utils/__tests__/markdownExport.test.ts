import { afterEach, describe, expect, it, vi } from 'vitest'
import { markdownExport } from '../markdownExport'
import type { ParsedMeeting } from '../../types'

const result: ParsedMeeting = {
  executiveSummary: ['Launch plan reviewed.'],
  actionItems: ['Mina will publish the recap.'],
  decisions: ['Approved the beta launch date.'],
  risks: [],
  followUpQuestions: ['Who owns support coverage?'],
}

describe('markdownExport', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('creates a timestamped report with all sections', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 4, 18, 21, 45))

    const exportResult = markdownExport(result)

    expect(exportResult.filename).toBe('meeting-analysis-2026-05-18_21-45.md')
    expect(exportResult.content).toContain('# Meeting Analysis Report')
    expect(exportResult.content).toContain('## Executive Summary')
    expect(exportResult.content).toContain('\n\n## Decisions Made\n')
    expect(exportResult.content).toContain('- Mina will publish the recap.')
    expect(exportResult.content).toContain('\n\n## Risks & Issues\n\n- None detected.')
    expect(exportResult.content).toContain('- Who owns support coverage?')
  })
})

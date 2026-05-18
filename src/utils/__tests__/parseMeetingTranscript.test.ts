import { describe, expect, it } from 'vitest'
import { SAMPLE_TRANSCRIPT } from '../../components/SampleTranscriptButton'
import { parseMeetingTranscript } from '../parseMeetingTranscript'

describe('parseMeetingTranscript', () => {
  it('extracts the key sections from the sample transcript', () => {
    const result = parseMeetingTranscript(SAMPLE_TRANSCRIPT)

    expect(result.executiveSummary[0]).toContain('discussion points')
    expect(result.actionItems).toEqual(
      expect.arrayContaining([
        'Sarah needs to send the recap by Friday.',
        'Mike will prepare the backend API task list.',
        'Lena should finalize the design system tokens.',
      ]),
    )
    expect(result.decisions).toEqual(
      expect.arrayContaining([
        'Sarah: Good. The decision is confirmed: dashboard export is a Q3 priority. I will send a recap to the team by Friday.',
        'Sarah: Yes, both formats. Agreed.',
      ]),
    )
    expect(result.risks).toEqual(
      expect.arrayContaining([
        'Mike: One concern: the analytics backend is currently blocked by a pending migration.',
        'Lena raised a concern about missing icon assets — that could delay the final mockups.',
      ]),
    )
    expect(result.followUpQuestions).toEqual([
      'Tom: Will the export support PDF and CSV?',
      'Is there anything else we should resolve today?',
      'Should we schedule a sync next Tuesday to review progress?',
    ])
  })

  it('does not treat follow-up questions as action items', () => {
    const result = parseMeetingTranscript('Sam will send notes tomorrow.\nWill the export support PDF?')

    expect(result.actionItems).toEqual(['Sam will send notes tomorrow.'])
    expect(result.followUpQuestions).toEqual(['Will the export support PDF?'])
  })

  it('returns deterministic fallback copy for empty content', () => {
    const result = parseMeetingTranscript('')

    expect(result.executiveSummary).toEqual([
      'The transcript was returned as empty content; no meaningful summary could be generated.',
    ])
    expect(result.actionItems).toEqual([])
    expect(result.decisions).toEqual([])
    expect(result.risks).toEqual([])
    expect(result.followUpQuestions).toEqual([])
  })
})


import type { ParsedMeeting } from '../types'

const ACTION_ITEM_KEYWORDS = [
  /\bneed to\b/i,
  /\bwill\b/i,
  /\bfollow.?up\b/i,
  /\bassign\b/i,
  /\bcomplete\b/i,
  /\bshould\b/i,
  /\bmust\b/i,
  /\btodo\b/i,
  /\btake care of\b/i,
]

const DECISION_KEYWORDS = [
  /\bdecided\b/i,
  /\bapproved\b/i,
  /\bagreed\b/i,
  /\bconfirmed\b/i,
  /\bresolved\b/i,
  /\bsettled\b/i,
]

const RISK_KEYWORDS = [
  /\bproblem\b/i,
  /\bconcern\b/i,
  /\bdelay\b/i,
  /\bblocked\b/i,
  /\bunclear\b/i,
  /\brisk\b/i,
  /\bissue\b/i,
  /\bchallenge\b/i,
  /\bobstacle\b/i,
  /\bmissing\b/i,
  /\boverdue\b/i,
]

function extractSentences(paragraph: string): string[] {
  return paragraph
    .split(/\n+/)
    .map(line => line.trim())
    .filter(line => line.length > 0)
}

function matchesKeyword(line: string, patterns: RegExp[]): boolean {
  return patterns.some(pattern => pattern.test(line))
}

function sentenceContainsPersonName(sentence: string): boolean {
  return /\b[A-Z][a-z]+\b/.test(sentence) && /\b(will|should|must|needs? to)\b/i.test(sentence)
}

function extractFromSentences(sentences: string[], patterns: RegExp[]): string[] {
  return sentences
    .filter(sentence => matchesKeyword(sentence, patterns))
}

function extractActionItems(sentences: string[]): string[] {
  return sentences
    .filter(sentence => matchesKeyword(sentence, ACTION_ITEM_KEYWORDS) || sentenceContainsPersonName(sentence))
    .filter(sentence => !sentence.trimEnd().endsWith('?'))
}

export function parseMeetingTranscript(raw: string): ParsedMeeting {
  const sentences = extractSentences(raw)

  const wordCount = raw.trim().split(/\s+/).length
  const firstLines = sentences.slice(0, Math.max(3, Math.min(5, Math.floor(sentences.length * 0.2))))

  let executiveSummary: string[] = []
  if (wordCount > 100) {
    executiveSummary = firstLines.length > 0
      ? [
          `This meeting consisted of ${sentences.length} discussion points across ${Math.max(1, Math.floor(wordCount / 150))} agenda item(s).`,
          ...firstLines.slice(1, 4),
        ]
      : [`The transcript was returned as empty content; no meaningful summary could be generated.`]
  } else {
    executiveSummary = sentences.length > 0
      ? [`Brief meeting captured without enough content for a structured summary.`, ...sentences.slice(0, 3)]
      : [`The transcript was returned as empty content; no meaningful summary could be generated.`]
  }

  const actionItems = extractActionItems(sentences)
    .slice(0, 10)

  const decisions = extractFromSentences(sentences, DECISION_KEYWORDS)
    .slice(0, 10)

  const risks = extractFromSentences(sentences, RISK_KEYWORDS)
    .slice(0, 10)

  const followUpQuestions = sentences
    .filter(line => line.trimEnd().endsWith('?'))
    .slice(0, 10)

  return { executiveSummary, actionItems, decisions, risks, followUpQuestions }
}

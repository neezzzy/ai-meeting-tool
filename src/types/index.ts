export interface ParsedMeeting {
  executiveSummary: string[]
  actionItems: string[]
  decisions: string[]
  risks: string[]
  followUpQuestions: string[]
}

export interface MarkdownExportProps {
  result: ParsedMeeting
  transcript: string
}

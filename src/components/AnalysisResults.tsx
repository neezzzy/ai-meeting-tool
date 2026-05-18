import type { ParsedMeeting } from '../types'
import {
  FileText,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  ClipboardList,
} from 'lucide-react'

interface AnalysisResultsProps {
  result: ParsedMeeting
}

const EMPTY_MESSAGE = 'None detected. Expand the transcript or reload a sample to see more results.'

interface SectionProps {
  icon: React.ReactNode
  title: string
  items: string[]
  emptyMessage: string
  colorClass: string
}

function Section({ icon, title, items, emptyMessage, colorClass }: SectionProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" aria-labelledby={title.replace(/\s+/g, '-').toLowerCase()}>
      <div className={`flex items-center gap-2.5 px-4 py-3 border-b border-slate-100 ${colorClass}`}>
        <span className="shrink-0" aria-hidden="true">{icon}</span>
        <h2 id={title.replace(/\s+/g, '-').toLowerCase()} className="text-sm font-semibold text-slate-800 leading-tight">
          {title}
        </h2>
      </div>
      <ul className="px-4 py-3 space-y-2" aria-label={`${title} list`}>
        {items.length > 0 ? (
          items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
              <span className={`mt-1.5 shrink-0 h-1.5 w-1.5 rounded-full ${colorClass.replace('bg-', 'bg-').replace('50', '500')}`} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))
        ) : (
          <li className="text-sm italic text-slate-400">{emptyMessage}</li>
        )}
      </ul>
    </section>
  )
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  return (
    <div className="space-y-4" role="region" aria-label="Meeting analysis results">
      <Section
        icon={<FileText className="w-4 h-4" />}
        title="Executive Summary"
        items={result.executiveSummary}
        emptyMessage={EMPTY_MESSAGE}
        colorClass="bg-slate-50"
      />
      <Section
        icon={<ClipboardList className="w-4 h-4" />}
        title="Action Items"
        items={result.actionItems}
        emptyMessage={EMPTY_MESSAGE}
        colorClass="bg-indigo-50"
      />
      <Section
        icon={<CheckCircle className="w-4 h-4" />}
        title="Decisions Made"
        items={result.decisions}
        emptyMessage={EMPTY_MESSAGE}
        colorClass="bg-emerald-50"
      />
      <Section
        icon={<AlertTriangle className="w-4 h-4" />}
        title="Risks &amp; Issues"
        items={result.risks}
        emptyMessage={EMPTY_MESSAGE}
        colorClass="bg-amber-50"
      />
      <Section
        icon={<HelpCircle className="w-4 h-4" />}
        title="Follow-Up Questions"
        items={result.followUpQuestions}
        emptyMessage={EMPTY_MESSAGE}
        colorClass="bg-violet-50"
      />
    </div>
  )
}

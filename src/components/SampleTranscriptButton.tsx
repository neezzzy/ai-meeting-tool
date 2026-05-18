import type { MouseEventHandler } from 'react'
import { FileText } from 'lucide-react'

interface SampleTranscriptButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
}

const SAMPLE_TRANSCRIPT = `Product Strategy Meeting Notes
Date: 2025-05-15
Attendees: Sarah (PM), Mike (Eng), Lena (Design), Tom (Sales)

Sarah: Let's kick off. Q3 priorities first. We need to launch the dashboard export feature by end of July.
Mike: That is doable, but I need the final designs by June 10th. We will need to assign one backend dev to the API work.
Lena: I'll have the wireframes ready by May 25th and the full designs by June 5th.
Tom: Sales already has three clients asking for this. This is a problem that needs resolving quickly.

Sarah: Good. The decision is confirmed: dashboard export is a Q3 priority. I will send a recap to the team by Friday.
Mike: One concern: the analytics backend is currently blocked by a pending migration.
Lena: The risk we should watch out for is brand consistency — without final styles it might look incomplete.
Tom: Will the export support PDF and CSV?
Sarah: Yes, both formats. Agreed.

Action items:
Sarah needs to send the recap by Friday.
Mike will prepare the backend API task list.
Lena should finalize the design system tokens.
Tom will follow up with the three interested clients.
The team must align on the export format requirements by June 1st.

Is there anything else we should resolve today?
Lena raised a concern about missing icon assets — that could delay the final mockups.
Mike said he will confirm Jira tickets this week.
Should we schedule a sync next Tuesday to review progress?`

export default function SampleTranscriptButton({ onClick, disabled = false }: SampleTranscriptButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Load sample transcript for demo"
      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
      Load Sample
    </button>
  )
}

export { SAMPLE_TRANSCRIPT }

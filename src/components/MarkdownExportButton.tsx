import type { MouseEventHandler } from 'react'
import { Download } from 'lucide-react'

interface MarkdownExportButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
}

export default function MarkdownExportButton({ onClick, disabled = false }: MarkdownExportButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Export analysis results as Markdown file"
      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Download className="w-4 h-4" aria-hidden="true" />
      Export as Markdown
    </button>
  )
}

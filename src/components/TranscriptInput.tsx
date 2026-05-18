import type { ChangeEvent } from 'react'

interface TranscriptInputProps {
  value: string
  onChange: (val: string) => void
  disabled?: boolean
  label?: string
  className?: string
}

export default function TranscriptInput({
  value,
  onChange,
  disabled = false,
  label = 'Paste your meeting transcript below',
  className = '',
}: TranscriptInputProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
  }

  return (
    <div className={`w-full ${className}`}>
      <label htmlFor="transcript" className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>
      <textarea
        id="transcript"
        role="textbox"
        aria-label="Meeting transcript input"
        aria-multiline="true"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        placeholder="Paste the full meeting transcript here..."
        rows={12}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 text-sm leading-relaxed shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-offset-0 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all resize-y min-h-[240px]"
      />
      <p className="mt-2 text-xs text-slate-500" aria-live="polite">
        {value.length > 0 ? `${value.length} characters` : 'Supports any plain-text transcript format.'}
      </p>
    </div>
  )
}

import { useState, useCallback } from 'react'
import { Sparkles, RefreshCw } from 'lucide-react'
import TranscriptInput from './components/TranscriptInput'
import AnalysisResults from './components/AnalysisResults'
import SampleTranscriptButton, { SAMPLE_TRANSCRIPT } from './components/SampleTranscriptButton'
import MarkdownExportButton from './components/MarkdownExportButton'
import { parseMeetingTranscript } from './utils/parseMeetingTranscript'
import { downloadMarkdown } from './utils/markdownExport'
import type { ParsedMeeting } from './types'

export default function App() {
  const [rawTranscript, setRawTranscript] = useState('')
  const [result, setResult] = useState<ParsedMeeting | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [hasAnalyzed, setHasAnalyzed] = useState(false)

  const handleLoadSample = useCallback(() => {
    setRawTranscript(SAMPLE_TRANSCRIPT.trim())
    setResult(null)
    setHasAnalyzed(false)
  }, [])

  const handleAnalyze = useCallback(() => {
    const trimmed = rawTranscript.trim()
    if (!trimmed) return

    setIsAnalyzing(true)
    setHasAnalyzed(true)

    window.setTimeout(() => {
      const parsed = parseMeetingTranscript(trimmed)
      setResult(parsed)
      setIsAnalyzing(false)
    }, 400)
  }, [rawTranscript])

  const handleExport = useCallback(() => {
    if (result) {
      downloadMarkdown(result)
    }
  }, [result, rawTranscript])

  const hasContent = rawTranscript.trim().length > 0
  const canAnalyze = hasContent && !isAnalyzing

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-50">
      {/* skip link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
        Skip to main content
      </a>

      <header className="border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-200" aria-hidden="true">
              <Sparkles className="h-4.5 w-4.5 text-white" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">AI Meeting Intelligence</h1>
              <p className="text-[11px] text-slate-500 leading-tight">Rule-based analysis MVP</p>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
          >
            v1.0.0
          </a>
        </div>
      </header>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-3">
            Turn raw meeting transcripts into{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              structured insights
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Paste any meeting transcript below. Get an executive summary, action items, decisions, risks, and follow-up questions — instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left: Input */}
          <section aria-labelledby="input-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="input-heading" className="text-base font-semibold text-slate-800">Transcript</h2>
              <SampleTranscriptButton onClick={handleLoadSample} disabled={isAnalyzing} />
            </div>

            <TranscriptInput
              value={rawTranscript}
              onChange={setRawTranscript}
              disabled={isAnalyzing}
            />

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={!canAnalyze}
              aria-busy={isAnalyzing}
              aria-label="Analyze meeting transcript"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Analyze Meeting
                </>
              )}
            </button>
          </section>

          {/* Right: Results */}
          <section aria-labelledby="results-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="results-heading" className="text-base font-semibold text-slate-800">Analysis</h2>
              {result && (
                <MarkdownExportButton onClick={handleExport} disabled={!rawTranscript} />
              )}
            </div>

            <div className="min-h-[40px]">
              {!hasAnalyzed ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-16 px-4 text-center">
                  <Sparkles className="w-8 h-8 text-slate-300 mb-3" aria-hidden="true" />
                  <p className="text-sm text-slate-500 font-medium">Analysis will appear here</p>
                  <p className="text-xs text-slate-400 mt-1">Paste a transcript and click Analyze</p>
                </div>
              ) : isAnalyzing ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16 px-4 text-center">
                  <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin mb-3" aria-hidden="true" />
                  <p className="text-sm text-slate-600 font-medium">Parsing transcript…</p>
                </div>
              ) : result ? (
                <AnalysisResults result={result} />
              ) : null}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200/60 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            AI Meeting Intelligence Tool &mdash; portfolio MVP demonstrating deterministic rule-based parsing for meeting workflows.
          </p>
          <p className="text-xs text-slate-400">No AI backend. No API keys. Pure frontend.</p>
        </div>
      </footer>
    </div>
  )
}

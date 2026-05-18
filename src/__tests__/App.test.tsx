import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('loads the sample transcript and renders analysis results', async () => {
    vi.useFakeTimers()
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /load sample transcript/i }))

    const transcriptInput = screen.getByRole('textbox', { name: /meeting transcript input/i })
    expect((transcriptInput as HTMLTextAreaElement).value).toContain('Product Strategy Meeting Notes')

    fireEvent.click(screen.getByRole('button', { name: /analyze meeting transcript/i }))

    expect(screen.getByRole('button', { name: /analyze meeting transcript/i })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText(/parsing transcript/i)).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(400)
    })

    expect(screen.getByRole('region', { name: /meeting analysis results/i })).toBeInTheDocument()

    expect(screen.getByText('Action Items')).toBeInTheDocument()
    expect(screen.getByText('Sarah needs to send the recap by Friday.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /export analysis results as markdown/i })).toBeInTheDocument()
  })

  it('keeps analyze disabled until there is transcript content', () => {
    render(<App />)

    const analyzeButton = screen.getByRole('button', { name: /analyze meeting transcript/i })

    expect(analyzeButton).toBeDisabled()

    fireEvent.change(screen.getByRole('textbox', { name: /meeting transcript input/i }), {
      target: { value: 'Avery will send the recap.' },
    })

    expect(analyzeButton).toBeEnabled()
  })
})

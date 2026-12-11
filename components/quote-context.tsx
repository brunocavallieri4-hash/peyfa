'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import type { Interest } from '@/lib/site'

type QuoteContextValue = {
  interest: Interest | ''
  detail: string
  requestQuote: (interest: Interest, detail?: string) => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [interest, setInterest] = useState<Interest | ''>('')
  const [detail, setDetail] = useState('')

  const requestQuote = useCallback((next: Interest, nextDetail = '') => {
    setInterest(next)
    setDetail(nextDetail)
    const target = document.getElementById('cotizar')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => document.getElementById('nombre')?.focus({ preventScroll: true }), 600)
  }, [])

  return <QuoteContext.Provider value={{ interest, detail, requestQuote }}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider')
  return ctx
}

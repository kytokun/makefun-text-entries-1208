import { mkdirSync as makeDir, writeFileSync as putFile } from 'node:fs'

type Gate = { minChars: number; maxChars: number }

const gate: Gate = { minChars: 1, maxChars: 800 }

const paragraphs = [
  'Bitcoin trades $46.9k on 8 December, 22% lower in a week: the 3-5 December slide from $59k to $40.8k printed the heaviest daily volume of the year, which reads as forced deleveraging rather than a macro repricing. Funding has reset to 0.00% and the long/short account ratio slipped from 3.09 to 2.13, so the leverage that broke the tape is gone. Fear & Greed at 7, its lowest since 2022, marks capitulation, not trend. Into the holiday the book is thin and sellers are spent.',
  'Call: BTC $54,000 on 25 December 2026, range $48,000-$61,000, confidence 55%. The 20-day mean near $56,200 is the ceiling for a relief bounce, so the call needs the holiday drift, not a trend reversal.',
  'Wrong if daily closes hold under $43,000 into mid-December: then $38,000, and this forecast is void.',
]

function gateFails(body: string): string | null {
  const size = [...body].length
  if (size < gate.minChars) return 'empty entry'
  if (size > gate.maxChars) return `${size} chars is past the ${gate.maxChars} cap`
  if (!body.includes('Call:')) return 'the judge needs a headline price'
  if (!body.includes('confidence')) return 'the judge needs a stated confidence'
  return null
}

function compose(): string {
  const body = paragraphs.join('\n\n')
  const fault = gateFails(body)
  if (fault) throw new Error(`entry rejected before writing: ${fault}`)
  return body + '\n'
}

const text = compose()
makeDir('/output', { recursive: true })
putFile('/output/entry.txt', text, 'utf8')
console.log(`/output/entry.txt ready: ${text.trimEnd().length} chars, ${text.split('\n\n').length} paragraphs`)

import { mkdirSync, writeFileSync } from 'node:fs'

const OUT_DIR = '/output'
const OUT_PATH = `${OUT_DIR}/entry.txt`
const CHAR_CAP = 800
const WORD_CAP = 120
const LABELS = ['Name:', 'Hook:', 'Core loop:', 'Why replay:']

const PITCH = [
  'Name: Grudge Garden',
  'Hook: Dying is progress, because every enemy that kills you can be planted and grows back into a fighter that moves exactly the way its killer did.',
  'Core loop: The first thirty seconds are a pick of three deaths from the seed bed, then a sixty-second siege as those planted enemies climb out wearing the speed, weapon and wind-up that beat you before.',
  'Why replay: The difficulty curve is your own loss history, so no two gardens field the same crowd, and clearing a bed you planted badly is the run you start over for.',
].join('\n')

function countWords(text: string): number {
  return text.split(/\s+/).filter((part) => part.length > 0).length
}

function assertLabels(lines: string[]): void {
  if (lines.length !== LABELS.length) throw new Error(`pitch is ${lines.length} lines, the judge reads exactly ${LABELS.length}`)
  LABELS.forEach((label, i) => {
    if (!lines[i].startsWith(label)) throw new Error(`line ${i + 1} must open with "${label}", found "${lines[i].slice(0, 20)}"`)
  })
}

function assertGate(text: string): void {
  const chars = [...text].length
  if (chars < 1 || chars > CHAR_CAP) throw new Error(`entry is ${chars} chars, the gate takes 1-${CHAR_CAP}`)
  assertLabels(text.split('\n'))
  const words = countWords(text)
  if (words > WORD_CAP) throw new Error(`entry is ${words} words, the gate takes ${WORD_CAP}`)
}

function compose(): string {
  assertGate(PITCH)
  return `${PITCH}\n`
}

function main(): void {
  const entry = compose()
  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(OUT_PATH, entry, 'utf8')
  console.log(`wrote ${OUT_PATH}: ${entry.trimEnd().length} chars, ${countWords(entry)} words, ${LABELS.length} labelled lines`)
}

main()

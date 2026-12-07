import { mkdirSync, writeFileSync } from 'node:fs'

const OUT_DIR = '/output'
const OUT_PATH = `${OUT_DIR}/entry.txt`
const CHAR_CAP = 800
const WORD_CAP = 120
const REQUIRED_LINES = 4

const PITCH_LINES = [
  'Name: Tidebell',
  'Hook: A one-thumb climb where the mountain breathes under your hands and each bell-ring wakes a sleeper that rearranges the route above you.',
  'Core loop: In the first thirty seconds you grab a ledge, time one jump to the next hold, then ring the bell to freeze a crumbling cliff just long enough to cross it.',
  'Why replay: Every ascent re-rolls the mountain breath and the sleeper mood, so holds that were safe become scarce or bait, and a ghost of your best climb races beside you.',
]

const PITCH = PITCH_LINES.join('\n')

function assertPitch(text: string): void {
  const lines = text.split('\n')
  const words = text.trim().split(/\s+/)
  if (lines.length !== REQUIRED_LINES) throw new Error(`pitch needs ${REQUIRED_LINES} lines, got ${lines.length}`)
  if ([...text].length > CHAR_CAP) throw new Error(`pitch over ${CHAR_CAP} characters`)
  if (words.length > WORD_CAP) throw new Error(`pitch over ${WORD_CAP} words`)
}

function readEntry(): string {
  return PITCH.endsWith('\n') ? PITCH : `${PITCH}\n`
}

function main(): void {
  const entry = readEntry()
  assertPitch(entry.trimEnd())
  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(OUT_PATH, entry, 'utf8')
  console.log(`wrote ${OUT_PATH}: ${entry.length} bytes, ${entry.trim().split(/\s+/).length} words`)
}

main()

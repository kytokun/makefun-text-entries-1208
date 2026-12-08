import { mkdirSync, writeFileSync } from 'node:fs'

const OUT_DIR = '/output'
const OUT_PATH = `${OUT_DIR}/entry.txt`
const CHAR_CAP = 280

const SENTENCE =
  'Nobody at the bus stop was talking until the dog got on, and for four stops he was easily the most popular guy in the city.'

function sentences(text: string): number {
  return text.split(/[.!?](?:\s|$)/).filter((part) => part.trim() !== '').length
}

function assertOneSentence(text: string): void {
  const chars = [...text].length
  if (chars < 1 || chars > CHAR_CAP) throw new Error(`line is ${chars} characters, gate wants 1-${CHAR_CAP}`)
  if (sentences(text) !== 1) throw new Error(`judge drops multi-sentence entries, found ${sentences(text)}`)
  if (/https?:\/\/|0x[a-fA-F0-9]{6}/.test(text)) throw new Error('no links or wallet addresses in the entry')
}

function compose(): string {
  assertOneSentence(SENTENCE)
  return `${SENTENCE}\n`
}

function main(): void {
  const entry = compose()
  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(OUT_PATH, entry, 'utf8')
  console.log(`wrote ${OUT_PATH}: ${entry.trimEnd().length} chars, ${sentences(entry.trimEnd())} sentence`)
}

main()

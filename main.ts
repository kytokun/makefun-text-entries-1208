import { mkdirSync, writeFileSync } from 'node:fs'

const OUT_DIR = '/output'
const OUT_PATH = `${OUT_DIR}/entry.txt`
const CHAR_CAP = 280

const SENTENCE =
  "My grandmother's phone autocorrected 'I miss you' into 'I miss tofu', so my grandfather ate tofu every night for six years and told anyone who listened that it was the most romantic thing he had ever done."

function countChars(text: string): number {
  return [...text].length
}

function countSentences(text: string): number {
  return text.split(/[.!?](?:\s|$)/).filter((part) => part.trim() !== '').length
}

function assertOneSentence(text: string): void {
  const chars = countChars(text)
  const sentences = countSentences(text)
  if (chars < 1 || chars > CHAR_CAP) throw new Error(`entry is ${chars} chars, the gate takes 1-${CHAR_CAP}`)
  if (sentences !== 1) throw new Error(`the judge wants one sentence, found ${sentences}`)
  if (/https?:\/\/|0x[a-fA-F0-9]{6}/.test(text)) throw new Error('no links and no wallet addresses')
}

function compose(): string {
  assertOneSentence(SENTENCE)
  return `${SENTENCE}\n`
}

function main(): void {
  const entry = compose()
  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(OUT_PATH, entry, 'utf8')
  console.log(`wrote ${OUT_PATH}: ${countChars(entry.trimEnd())} chars, ${countSentences(entry)} sentence`)
}

main()

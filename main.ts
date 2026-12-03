import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const setup = 'Budi bought noise-cancelling headphones to survive 11 open-plan colleagues'
const punchline = 'and now runs standup by eyebrow.'
const joke = `${setup} ${punchline}`

const main = (): void => {
  if (joke.length < 1 || joke.length > 200) {
    throw new Error(`Joke must be 1-200 characters, got ${joke.length}`)
  }
  if (joke.includes('\n')) {
    throw new Error('Joke must be a single line')
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
  mkdirSync(outputDir, { recursive: true })
  writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8')
}

main()

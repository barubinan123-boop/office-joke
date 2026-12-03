import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const joke =
  'Budi bought noise-cancelling headphones to survive 11 open-plan colleagues and now runs standup by eyebrow.'

const main = (): void => {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
  mkdirSync(outputDir, { recursive: true })
  writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8')
}

main()

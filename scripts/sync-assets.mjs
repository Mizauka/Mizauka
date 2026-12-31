import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const targetDir = resolve(root, 'docs/public/images')

mkdirSync(targetDir, { recursive: true })

const assets = [
  { src: '画板.png', dest: 'banner.png' },
  { src: 'profile.png', dest: 'profile.png' },
  { src: 'stats/leaderboard_by_weighted.png', dest: 'language-stats.png' },
]

for (const { src, dest } of assets) {
  const from = resolve(root, src)
  const to = resolve(targetDir, dest)
  if (existsSync(from)) {
    copyFileSync(from, to)
  }
}

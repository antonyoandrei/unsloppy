import { copyFileSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, 'release', 'unsloppy')
const files = ['LICENSE', 'README.md', 'SKILL.md', 'agents/openai.yaml',
  'assets/controls.css', 'assets/controls.html', 'scripts/audit-layout.js', 'scripts/audit-page.js']
for (const item of readdirSync(join(root, 'references'), { withFileTypes: true })) {
  if (item.isFile() && item.name.endsWith('.md')) files.push(join('references', item.name))
}
for (const file of files) {
  const source = resolve(root, file)
  const data = readFileSync(source, 'utf8')
  if (/([a-z]:[\\/]Users[\\/]|BEGIN PRIVATE KEY)/i.test(data)) throw Error(file)
  const target = join(output, file)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(source, target)
}
console.log(files.length + ' archivos en release/unsloppy')

import { copyFileSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, 'release', 'unsloppy')
const files = [...JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8')), 'manifest.json']
mkdirSync(output, { recursive: true })
for (const item of readdirSync(output, { recursive: true, withFileTypes: true })) {
  const path = join(item.parentPath, item.name)
  if (item.isSymbolicLink() || (item.isFile() && !files.some(file => resolve(output, file) === path))) {
    throw Error('Move the previous release aside before packaging: ' + path)
  }
}
for (const file of files) {
  if (!/^(?:[a-z]+\/)?[a-zA-Z0-9-]+(?:\.[a-z]+)?$/.test(file)) throw Error(file)
  const source = resolve(root, file)
  const data = readFileSync(source, 'utf8')
  if (/([a-z]:[\\/]Users[\\/]|BEGIN PRIVATE KEY)/i.test(data)) throw Error(file)
  const target = join(output, file)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(source, target)
}
console.log(files.length + ' files in release/unsloppy')

// Personal installation only. No dependencies, network calls, or project inspection.
import { readFileSync, mkdirSync, writeFileSync, lstatSync } from 'node:fs'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

const source = dirname(fileURLToPath(import.meta.url))
const home = homedir()
const stat = path => lstatSync(path, { throwIfNoEntry: false })

function destination(args) {
  const [host, path] = args
  if (host === '--skills-dir' && args.length === 2 && isAbsolute(path)) {
    return resolve(path, 'unsloppy')
  }
  if (host === 'claude' && args.length === 1) return join(home, '.claude', 'skills', 'unsloppy')
  if (host === 'codex' && args.length === 1) {
    const standard = join(home, '.agents', 'skills', 'unsloppy')
    const legacy = join(process.env.CODEX_HOME || join(home, '.codex'), 'skills', 'unsloppy')
    if (stat(standard) && stat(legacy) && resolve(standard) !== resolve(legacy)) {
      throw Error('Two installations found. Review ' + standard + ' and ' + legacy)
    }
    return stat(legacy) ? legacy : standard
  }
  throw Error('Use codex, claude, or --skills-dir <absolute directory>.')
}

function readPackage() {
  const entries = JSON.parse(readFileSync(join(source, 'manifest.json'), 'utf8'))
  if (!Array.isArray(entries) || !entries.includes('SKILL.md') ||
      !entries.includes('references/onboarding.md')) throw Error('Incomplete manifest')
  const files = new Map()
  for (const name of [...entries, 'manifest.json']) {
    if (typeof name !== 'string' || !/^(?:[a-z]+\/)?[a-zA-Z0-9-]+(?:\.[a-z]+)?$/.test(name) ||
        files.has(name)) throw Error('Invalid manifest entry')
    const path = join(source, name)
    if (stat(dirname(path))?.isSymbolicLink() || !stat(path)?.isFile()) throw Error('Invalid source ' + name)
    files.set(name, readFileSync(path))
  }
  if (!/^name: unsloppy\r?$/m.test(files.get('SKILL.md').toString())) throw Error('Unexpected skill name')
  return files
}

function verify(target, files) {
  if (!stat(target)?.isDirectory()) throw Error('Invalid destination ' + target)
  for (const [name, data] of files) {
    const path = join(target, name)
    if (!stat(dirname(path))?.isDirectory() || !stat(path)?.isFile() || !data.equals(readFileSync(path))) {
      throw Error('Different or incomplete installation at ' + target + '. No existing files were replaced.')
    }
    if (name.endsWith('.md')) {
      for (const [, ref] of data.toString().matchAll(/\]\(([^)]+)\)/g)) {
        if (!/^https?:/.test(ref) && !stat(resolve(dirname(path), ref))?.isFile()) {
          throw Error('Missing reference ' + ref)
        }
      }
    }
  }
}

try {
  const target = destination(process.argv.slice(2))
  const files = readPackage()
  verify(source, files)
  const existing = Boolean(stat(target))
  if (!existing) {
    mkdirSync(dirname(target), { recursive: true })
    mkdirSync(target)
    for (const [name, data] of files) {
      const file = join(target, name)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, data, { flag: 'wx' })
    }
  }
  verify(target, files)
  console.log((existing ? 'Already installed and verified at ' : 'Installed and verified at ') + target)
  console.log('Agent next step: read ' + join(target, 'references', 'onboarding.md') +
    ' and recommend two relevant guides for the original project. Host discovery may require a new session.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}

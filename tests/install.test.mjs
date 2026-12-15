import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'

for (const [agent, folder] of [['codex', '.agents'], ['claude', '.claude'], ['custom', 'local']]) {
  test(agent + ' installs, verifies, and protects local edits', t => {
    const home = mkdtempSync(join(tmpdir(), 'unsloppy-check-'))
    t.after(() => rmSync(home, { recursive: true, force: true }))
    const root = join(home, folder, 'skills')
    const args = agent === 'custom' ? ['--skills-dir', root] : [agent]
    const run = () => spawnSync(process.execPath, ['install.mjs', ...args], {
      encoding: 'utf8',
      env: { ...process.env, HOME: home, USERPROFILE: home, CODEX_HOME: join(home, '.codex') }
    })
    const result = run()
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /onboarding.md/)
    assert.match(run().stdout, /Already installed/)
    const path = join(root, 'unsloppy', 'SKILL.md')
    writeFileSync(path, 'local edits')
    assert.equal(run().status, 1)
    assert.equal(readFileSync(path, 'utf8'), 'local edits')
  })
}

test('ambiguous targets fail without guessing', () => {
  for (const args of [[], ['other'], ['--skills-dir', 'relative']]) {
    const result = spawnSync(process.execPath, ['install.mjs', ...args])
    assert.equal(result.status, 1)
  }
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const rows = read('references/routes.md').split(/\r?\n/)
  .filter(line => /^\| [a-z]+ \|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(cell => cell.trim()))

test('workflow selector ships with every local prerequisite', () => {
  const files = JSON.parse(read('manifest.json'))
  assert.match(read('SKILL.md'), /references\/routes\.md/)
  assert.ok(files.includes('references/routes.md'))
  assert.equal(new Set(rows.map(row => row[0])).size, rows.length)
  for (const row of rows) {
    assert.equal(row.length, 6)
    assert.ok(row.every(Boolean))
    const path = 'references/' + row[4].match(/\((.+)\)/)[1]
    assert.ok(files.includes(path), path)
    assert.ok(read(path).length)
  }
})

test('retain native exits and distinct specialist choices', () => {
  const candidates = Object.fromEntries(rows.map(([key,,,tool]) => [key, tool.replace(/\[(.+?)\].*/, '$1')]))
  assert.deepEqual(candidates, {
    static: 'None', resize: 'None', return: 'Motion', gesture: 'Motion',
    sequence: 'Anime.js', tween: 'TweenJS', sample: 'Ola', interpolate: 'Shifty',
    shader: 'GLSL Studies', editor: 'Konva', drawing: 'Two.js', viewer: 'LUME', model: 'Blender',
    film: 'Remotion', explain: 'Motion Canvas', math: 'Manim',
    playback: 'Lottie Web', gif: 'gifenc'
  })
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')

const HTML_PAGES = [
  'index.html',
  'apps/asteroids.html',
  'apps/calculator.html',
  'apps/game-of-life.html',
  'apps/story.html',
]

test('all HTML pages exist and contain valid inline scripts', () => {
  for (const rel of HTML_PAGES) {
    const full = path.join(root, rel)
    assert.ok(fs.existsSync(full), `Missing HTML page: ${rel}`)
    const html = read(rel)
    assert.match(html, /<html\b/i, `${rel} missing <html>`)
    const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
      .filter((m) => !/application\/ld\+json/i.test(m[0]))
      .map((m) => m[1])
    assert.ok(scripts.length >= 1, `${rel} should contain at least one inline script`)
    for (const code of scripts) {
      assert.doesNotThrow(() => new vm.Script(code, { filename: rel }), `Syntax error in ${rel}`)
    }
  }
})

test('index.html references resolve to existing local apps and assets', () => {
  const html = read('index.html')
  const refs = [
    ...[...html.matchAll(/(?:src|data-src|href)=["']([^"']+)["']/gi)].map((m) => m[1]),
    ...[...html.matchAll(/url\(['"]?([^'")]+)['"]?\)/gi)].map((m) => m[1]),
  ]
  const skip = /^(https?:|\/\/|#|mailto:|data:|javascript:|about:)/i
  const localRefs = [...new Set(refs.filter((r) => r && !skip.test(r)))]
  assert.ok(localRefs.length >= 8, 'Expected at least 8 local app/asset references')
  for (const ref of localRefs) {
    const clean = ref.split('#')[0].split('?')[0]
    assert.ok(fs.existsSync(path.join(root, clean)), `Missing referenced local file: ${clean}`)
  }
})

test('index.html includes keyboard shortcuts (Alt+Tab, Esc) and localStorage state persistence', () => {
  const html = read('index.html')
  assert.ok(html.includes('ide-desktop-state-v1'), 'missing localStorage state key')
  assert.ok(html.includes("e.altKey && e.key === 'Tab'"), 'missing Alt+Tab handler')
  assert.ok(html.includes("e.key === 'Escape'"), 'missing Escape handler')
  assert.ok(html.includes('data-action="cycle-wallpaper"'), 'missing wallpaper switcher')
  assert.ok(html.includes('data-action="reset-layout"'), 'missing reset layout action')
})

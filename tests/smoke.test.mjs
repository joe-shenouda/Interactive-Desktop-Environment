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
  'apps/terminal.html',
  'apps/notes.html',
  'apps/paint.html',
  'apps/monitor.html',
  'apps/asteroids.html',
  'apps/calculator.html',
  'apps/game-of-life.html',
  'apps/story.html',
]

test('all 9 HTML pages exist, allow only the GA4 external script, and compile cleanly', () => {
  for (const rel of HTML_PAGES) {
    const full = path.join(root, rel)
    assert.ok(fs.existsSync(full), `Missing HTML page: ${rel}`)
    const html = read(rel)
    assert.match(html, /<html\b/i, `${rel} missing <html>`)
    const externalScripts = [...html.matchAll(/<script[^>]+src=["'](https?:\/\/[^"']+)["']/gi)].map((m) => m[1])
    assert.deepEqual(externalScripts, ['https://www.googletagmanager.com/gtag/js?id=G-DYDFW7EL6L'], `Unexpected external script in ${rel}`)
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
  assert.ok(localRefs.length >= 12, `Expected at least 12 local app/asset references, got ${localRefs.length}`)
  for (const ref of localRefs) {
    const clean = ref.split('#')[0].split('?')[0]
    assert.ok(fs.existsSync(path.join(root, clean)), `Missing referenced local file: ${clean}`)
  }
})

test('index.html exposes CyberOS Spotlight, themes, window snapping, context menu, and state persistence', () => {
  const html = read('index.html')
  for (const token of [
    'ide-desktop-state-v1',
    "e.altKey && e.key === 'Tab'",
    "e.key === 'Escape'",
    'id="spotlight-backdrop"',
    'id="context-menu"',
    'id="calendar-popover"',
    'id="snap-preview"',
    'data-action="cycle-wallpaper"',
    'data-action="cycle-theme"',
    'data-action="tile-windows"',
    'data-action="reset-layout"',
    'apps/terminal.html',
    'apps/notes.html',
    'apps/paint.html',
    'apps/monitor.html',
  ]) {
    assert.ok(html.includes(token), `Missing expected token: ${token}`)
  }
})

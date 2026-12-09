import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8')
const header = readFileSync(new URL('../src/components/layout/Header.astro', import.meta.url), 'utf8')
const initialization = layout.match(/<script is:inline>([\s\S]*?)<\/script>/)[1]
const interaction = header.match(/<script>([\s\S]*?)<\/script>/)[1]

for (const stored of [null, 'light', 'dark', 'invalid']) {
  test(`theme initializes and toggles with stored preference ${stored}`, () => {
    let dark = false
    let saved = stored
    let pressed
    let click
    const context = {
      localStorage: {
        getItem: () => saved,
        setItem: (_, value) => { saved = value }
      },
      document: {
        documentElement: { classList: {
          contains: () => dark,
          toggle: (_, force = !dark) => (dark = force)
        } },
        getElementById: () => ({
          setAttribute: (_, value) => { pressed = value },
          addEventListener: (_, listener) => { click = listener }
        })
      }
    }
    runInNewContext(initialization + interaction, context)
    assert.equal(dark, stored === 'dark')
    assert.equal(pressed, String(dark))
    click()
    assert.equal(dark, stored !== 'dark')
    assert.equal(saved, dark ? 'dark' : 'light')
    assert.equal(pressed, String(dark))

    context.localStorage.getItem = context.localStorage.setItem = () => { throw new Error('Storage unavailable') }
    runInNewContext(initialization, { ...context })
    assert.equal(dark, false)
    click()
    assert.equal(dark, true)
    assert.equal(pressed, 'true')
  })
}

import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = readFileSync(resolve(import.meta.dirname, '../dist/style.css'), 'utf-8')

describe('dist/index.js', () => {
  const entry = readFileSync(resolve(import.meta.dirname, '../dist/index.js'), 'utf-8')

  it('imports the stylesheet', () => {
    expect(entry.startsWith(`import './style.css';`)).toBe(true)
  })

  it('guards touch listeners for SSR', () => {
    expect(entry).toContain('typeof document')
  })

  it('ships ESM only', () => {
    expect(existsSync(resolve(import.meta.dirname, '../dist/index.cjs'))).toBe(false)
  })
})

describe('dist/style.css', () => {
  it('contains color tokens', () => {
    expect(dist).toContain('--color-primary')
    expect(dist).toContain('--color-border')
    expect(dist).toContain('--color-ring')
  })

  it('contains font token', () => {
    expect(dist).toContain('--font-pixel')
  })

  it('inlines the font as woff2 only', () => {
    expect(dist).toContain('font-family:"Press Start 2P"')
    expect(dist).toContain('data:font/woff2;base64,')
    expect(dist).not.toContain('data:font/woff;base64,')
  })

  it('contains base styles', () => {
    expect(dist).toContain('-webkit-font-smoothing')
    expect(dist).toContain('image-rendering')
  })

  it('contains reduced motion media query', () => {
    expect(dist).toContain('prefers-reduced-motion')
  })

  it('contains radio component', () => {
    expect(dist).toContain('.radio')
    expect(dist).toContain('.radio-indicator')
    expect(dist).toContain('radio-blink')
  })

  it('contains checkbox component', () => {
    expect(dist).toContain('.checkbox')
    expect(dist).toContain('.checkbox-indicator')
  })

  it('contains button component', () => {
    expect(dist).toContain('.btn')
    expect(dist).toContain('.btn-neutral')
    expect(dist).toContain('.btn-destructive')
  })

  it('contains card component', () => {
    expect(dist).toContain('.card')
  })

  it('contains stack component', () => {
    expect(dist).toContain('.stack')
  })

  it('contains panel component', () => {
    expect(dist).toContain('.panel')
    expect(dist).toContain('.panel-header')
    expect(dist).toContain('.panel-body')
    expect(dist).toContain('.panel-footer')
  })

  it('contains text color utilities', () => {
    expect(dist).toContain('.text-primary')
    expect(dist).toContain('.text-success')
    expect(dist).toContain('.text-warning')
    expect(dist).toContain('.text-destructive')
    expect(dist).toContain('.text-disabled')
  })

  it('contains input component', () => {
    expect(dist).toContain('.input')
    expect(dist).toContain('.input-wrap')
    expect(dist).toContain('.input-success')
    expect(dist).toContain('.input-warning')
    expect(dist).toContain('.input-destructive')
  })

  it('contains select component', () => {
    expect(dist).toContain('.select')
  })

  it('contains progress component', () => {
    expect(dist).toContain('.progress')
    expect(dist).toContain('.progress-success')
    expect(dist).toContain('.progress-warning')
    expect(dist).toContain('.progress-destructive')
    expect(dist).toContain('.progress-indeterminate')
    expect(dist).toContain('progress-slide')
  })
})

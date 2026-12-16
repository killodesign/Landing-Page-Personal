import { describe, it, expect, beforeEach } from 'vitest'
import { JSDOM } from 'jsdom'
import fs from 'fs'
import path from 'path'

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8')

describe('Landing Page Structure & Content', () => {
  let dom
  let document

  beforeEach(() => {
    dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" })
    document = dom.window.document
  })

  it('should have the correct title with the name Miguel Ángel Martín Rodríguez', () => {
    expect(document.title).toContain('Miguel Ángel Martín Rodríguez')
  })

  it('should link a stylesheet CSS file', () => {
    const link = document.querySelector('link[rel="stylesheet"]')
    expect(link).not.toBeNull()
  })

  it('should have hero section with product engineer identity', () => {
    const section = document.querySelector('#hero')
    expect(section).not.toBeNull()
    const text = section.textContent
    expect(text).toContain('Miguel Ángel Martín Rodríguez')
    expect(text).toContain('Product Engineer')
    expect(text).toContain('Transformo ideas en soluciones digitales funcionales')
  })

  it('should have a Sobre mí section', () => {
    const section = document.querySelector('#about')
    expect(section).not.toBeNull()
  })

  it('should have product engineering pillars/services section', () => {
    const section = document.querySelector('#services') || document.querySelector('#projects')
    expect(section).not.toBeNull()
    const text = section.textContent.toLowerCase()
    expect(text).toContain('producto') || expect(text).toContain('desarrollo')
  })

  it('should have a theme toggle button', () => {
    const toggleBtn = document.querySelector('#theme-toggle')
    expect(toggleBtn).not.toBeNull()
  })

  it('should have a Skills section', () => {
    const section = document.querySelector('#skills')
    expect(section).not.toBeNull()
  })

  it('should have a Contacto section with a real GitHub link', () => {
    const section = document.querySelector('#contact')
    expect(section).not.toBeNull()
    const githubLink = section.querySelector('a[href*="github.com/killodesign"]')
    expect(githubLink).not.toBeNull()
  })
})


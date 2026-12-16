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

  it('should have a Hero section containing name and main tagline', () => {
    const section = document.querySelector('#hero')
    expect(section).not.toBeNull()
    const text = section.textContent
    expect(text).toContain('Miguel Ángel Martín Rodríguez')
    expect(text).toContain('Tecnología, datos e IA para ciudades y destinos inteligentes')
  })

  it('should have a Sobre mí section', () => {
    const section = document.querySelector('#about')
    expect(section).not.toBeNull()
  })

  it('should have a Proyectos section with at least 3 project cards having title and description', () => {
    const section = document.querySelector('#projects')
    expect(section).not.toBeNull()
    const cards = section.querySelectorAll('.project-card')
    expect(cards.length).toBeGreaterThanOrEqual(3)
    cards.forEach(card => {
      const title = card.querySelector('h3')
      const desc = card.querySelector('p')
      expect(title).not.toBeNull()
      expect(title.textContent.trim()).not.toBe('')
      expect(desc).not.toBeNull()
      expect(desc.textContent.trim()).not.toBe('')
    })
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


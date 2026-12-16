import { describe, it, expect, beforeEach } from 'vitest'
import { JSDOM } from 'jsdom'
import fs from 'fs'
import path from 'path'

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8')

describe('Landing Page Structure', () => {
  let dom
  let document

  beforeEach(() => {
    dom = new JSDOM(html)
    document = dom.window.document
  })

  it('should have the correct title with the name Miguel Ángel Martín Rodríguez', () => {
    expect(document.title).toContain('Miguel Ángel Martín Rodríguez')
  })

  it('should have a Hero section', () => {
    const section = document.querySelector('#hero')
    expect(section).not.toBeNull()
  })

  it('should have a Sobre mí section', () => {
    const section = document.querySelector('#about')
    expect(section).not.toBeNull()
  })

  it('should have a Proyectos section', () => {
    const section = document.querySelector('#projects')
    expect(section).not.toBeNull()
  })

  it('should have a Skills section', () => {
    const section = document.querySelector('#skills')
    expect(section).not.toBeNull()
  })

  it('should have a Contacto section', () => {
    const section = document.querySelector('#contact')
    expect(section).not.toBeNull()
  })
})

import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

describe('Vite build', () => {
  const distPath = path.resolve(__dirname, '../dist')

  beforeEach(() => {
    // Ensure clean dist before each test
    if (fs.existsSync(distPath)) {
      fs.rmSync(distPath, { recursive: true })
    }
  })

  afterEach(() => {
    // Cleanup dist after tests to avoid leaving artifacts
    if (fs.existsSync(distPath)) {
      fs.rmSync(distPath, { recursive: true })
    }
  })

  it('should generate dist directory when running npm run build', () => {
    execSync('npm run build', { cwd: path.resolve(__dirname, '..'), stdio: 'pipe' })
    expect(fs.existsSync(distPath)).toBe(true)
  })

  it('should generate index.html in dist', () => {
    execSync('npm run build', { cwd: path.resolve(__dirname, '..'), stdio: 'pipe' })
    expect(fs.existsSync(path.join(distPath, 'index.html'))).toBe(true)
  })

  it('should bundle CSS assets in dist', () => {
    execSync('npm run build', { cwd: path.resolve(__dirname, '..'), stdio: 'pipe' })
    const assets = fs.readdirSync(path.join(distPath, 'assets'))
    const cssFiles = assets.filter(f => f.endsWith('.css'))
    expect(cssFiles.length).toBeGreaterThanOrEqual(1)
  })

  it('should contain the site title in built index.html', () => {
    execSync('npm run build', { cwd: path.resolve(__dirname, '..'), stdio: 'pipe' })
    const html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8')
    expect(html).toContain('Miguel Ángel Martín Rodríguez')
  })
})

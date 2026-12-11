#!/usr/bin/env node
// Exports the product shots in components/product/scenes.tsx to PNG.
//
//   npm run dev                      # in another terminal
//   node scripts/render-shots.mjs    # all shots -> public/product/<id>.png at 2x
//   node scripts/render-shots.mjs hero tab --scale 3 --out /tmp/shots
//
// Uses your local Chrome in headless mode (set CHROME_PATH to override).

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const argv = process.argv.slice(2)
const opt = (name, fallback) => {
    const i = argv.indexOf(name)
    if (i === -1) return fallback
    const [, value] = argv.splice(i, 2)
    return value
}
const base = opt('--base', 'http://localhost:3000')
const out = path.resolve(opt('--out', 'public/product'))
const scale = Number(opt('--scale', '2'))
const only = argv.filter((a) => !a.startsWith('--'))

const chrome = process.env.CHROME_PATH ?? [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
].find((p) => fs.existsSync(p))
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.')

const res = await fetch(`${base}/shots/manifest`).catch(() => null)
if (!res?.ok) throw new Error(`Could not reach ${base}/shots/manifest. Is \`npm run dev\` running?`)
const manifest = await res.json()

fs.mkdirSync(out, { recursive: true })
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'void-shots-'))

for (const [id, { w, h }] of Object.entries(manifest)) {
    if (only.length && !only.includes(id)) continue
    const file = path.join(out, `${id}.png`)
    execFileSync(chrome, [
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
        `--user-data-dir=${profile}`,
        `--window-size=${Math.ceil(w)},${Math.ceil(h)}`,
        `--force-device-scale-factor=${scale}`,
        '--default-background-color=00000000',
        '--virtual-time-budget=8000',
        `--screenshot=${file}`,
        `${base}/shots/${id}`,
    ], { stdio: 'ignore' })
    console.log(`${id.padEnd(12)} ${Math.ceil(w) * scale}x${Math.ceil(h) * scale}  ${path.relative(process.cwd(), file)}`)
}
fs.rmSync(profile, { recursive: true, force: true })

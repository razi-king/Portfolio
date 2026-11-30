// Renders trip.html to MP4, frame by frame (deterministic: each frame is renderAt(t)).
//
//   node render.cjs                         → out/one-trip-three-systems.mp4
//   node render.cjs --stills 5,20,36        → out/still-5.png, … (quick layout check)
//
// Needs puppeteer-core and an ffmpeg binary:
//   PPTR=<path to puppeteer-core>  FFMPEG=<path to ffmpeg.exe>  CHROME=<path to chrome.exe>
const path = require('path')
const fs = require('fs')
const { spawn } = require('child_process')
const puppeteer = require(process.env.PPTR || 'puppeteer-core')

const FFMPEG = process.env.FFMPEG || 'ffmpeg'
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const OUT = path.join(__dirname, 'out')
const PAGE = 'file:///' + path.join(__dirname, 'trip.html').replace(/\\/g, '/') + '?render'

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const args = process.argv.slice(2)
  const stills = args[0] === '--stills' ? args[1].split(',').map(Number) : null

  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars', '--allow-file-access-from-files', '--force-color-profile=srgb'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(PAGE, { waitUntil: 'load' })
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())) })
  const { TOTAL, FPS } = await page.evaluate(() => ({ TOTAL: window.TOTAL, FPS: window.FPS }))
  const cdp = await page.createCDPSession()
  const shot = async (format) => Buffer.from((await cdp.send('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 94 : undefined, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 } })).data, 'base64')

  if (stills) {
    for (const t of stills) {
      await page.evaluate((t) => window.renderAt(t), t)
      fs.writeFileSync(path.join(OUT, `still-${t}.png`), await shot('png'))
    }
    console.log('stills:', stills.join(', '), errors.length ? '\nerrors: ' + errors.join('\n') : '')
    await browser.close()
    return
  }

  const file = path.join(OUT, 'one-trip-three-systems.mp4')
  const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    // modest settings: x264's defaults can run out of memory on small machines
    '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-threads', '2', '-x264-params', 'rc-lookahead=10', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] })
  const frames = Math.round(TOTAL * FPS)
  const started = Date.now()
  for (let i = 0; i < frames; i++) {
    await page.evaluate((t) => window.renderAt(t), i / FPS)
    const buf = await shot('jpeg')
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
    if (i % 150 === 0) console.log(`frame ${i}/${frames} · ${((Date.now() - started) / 1000).toFixed(0)} s`)
  }
  ff.stdin.end()
  await new Promise((r) => ff.on('close', r))
  await browser.close()
  console.log('wrote', file, errors.length ? '\nerrors: ' + errors.join('\n') : '')
})().catch((e) => { console.error(e); process.exit(1) })

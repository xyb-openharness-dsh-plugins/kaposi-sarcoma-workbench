#!/usr/bin/env node
/**
 * capture-shots.mjs — 生成小卡宝 KaposiPal 10 张 1280×860 2x 高清真实渲染截图墙
 * 输出目录：docs/shots/v0.1/*.png（供 README.md 截图墙与验收核查）
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.env.PORT || 8164)
const OUT_DIR = join(ROOT, 'docs', 'shots', 'v0.1')
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
}

const server = createServer(async (req, rsp) => {
  const path = decodeURIComponent((req.url || '/').split('?')[0])
  if (path === '/favicon.ico') { rsp.writeHead(204).end(); return }
  const file = join(ROOT, normalize(path).replace(/^([/\\])+/, ''))
  try {
    const b = await readFile(file)
    rsp.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' }).end(b)
  } catch { rsp.writeHead(404).end() }
})

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean).find(existsSync)

let puppeteer
try {
  puppeteer = createRequire('/Users/qinxiaoqiang/.workbuddy/binaries/node/workspace/')('puppeteer-core')
} catch {
  puppeteer = createRequire(import.meta.url)('puppeteer-core')
}

await new Promise((r) => server.listen(PORT, '127.0.0.1', r))
const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 860, deviceScaleFactor: 2 })
const base = `http://127.0.0.1:${PORT}/prototypes/v0.1/index.html`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
mkdirSync(OUT_DIR, { recursive: true })
const shot = async (name) => {
  await page.screenshot({ path: join(OUT_DIR, name) })
  console.log('saved docs/shots/v0.1/' + name)
}

try {
  await page.goto(base, { waitUntil: 'networkidle0' })
  await sleep(300)

  // 1. 档案 A 看板（林志远 AIDS 相关型 · T0 I1 S0 · ART 第 18 天）
  await shot('01-dashboard-profile-a.png')

  // 2. 档案 B 病情一图秀（周建国 20 个月曲线 + 治疗泳道 + 离散自评节点）
  await page.evaluate(() => {
    window.KAPOSI_APP.state.profileId = 'ks_b'
    window.KAPOSI_APP.state.sel = ['CD4_COUNT', 'LEG_EDEMA_DIFF', 'LESION_COUNT', 'KS_PAIN_SKIN_GRADE']
    window.KAPOSI_APP.state.showEpisodes = true
    window.KAPOSI_APP.state.page = 'timeline'
    window.KAPOSI_APP.state.sub.timeline = 'chart'
    window.KAPOSI_APP.render()
  })
  await sleep(500)
  await shot('02-onechart-profile-b.png')

  // 3. 检查与指标 4 组 8 项 3D 翻转卡（翻转首卡）
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'metrics'
    window.KAPOSI_APP.state.sub.metrics = 'cards'
    window.KAPOSI_APP.render()
    document.querySelector('.flip-card')?.click()
  })
  await sleep(450)
  await shot('03-metrics-3d-flip.png')

  // 4. 治疗历程：系统化疗、局部放疗与创建治疗事件入口
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'treatment'
    window.KAPOSI_APP.state.sub.treatment = 'systemic_rt'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('04-treatment-courses.png')

  // 5. 专护与水肿：双下肢水肿腿围差与 2.0 cm 提示线
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'care'
    window.KAPOSI_APP.state.sub.care = 'lymphedema'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('05-care-lymphedema.png')

  // 6. 临床试验：三要素 + 35 号 .tc-score 评分方块
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'trials'
    window.KAPOSI_APP.state.sub.trials = 'match'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('06-trials-matching.png')

  // 7. 资料与化验：报告原文与全页查看入口
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'records'
    window.KAPOSI_APP.state.sub.records = 'docs'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('07-records-reports.png')

  // 8. 复诊与私密：私密感受隔离区
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'visits'
    window.KAPOSI_APP.state.sub.visits = 'feelings'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('08-visits-private-feelings.png')

  // 9. 疾病概要整页浮窗（? 疾病概要）
  await page.evaluate(() => {
    document.getElementById('btn-primer')?.click()
  })
  await sleep(300)
  await shot('09-disease-primer.png')
  await page.evaluate(() => {
    document.querySelector('.primer-close')?.click()
  })
  await sleep(150)

  // 10. 全局设置：本机安全资料目录
  await page.evaluate(() => {
    window.KAPOSI_APP.state.page = 'settings'
    window.KAPOSI_APP.state.sub.settings = 'workspace'
    window.KAPOSI_APP.render()
  })
  await sleep(250)
  await shot('10-settings-workspace.png')
} finally {
  await browser.close()
  server.close()
}

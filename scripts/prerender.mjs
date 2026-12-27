// Grava o HTML pronto de cada página, com os planos atuais, depois do `vite build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { loadEnv } from 'vite'
import { render } from '../dist-ssr/entry-server.js'

const SITE = 'https://comprar.player-statistics.online'
const PAGES = [
  { path: '/', file: 'dist/index.html' },
  { path: '/termos', file: 'dist/termos/index.html', title: 'Termos de Uso | player·statistics' },
  { path: '/privacidade', file: 'dist/privacidade/index.html', title: 'Política de Privacidade | player·statistics' },
]

async function loadPlans() {
  const env = { ...loadEnv('production', process.cwd(), ''), ...process.env }
  if (!env.API_BASE_URL || !env.LANDING_API_TOKEN) {
    console.warn('prerender: sem API_BASE_URL/LANDING_API_TOKEN; os preços só aparecem com JavaScript')
    return []
  }
  try {
    const res = await fetch(`${env.API_BASE_URL}/api/v1/plans`, { headers: { 'x-landing-token': env.LANDING_API_TOKEN }, signal: AbortSignal.timeout(10_000) })
    if (!res.ok) throw new Error(`status ${res.status}`)
    return (await res.json()).data ?? []
  } catch (err) {
    console.warn(`prerender: API de planos indisponível (${err.message}); os preços só aparecem com JavaScript`)
    return []
  }
}

const inScript = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')

function withOffers(html, plans) {
  if (plans.length === 0) return html
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
    const data = JSON.parse(json)
    const app = data['@graph'].find((node) => node['@type'] === 'SoftwareApplication')
    app.offers = plans.map((plan) => ({ '@type': 'Offer', name: plan.name, price: (plan.priceCents / 100).toFixed(2), priceCurrency: 'BRL' }))
    return open + inScript(data) + close
  })
}

function replaceOnce(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: não achei ${from} no index.html`)
  return html.replace(from, () => to)
}

const template = await readFile('dist/index.html', 'utf8')
if (!existsSync('dist-ssr/entry-server.js')) throw new Error('prerender: rode o build do servidor antes')
const plans = await loadPlans()

for (const page of PAGES) {
  let html = withOffers(template, plans)
  html = replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root" data-path="${page.path}">${render(page.path, plans)}</div>\n    <script type="application/json" id="initial-plans">${inScript(plans)}</script>`,
  )
  if (page.title) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    html = replaceOnce(html, `<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}${page.path}" />`)
  }
  await mkdir(page.file.slice(0, page.file.lastIndexOf('/')), { recursive: true })
  await writeFile(page.file, html)
}
await rm('dist-ssr', { recursive: true })
console.log(`prerender: ${PAGES.length} páginas, ${plans.length} planos`)

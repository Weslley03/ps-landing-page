import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import plansHandler from '../api/plans'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')

const app = express()

// BFF: o browser fala só com este endpoint (mesma origem); o token fica no servidor.
app.get('/api/plans', (req, res) => {
  void plansHandler(req, res)
})

app.use(express.static(distDir, { redirect: false }))

// Páginas geradas no build; qualquer outra rota não-/api devolve o index.html.
const PAGES = ['/termos', '/privacidade']
app.get(/^\/(?!api\/).*/, (req, res) => {
  const page = PAGES.find((path) => req.path.replace(/\/$/, '') === path)
  res.sendFile(join(distDir, page ?? '', 'index.html'))
})

const port = Number(process.env.PORT ?? 4173)
app.listen(port, () => {
  console.log(`ps-landing-page running on http://localhost:${port}`)
})

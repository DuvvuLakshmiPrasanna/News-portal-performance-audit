import express from 'express'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000
const distPath = path.join(__dirname, 'dist')

// Serve the built app from the dist directory, including the GitHub Pages-style
// base path used by the generated asset URLs.
app.use('/News-portal-performance-audit', express.static(distPath))
app.use(express.static(distPath))

// SPA fallback - serve index.html for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})

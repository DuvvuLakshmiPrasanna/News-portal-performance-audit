import puppeteer from 'puppeteer'
import lighthouse from 'lighthouse'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function runLighthouseTest() {
  const reportsDir = path.join(__dirname, '../../performance-reports')
  
  // Ensure the reports directory exists
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true })
  }

  let browser = null
  try {
    // Launch browser
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })

    const serverPort = process.env.PORT || 3000
    const appUrl = `http://localhost:${serverPort}/search?q=technology`

    // Navigate to the page
    const page = await browser.newPage()
    await page.goto(appUrl, { waitUntil: 'networkidle0', timeout: 60000 })

    // Get the browser port for Lighthouse
    const wsEndpoint = browser.wsEndpoint()
    const browserPort = new URL(wsEndpoint).port

    // Run Lighthouse audit
    const { lhr } = await lighthouse(appUrl, {
      port: browserPort,
      output: 'json',
      logLevel: 'info',
      emulatedFormFactor: 'desktop',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo']
    })

    // Save the report
    const reportPath = path.join(reportsDir, 'search-lighthouse.json')
    fs.writeFileSync(reportPath, JSON.stringify(lhr, null, 2))

    // Extract and display scores
    const perfScore = (lhr.categories.performance.score * 100).toFixed(2)
    const accessScore = (lhr.categories.accessibility.score * 100).toFixed(2)

    console.log('\n✓ Search Page Lighthouse Report Generated')
    console.log(`  Performance Score: ${perfScore}/100`)
    console.log(`  Accessibility Score: ${accessScore}/100`)

    await browser.close()
  } catch (error) {
    console.error('Error running Lighthouse test for search page:', error.message)
    if (browser) await browser.close()
    process.exit(1)
  }
}

runLighthouseTest()

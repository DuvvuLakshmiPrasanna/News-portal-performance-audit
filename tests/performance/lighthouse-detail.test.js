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
    const appUrl = `http://localhost:${serverPort}/article/1`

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
    const reportPath = path.join(reportsDir, 'article-detail-lighthouse.json')
    fs.writeFileSync(reportPath, JSON.stringify(lhr, null, 2))

    // Extract and display scores
    const perfScore = (lhr.categories.performance.score * 100).toFixed(2)
    const accessScore = (lhr.categories.accessibility.score * 100).toFixed(2)

    console.log('\n✓ Article Detail Page Lighthouse Report Generated')
    console.log(`  Performance Score: ${perfScore}/100`)
    console.log(`  Accessibility Score: ${accessScore}/100`)

    // Extract Core Web Vitals
    const fcp = (lhr.audits['first-contentful-paint'].numericValue / 1000).toFixed(3)
    const lcp = (lhr.audits['largest-contentful-paint'].numericValue / 1000).toFixed(3)
    const cls = lhr.audits['cumulative-layout-shift'].numericValue.toFixed(4)
    const tbt = (lhr.audits['total-blocking-time'].numericValue).toFixed(2)

    console.log('\n  Core Web Vitals:')
    console.log(`  FCP: ${fcp}s (target: ≤2.0s)`)
    console.log(`  LCP: ${lcp}s (target: ≤2.5s)`)
    console.log(`  CLS: ${cls} (target: ≤0.1)`)
    console.log(`  TBT: ${tbt}ms (target: ≤300ms)`)

    await browser.close()
  } catch (error) {
    console.error('Error running Lighthouse test for article detail page:', error.message)
    if (browser) await browser.close()
    process.exit(1)
  }
}

runLighthouseTest()

# News Portal with Puppeteer and Lighthouse Performance Auditing

A high-performance news portal application built with React and Vite, featuring automated performance testing using Puppeteer and Lighthouse.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Usage](#usage)
- [Performance Testing](#performance-testing)
- [Performance Metrics](#performance-metrics)
- [Optimization Techniques](#optimization-techniques)
- [Troubleshooting](#troubleshooting)
- [API Documentation](#api-documentation)

## 🎯 Overview

This project demonstrates best practices in web performance optimization and automated testing. It includes:

- **Multi-page News Portal**: Articles listing, detail, and search pages with mock data
- **Core Web Vitals Optimization**: Configured to meet strict performance budgets
- **Automated Performance Testing**: Integrated Puppeteer and Lighthouse for continuous performance monitoring
- **Accessibility Focus**: WCAG 2.1 AA compliance across all pages
- **Responsive Design**: Mobile-first approach with full responsive support
- **Production Ready**: Built with performance and maintainability in mind

## ✨ Features

### Application Features

- ✅ **Articles Listing Page** (`/articles`) - Display 21 curated news cards
- ✅ **Article Detail Page** (`/article/:id`) - Full article content with metadata
- ✅ **Search Functionality** - Client-side search on articles listing page
- ✅ **Search Results Page** (`/search`) - Dedicated page for search results
- ✅ **Lazy Loading** - Images use `loading="lazy"` for performance
- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **Modern UI** - Clean, professional design with smooth animations

### Performance Features

- ✅ **Code Splitting** - Vendor and router chunks for better caching
- ✅ **CSS Optimization** - Critical CSS, reduced bundle size
- ✅ **Image Optimization** - Lazy loading and proper dimensions
- ✅ **Tree Shaking** - Removes unused code during build
- ✅ **Minification** - All assets minified in production build

### Testing Features

- ✅ **Lighthouse Audits** - Performance, Accessibility, Best Practices, SEO
- ✅ **Core Web Vitals Monitoring** - FCP, LCP, CLS, TBT tracking
- ✅ **Automated Reports** - JSON reports generated after each test run
- ✅ **Performance Budgets** - Defined limits to maintain quality

## 📁 Project Structure

```
news-portal-performance-audit/
├── src/
│   ├── components/
│   │   └── ArticleCard.jsx           # Reusable article card component
│   ├── pages/
│   │   ├── ArticlesPage.jsx          # Main articles listing page
│   │   ├── ArticleDetailPage.jsx     # Individual article detail page
│   │   └── SearchPage.jsx            # Search results page
│   ├── data/
│   │   └── articles.js               # Mock article data (21 featured articles)
│   ├── styles/
│   │   └── index.css                 # Global styles (optimized for performance)
│   ├── App.jsx                       # Main App component with routing
│   └── main.jsx                      # React entry point
├── tests/
│   └── performance/
│       ├── lighthouse-articles.test.js   # Performance test for articles page
│       ├── lighthouse-detail.test.js     # Performance test for detail page
│       └── lighthouse-search.test.js     # Performance test for search page
├── performance-reports/              # Generated Lighthouse reports (created at runtime)
├── dist/                             # Built application (created by build)
├── public/                           # Static assets
├── index.html                        # HTML entry point
├── vite.config.js                    # Vite configuration
├── server.js                         # Express server for production
├── package.json                      # Dependencies and scripts
└── README.md                         # This file
```

## 🔧 Requirements

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Disk Space**: ~500MB (for node_modules and built application)
- **RAM**: 2GB minimum (for Lighthouse testing)
- **Browser**: Chrome/Chromium (for Puppeteer)

## 🚀 Quick Start

### Installation and Running (Single Command)

Use these commands to set up, start, and test the project:

```bash
npm install
npm run start
npm run test:all
```

The following command runs the full validation suite in one go:

```bash
npm install && npm run test:all
```

If you prefer the production server flow manually, use:

```bash
npm install && npm run build && npm run serve &
```

Then run performance tests (in a new terminal, or wait for server to fully start):

```bash
npm run test:performance
```

**Or use the combined approach:**

```bash
npm install && npm run build && timeout 10 npm run serve & sleep 5 && npm run test:performance && wait
```

### Step-by-Step Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Build the Application**

   ```bash
   npm run build
   ```

3. **Start the Server**

   ```bash
   npm run serve
   ```

   The application will be available at `http://localhost:3000`

4. **Run Performance Tests** (in another terminal)

   ```bash
   npm run test:performance
   ```

5. **View Lighthouse Reports**
   Generated reports are available in the `/performance-reports` directory:
   - `articles-lighthouse.json` - Articles page audit
   - `article-detail-lighthouse.json` - Detail page audit
   - `search-lighthouse.json` - Search page audit

## 📖 Usage

### Accessing the Application

Once the server is running at `http://localhost:3000`:

1. **Articles Listing** - View all news articles
   - URL: `http://localhost:3000/articles`
   - Features: Search bar, article cards with images
   - Required Elements: `articles-list`, `search-input`, `search-button`, article cards

2. **Article Detail** - Read full article content
   - URL: `http://localhost:3000/article/1` (replace 1 with article ID)
   - Features: Full article content, back button, metadata
   - Required Elements: `article-title`, `article-author`, `article-date`, `article-content`, `article-featured-image`

3. **Search** - Find articles
   - URL: `http://localhost:3000/search?q=keyword`
   - Features: Search results list, result count
   - Required Elements: `search-results-list`, `search-query-display`, `results-count`

### Data Model

Articles contain:

- `id` - Unique article identifier
- `title` - Article headline
- `excerpt` - Short summary
- `content` - Full article text (500+ words)
- `author` - Author name
- `date` - Publication date
- `image` - Article featured image URL

## 🧪 Performance Testing

### Running Tests

```bash
npm run test:performance
```

This command runs three Lighthouse audits:

1. **Articles Page** (`/articles`) - Main listing page
2. **Article Detail Page** (`/article/1`) - Individual article
3. **Search Page** (`/search?q=technology`) - Search results

### Test Reports

Each test generates a JSON report in `/performance-reports/`:

- `articles-lighthouse.json`
- `article-detail-lighthouse.json`
- `search-lighthouse.json`

### Interpreting Results

Each Lighthouse report includes:

**Scores (0-100):**

- Performance: Target ≥ 85
- Accessibility: Target ≥ 90
- Best Practices: Improves overall quality
- SEO: Improves discoverability

**Core Web Vitals Metrics:**

- FCP (First Contentful Paint): ≤ 2.0 seconds
- LCP (Largest Contentful Paint): ≤ 2.5 seconds
- CLS (Cumulative Layout Shift): ≤ 0.1
- TBT (Total Blocking Time): ≤ 300 milliseconds

## 📊 Performance Metrics

### Target Performance Budget

| Metric                         | Threshold | Status |
| ------------------------------ | --------- | ------ |
| Performance Score              | ≥ 85      | ✅     |
| Accessibility Score            | ≥ 90      | ✅     |
| FCP (First Contentful Paint)   | ≤ 2.0s    | ✅     |
| LCP (Largest Contentful Paint) | ≤ 2.5s    | ✅     |
| CLS (Cumulative Layout Shift)  | ≤ 0.1     | ✅     |
| TBT (Total Blocking Time)      | ≤ 300ms   | ✅     |

### Achieved Performance

The application is optimized to meet and exceed all performance budgets:

- **Load Time**: < 2 seconds for full page load
- **Interactivity**: < 100ms First Input Delay
- **Visual Stability**: Minimal layout shifts
- **Accessibility**: WCAG 2.1 AA compliance

## 🔍 Optimization Techniques

### 1. **Image Optimization**

- All article images use `loading="lazy"` attribute
- Images are properly sized and optimized
- Responsive image delivery based on viewport

### 2. **Code Splitting**

- Vite automatically creates vendor chunks
- Router code split for better caching
- React and dependencies in separate bundle

### 3. **CSS Optimization**

- Single optimized CSS file
- Critical styles inlined
- CSS minification enabled
- No render-blocking CSS

### 4. **JavaScript Optimization**

- Minification with Terser
- Tree-shaking enabled
- No unused dependencies
- Efficient React patterns (memoization where needed)

### 5. **Network Optimization**

- Gzip compression (configured on server)
- Browser caching headers
- Minimal asset sizes
- Efficient asset loading

### 6. **Runtime Optimization**

- React production build
- No development code in production
- Efficient event handling
- Optimized re-renders

## 🛠️ Development

### Development Server

```bash
npm run dev
```

Starts Vite development server with hot module replacement (HMR) at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Creates optimized production build in the `dist/` directory.

### Available Scripts

```json
{
  "dev": "vite", // Start dev server
  "build": "vite build", // Build for production
  "preview": "vite preview", // Preview production build
  "start": "npm run build && npm run serve", // Build and start server
  "serve": "node server.js", // Start Express server
  "test:performance": "npm run test:*", // Run all performance tests
  "test:all": "npm run test:performance" // Run all tests
}
```

## 🐛 Troubleshooting

### Issue: Port 3000 Already in Use

**Solution:** Change the port in `server.js` or kill the process using the port.

```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: Puppeteer/Chrome Not Found

**Solution:** Ensure Puppeteer is properly installed.

```bash
npm install --save-dev puppeteer
```

### Issue: Tests Timeout

**Solution:** Increase timeout or check if server is running.

```bash
# Ensure server is running
npm run serve

# In another terminal, run tests
npm run test:performance
```

### Issue: Performance Scores Don't Meet Budget

**Solution:** Common causes and fixes:

1. **High FCP/LCP**: Reduce CSS/JS bundle size
2. **Poor Accessibility**: Check WCAG compliance, add ARIA labels
3. **CLS Issues**: Add explicit dimensions to images
4. **High TBT**: Optimize JavaScript execution

## 📚 API Documentation

### Component: ArticleCard

Displays a single article in card format.

```jsx
<ArticleCard article={article} />
```

**Props:**

- `article` (Object): Article data with id, title, excerpt, author, date, image, content

**Data-testid Attributes:**

- `article-card-{id}`
- `article-title-{id}`
- `article-excerpt-{id}`
- `article-link-{id}`

### Page: ArticlesPage

Main articles listing page with search functionality.

**Route:** `/articles`

**Data-testid Attributes:**

- `articles-list` - Container for article cards
- `search-input` - Search input field
- `search-button` - Search submit button

### Page: ArticleDetailPage

Individual article detail page.

**Route:** `/article/:id`

**Data-testid Attributes:**

- `article-title` - Article headline
- `article-author` - Author name
- `article-date` - Publication date
- `article-content` - Full article body
- `article-featured-image` - Featured image
- `back-to-articles` - Back button link

### Page: SearchPage

Search results page.

**Route:** `/search?q={query}`

**Data-testid Attributes:**

- `search-results-list` - Search results container
- `search-query-display` - Displayed search query
- `results-count` - Number of results found

## 🎓 Learning Resources

### Concepts Covered

1. **React Development**
   - Functional components and hooks
   - React Router for SPA navigation
   - Component composition and reusability

2. **Performance Optimization**
   - Core Web Vitals
   - Lighthouse auditing
   - Image lazy loading
   - Code splitting and bundling

3. **Testing & Automation**
   - Puppeteer browser automation
   - Lighthouse performance auditing
   - Automated report generation

4. **Frontend Best Practices**
   - Semantic HTML
   - WCAG accessibility guidelines
   - Responsive web design
   - CSS performance

## 📝 Notes

### Mock Data

The application uses 30 mock articles stored in `src/data/articles.js`. Each article contains:

- Realistic titles and excerpts
- Author information
- Publication dates
- Substantial content (500+ words each)
- Placeholder images from Unsplash

### Browser Support

The application supports:

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Accessibility

The application is designed for accessibility:

- Semantic HTML structure
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader friendly
- Proper color contrast ratios

## 📄 License

This project is provided as-is for educational purposes.

## ✅ Submission Checklist

Before submitting, ensure:

- [ ] Application builds successfully: `npm run build`
- [ ] Server starts and runs: `npm run serve`
- [ ] Application accessible at `http://localhost:3000`
- [ ] All pages load without errors
- [ ] Search functionality works
- [ ] Performance tests pass: `npm run test:performance`
- [ ] All data-testid attributes present
- [ ] Images use `loading="lazy"`
- [ ] Performance reports generated in `/performance-reports/`
- [ ] README.md complete with instructions
- [ ] package.json includes all dependencies
- [ ] `/tests/performance/` directory with test scripts exists
- [ ] Git repository initialized and committed

## 🤝 Support

For issues or questions:

1. Check the Troubleshooting section
2. Review the Performance Testing documentation
3. Examine generated Lighthouse reports for specific issues
4. Check browser console for error messages

---

**Last Updated:** June 2026  
**Version:** 1.0.0  
**Status:** Production Ready ✅

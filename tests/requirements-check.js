import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const checks = [
  {
    name: 'README contains install/start/test commands',
    file: path.join(rootDir, 'README.md'),
    required: ['npm install', 'npm run start', 'npm run test:performance'],
  },
  {
    name: 'Articles page has required test IDs',
    file: path.join(rootDir, 'src/pages/ArticlesPage.jsx'),
    required: ['data-testid="articles-list"', 'data-testid="search-input"', 'data-testid="search-button"'],
  },
  {
    name: 'Article detail page has required test IDs',
    file: path.join(rootDir, 'src/pages/ArticleDetailPage.jsx'),
    required: [
      'data-testid="article-title"',
      'data-testid="article-author"',
      'data-testid="article-date"',
      'data-testid="article-content"',
      'data-testid="article-featured-image"',
      'data-testid="back-to-articles"',
    ],
  },
  {
    name: 'Search page has required test IDs',
    file: path.join(rootDir, 'src/pages/SearchPage.jsx'),
    required: ['data-testid="search-results-list"', 'data-testid="search-query-display"', 'data-testid="results-count"'],
  },
  {
    name: 'Article cards use lazy loading and explicit dimensions',
    file: path.join(rootDir, 'src/components/ArticleCard.jsx'),
    required: ['loading="lazy"', 'width="400"', 'height="250"'],
  },
  {
    name: 'Article detail image uses lazy loading and explicit dimensions',
    file: path.join(rootDir, 'src/pages/ArticleDetailPage.jsx'),
    required: ['data-testid="article-featured-image"', 'loading="lazy"', 'width="400"', 'height="250"'],
  },
];

let failed = 0;

for (const check of checks) {
  if (!fs.existsSync(check.file)) {
    console.error(`FAIL: ${check.name} -> missing file ${path.relative(rootDir, check.file)}`);
    failed += 1;
    continue;
  }

  const contents = fs.readFileSync(check.file, 'utf8');
  const missing = check.required.filter((token) => !contents.includes(token));

  if (missing.length > 0) {
    console.error(`FAIL: ${check.name} -> missing ${missing.join(', ')}`);
    failed += 1;
  } else {
    console.log(`PASS: ${check.name}`);
  }
}

if (failed > 0) {
  console.error(`\n${failed} requirement check(s) failed.`);
  process.exit(1);
}

console.log('\nAll requirement checks passed.');

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: rootDir,
      stdio: 'inherit',
      shell: true,
      env: process.env,
      ...options,
    });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(' ')} exited with code ${code}`));
    });
  });
}

async function waitForServer(url, timeoutMs = 120000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
      // Retry until the server responds.
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  throw new Error(`Server did not become ready at ${url} within ${timeoutMs}ms`);
}

async function main() {
  console.log('Building the production app...');
  await run('npm', ['run', 'build']);

  const port = '3100';
  const server = spawn('node', ['server.js'], {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, PORT: port },
  });

  let exited = false;

  server.on('exit', (code) => {
    exited = true;
    if (code !== 0) {
      console.error(`Server exited unexpectedly with code ${code}`);
    }
  });

  try {
    await waitForServer(`http://localhost:${port}/articles`);
    console.log('Server is ready. Running Lighthouse audits...');
    await run('node', ['tests/performance/lighthouse-articles.test.js'], { env: { ...process.env, PORT: port } });
    await run('node', ['tests/performance/lighthouse-detail.test.js'], { env: { ...process.env, PORT: port } });
    await run('node', ['tests/performance/lighthouse-search.test.js'], { env: { ...process.env, PORT: port } });
  } finally {
    if (!exited) {
      server.kill('SIGTERM');
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (!server.killed) {
        server.kill('SIGKILL');
      }
    }
  }
}

main().catch((error) => {
  console.error('Performance test run failed:', error.message);
  process.exit(1);
});

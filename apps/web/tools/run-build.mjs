import { execSync } from 'node:child_process';

try {
  execSync('node tools/generate-llms.js', { stdio: 'inherit' });
} catch (err) {
  console.warn('Notice: generate-llms.js skipped:', err.message);
}

execSync('npx vite build --outDir ../../dist/apps/web', { stdio: 'inherit' });

execSync('node tools/prerender.js', { stdio: 'inherit' });

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function patchViteConfig() {
  const viteConfigPath = path.join(
    rootDir,
    'node_modules',
    'slidev-addon-citations',
    'vite.config.ts'
  );

  if (!fs.existsSync(viteConfigPath)) {
    return;
  }

  let content = fs.readFileSync(viteConfigPath, 'utf8');
  let changed = false;

  if (content.includes("'sync-fetch'")) {
    content = content.replaceAll("'sync-fetch'", "'sync-fetch-undici'");
    changed = true;
  }
  if (content.includes("'slidev-addon-citations > sync-fetch'")) {
    content = content.replaceAll(
      "'slidev-addon-citations > sync-fetch'",
      "'slidev-addon-citations > sync-fetch-undici'"
    );
    changed = true;
  }
  if (content.includes("'fetch-ponyfill'")) {
    content = content.replace(/'fetch-ponyfill',?\s*/g, '');
    changed = true;
  }
  if (content.includes("'slidev-addon-citations > fetch-ponyfill'")) {
    content = content.replace(/'slidev-addon-citations > fetch-ponyfill',?\s*/g, '');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(viteConfigPath, content, 'utf8');
    console.log('[patch-citations-addon] Patched slidev-addon-citations/vite.config.ts');
  }
}

function patchSyncFetchUndici() {
  const browserJsPath = path.join(
    rootDir,
    'node_modules',
    'sync-fetch-undici',
    'browser.js'
  );

  if (!fs.existsSync(browserJsPath)) {
    return;
  }

  let content = fs.readFileSync(browserJsPath, 'utf8');
  if (!content.includes('syncFetch.default = syncFetch')) {
    content = content.replace(
      'module.exports = syncFetch',
      'syncFetch.default = syncFetch\nmodule.exports = syncFetch'
    );
    fs.writeFileSync(browserJsPath, content, 'utf8');
    console.log('[patch-citations-addon] Patched sync-fetch-undici/browser.js for ESM default export');
  }
}

try {
  patchViteConfig();
  patchSyncFetchUndici();
} catch (error) {
  console.warn('[patch-citations-addon] Warning during patch:', error.message);
}

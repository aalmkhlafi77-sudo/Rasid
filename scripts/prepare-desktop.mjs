import {
  cp,
  mkdir,
  rm,
  readFile,
  writeFile
} from 'node:fs/promises';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DESKTOP_ASSETS = [
  'index.html',
  'styles.css',
  'app.js',
  'clipboard.js',
  'shortcuts.js',
  'result-actions.js',
  'calculator.js',
  'results.js',
  'session.js',
  'icon.svg'
];

export async function prepareDesktop({ sourceDir, targetDir }) {
  await rm(targetDir, { recursive: true, force: true });
  await mkdir(targetDir, { recursive: true });

  for (const name of DESKTOP_ASSETS) {
    await cp(
      path.join(sourceDir, name),
      path.join(targetDir, name)
    );
  }

  const desktopIndexPath = path.join(targetDir, 'index.html');
  const html = await readFile(desktopIndexPath, 'utf8');

  const desktopHtml = html.replace(
    /<!-- PWA_ONLY_START -->[\s\S]*?<!-- PWA_ONLY_END -->\s*/g,
    ''
  );

  await writeFile(desktopIndexPath, desktopHtml, 'utf8');
}

const currentFile = fileURLToPath(import.meta.url);

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === currentFile
) {
  const root = path.resolve(path.dirname(currentFile), '..');

  await prepareDesktop({
    sourceDir: root,
    targetDir: path.join(root, 'dist')
  });
}

/**
 * Build static export and zip only `dist/` for Hostinger (Windows-safe archive).
 *
 *   npm run package:hostinger
 *
 * Upload and extract artbeatify-hostinger.zip in Hostinger File Manager,
 * or upload the contents of dist/ into public_html.
 */
import { execFileSync, execSync } from 'node:child_process';
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const outDir = join(root, 'dist');
const zipPath = join(root, 'artbeatify-hostinger.zip');

execSync('npm run build', { cwd: root, stdio: 'inherit', env: process.env });

if (!existsSync(join(outDir, 'index.html'))) {
  console.error('Build did not produce dist/index.html — check next.config.mjs (output: export).');
  process.exit(1);
}

if (existsSync(zipPath)) rmSync(zipPath);

if (process.platform === 'win32') {
  // Windows has no zip command; its built-in tar (bsdtar) writes zips with the
  // forward-slash paths Hostinger needs. Full path, so Git's GNU tar is not picked up.
  const tar = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe');
  execFileSync(
    tar,
    ['-a', '-c', '-f', zipPath, '--exclude', '.DS_Store', '--exclude', '._*', '--exclude', '__MACOSX', ...readdirSync(outDir)],
    { cwd: outDir, stdio: 'inherit' },
  );
} else {
  // COPYFILE_DISABLE stops macOS from adding AppleDouble (._*) entries that break Windows extract.
  execSync(`COPYFILE_DISABLE=1 zip -r -X "${zipPath}" . -x "*.DS_Store" -x "*/._*" -x "*/__MACOSX/*"`, {
    cwd: outDir,
    stdio: 'inherit',
    shell: '/bin/bash',
  });
}

console.log(`\nReady for Hostinger: ${zipPath}`);
console.log('In hPanel → Files → public_html: upload this zip, extract, delete the zip file.');

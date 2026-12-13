import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = join(import.meta.dirname, '..');
const directory = join(root, 'packages', 'cc-extension-cyclo');
const manifestPath = join(directory, 'volix.extension.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
if (typeof manifest?.version !== 'string') {
  throw new Error(`Missing or invalid version in ${manifestPath}`);
}

const cli = fileURLToPath(import.meta.resolve('@changesets/cli/bin.js'));
execFileSync(process.execPath, [cli, 'version', ...process.argv.slice(2)], { cwd: root, stdio: 'inherit' });

const { version } = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
if (manifest.version !== version) {
  manifest.version = version;
  writeFileSync(manifestPath, `${JSON.stringify(manifest, undefined, 2)}\n`);
}

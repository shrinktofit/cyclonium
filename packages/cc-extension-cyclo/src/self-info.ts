import { resolve } from 'node:path';
import manifest from '#volix.extension.json' with { type: 'json' };

export const selfPackagePath = resolve(__dirname, '..');

export const selfMetadata = {
  extensionId: manifest.id,
  title: manifest.title,
  version: manifest.version,
};

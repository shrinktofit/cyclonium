import manifest from '#volix.extension.json' with { type: 'json' };

export const selfMetadata = {
  extensionId: manifest.id,
  title: manifest.title,
  version: manifest.version,
};

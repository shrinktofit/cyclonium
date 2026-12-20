import { logger } from './logger.js';
import { selfMetadata } from './self-info.js';
import { assetHandlers } from './contributions/asset-db/asset-handlers.js';

function activate() {
  logger.debug(`${selfMetadata.title} loaded`);
  return {
    deactivate() {
      logger.debug(`${selfMetadata.title} unloaded`);
    },
  };
}

export default {
  activate,
  contributions: {
    'volix.asset-db': {
      'script': import.meta.resolve('./contributions/asset-db/register.js'),
      'asset-handler': assetHandlers.map(({ register: handler, name, extnames }) => ({
        handler,
        name,
        extnames,
      })),
      'mount': {
        path: 'mount/assets',
      },
    },
    'volix.scene': {
      script: import.meta.resolve('./contributions/scene/contribution.js'),
    },
  },
};

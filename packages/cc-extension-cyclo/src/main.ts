import { logger } from './logger.js';
import { selfMetadata } from './self-info.js';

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
  creator: {
    extensionName: 'cc-extension-cyclo',
    hookScript: './dist/hooks.cjs',
  },
};

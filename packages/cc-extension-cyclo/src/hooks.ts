import { assetHandlers } from './contributions/asset-db/asset-handlers.js';
import { logger } from './logger.js';
import { mergeContributions } from '@cyclonium/cc-extension-utils/extension';
import assetDBContributionScript from './contributions/asset-db/register.js?contribution-script';
import sceneContributionScript from './contributions/scene/contribution.js?contribution-script';

type ExtensionContributions = Record<`${string}.${string}`, unknown>;

export function register(info: {
  contributions?: ExtensionContributions;
}): void {
  const contributions = getContributions();
  mergeContributions(info.contributions ??= {}, contributions);
  logger.debug(`registered contributions: ${JSON.stringify(contributions, undefined, 2)}`);
}

function getContributions(): ExtensionContributions {
  return {
    'volix.asset-db': {
      'script': assetDBContributionScript,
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
      script: sceneContributionScript,
    },
  };
}

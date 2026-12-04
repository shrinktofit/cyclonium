import { LogChannel } from '@volixworks/editor-sdk/logging';
import { selfExtensionName, selfMetadata, selfPackageJson } from './self-info.js';

export const logger = new LogChannel(
  selfExtensionName + '-' + selfPackageJson.version,
  { extensionId: selfMetadata.extensionId },
);

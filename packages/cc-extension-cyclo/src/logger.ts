import { LogChannel } from '@volixworks/editor-sdk/logging';
import { selfMetadata } from './self-info.js';

export const logger = new LogChannel(
  `${selfMetadata.title}-${selfMetadata.version}`,
  { extensionId: selfMetadata.extensionId },
);

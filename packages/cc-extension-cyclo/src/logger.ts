import { Logger } from '@volixworks/editor-sdk/logging';
import { selfMetadata } from './self-info.js';

export const logger = new Logger(
  `${selfMetadata.title}-${selfMetadata.version}`,
  { extensionId: selfMetadata.extensionId },
);

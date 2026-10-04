import type { Metadata } from 'next';
import type { Language } from './language';
import { translate } from './translate';
export function localizeMetadata(metadata: Metadata, language: Language): Metadata {
  const title = typeof metadata.title === 'string' ? translate(metadata.title, language) : metadata.title && 'default' in metadata.title ? {...metadata.title, default:translate(metadata.title.default,language)} : metadata.title;
  return {...metadata,title,description:metadata.description ? translate(metadata.description,language) : metadata.description};
}

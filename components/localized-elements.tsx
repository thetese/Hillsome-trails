'use client';
import { createElement } from 'react';
import { useLanguage } from './language';
export function LocalizedTag({ as, ...props }: { as: keyof React.JSX.IntrinsicElements; children?: React.ReactNode; [key: string]: unknown }) {
  const { t } = useLanguage();
  const localized = { ...props };
  for (const key of ['aria-label', 'title', 'placeholder', 'alt']) if (typeof localized[key] === 'string') localized[key] = t(localized[key] as string);
  return createElement(as, localized);
}

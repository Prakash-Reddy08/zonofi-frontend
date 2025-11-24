import { I18nNamespace, i18nService } from '@zonofi/i18n';
import { isArray, isNil, isString } from 'lodash';
import React, { PropsWithChildren } from 'react';

interface EmptySectionViewProps<T> {
  path: string[];
  title: string;
  namespace: I18nNamespace;
  data: T;
}

export const EmptySectionView = <T,>({
  data,
  children,
  namespace,
  path,
  title,
}: PropsWithChildren<EmptySectionViewProps<T>>): React.ReactNode => {
  const t = i18nService.createScopedTranslator(namespace);
  const translationKey = [...path, 'emptyStates', title];

  const value = t(translationKey, title);

  if (
    !data ||
    isNil(data) ||
    ((isString(data) || isArray(data)) && data.length === 0)
  )
    return <span className="no-data-text primary-font-regular">{value}</span>;

  return children;
};

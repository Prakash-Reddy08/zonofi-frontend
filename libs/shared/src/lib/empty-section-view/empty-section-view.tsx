import { I18nNamespace } from '@zonofi/i18n';
import { isArray, isNil, isString } from 'lodash';
import React, { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation(namespace);
  const translationKey = [...path, 'emptyStates', title].join('.');

  const value = t(translationKey, title);

  console.log(
    data,
    !data ||
      isNil(data) ||
      ((isString(data) || isArray(data)) && data.length === 0),
    'EmptySectionView'
  );

  if (
    !data ||
    isNil(data) ||
    ((isString(data) || isArray(data)) && data.length === 0)
  )
    return <span className="no-data-text primary-font-regular">{value}</span>;

  return children;
};

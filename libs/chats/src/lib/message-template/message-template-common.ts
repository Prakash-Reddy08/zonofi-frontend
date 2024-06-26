import { ReactNode } from 'react';
import { Components } from '../schema';

type TemplateComponentsType = 'header' | 'image' | 'body';
export type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (component: Components) => ReactNode
>;

export const renderComponent = (
  component: Components,
  templates: TemplateComponentsProps
): ReactNode => {
  const { type, format, parameters = [] } = component;
  switch (type) {
    case 'HEADER':
      if (format === 'IMAGE' && parameters.length > 0) {
        return templates['image'](component);
      } else return templates['header'](component);
    case 'BODY':
      if (format === 'IMAGE' && parameters.length > 0) {
        return templates['image'](component);
      } else return templates['body'](component);
    default:
      return null;
  }
};

export const replacePlaceholders = (text: string, params: string[]) => {
  params.forEach((param, index) => {
    const placeholder = `{{${index + 1}}}`;
    text = text.split(placeholder).join(param);
  });
  return text;
};

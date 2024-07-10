import { MsgTemplate } from '@zonofi/common';
import { isEmpty } from 'lodash';
import { ReactNode } from 'react';

type TemplateComponentsType = 'image' | 'header' | 'body' | 'imageWithHeader';
export type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (templateName: string, text: string, extra?: string) => ReactNode
>;

export const renderComponent = (
  template: MsgTemplate,
  templateUI: TemplateComponentsProps
): ReactNode[] => {
  const templateValues = Object.entries(template)?.[0];
  const templateName = templateValues?.[0] || '';
  const currentTemplate = templateValues?.[1];
  const { components = [], params = [] } = currentTemplate || {};
  const getParams = (type: string): string[] => {
    const { parameters = [] } =
      params.find((x) => x.type === type.toLowerCase()) || {};
    return parameters.map(({ type, text = '', image }) => {
      switch (type) {
        case 'text':
          return text;
        case 'image':
          return image?.link || '';
        default:
          return '';
      }
    });
  };
  const ui: ReactNode[] = components.map(({ type, format, text = '' }) => {
    switch (type) {
      case 'HEADER': {
        const headerParams = getParams('HEADER');
        const result = replacePlaceholders(text, headerParams);
        const imgUrl = headerParams[0];
        if (format === 'IMAGE') {
          if (isEmpty(text)) return templateUI['image'](templateName, imgUrl);
          return templateUI['imageWithHeader'](templateName, imgUrl, result);
        }
        return templateUI['header'](templateName, result);
      }
      case 'BODY': {
        const bodyParams = getParams('BODY');
        const result = replacePlaceholders(text, bodyParams);

        return templateUI['body'](templateName, result);
      }
      case 'BUTTONS':
      default:
        return null;
    }
  });
  return ui;
};

const replacePlaceholders = (text: string, params: string[]) => {
  params.forEach((param, index) => {
    const placeholder = `{{${index + 1}}}`;
    text = text.split(placeholder).join(param);
  });
  return text;
};

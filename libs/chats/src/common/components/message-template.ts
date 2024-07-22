import { MappedTemplate, MsgTemplate, Template } from '@zonofi/common';
import { isEmpty, isUndefined, startCase } from 'lodash';
import { ReactNode } from 'react';
import { replacePlaceholders } from '../functions';

export type TemplateKeys =
  | 'billed_order'
  | 'order_confirmed_seller'
  | 'order_submitted'
  | 'order_modified'
  | 'new_order_created'
  | 'payment_request_with_invoices'
  | 'payment_request_with_amount'
  | 'payment_confirmation'
  | 'invoice_list'
  | 'price_list'
  | 'unknown';

export type TemplateButtonKeys =
  | 'view_order'
  | 'upload_invoice'
  | 'view_invoice';

type TemplateComponentsType =
  | 'image'
  | 'header'
  | 'body'
  | 'document'
  | 'imageHeader'
  | 'documentHeader';

export interface FileParams {
  link?: string;
  filename?: string;
}

export type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (templateName: string, text: string, extra?: FileParams[]) => ReactNode
>;

const mapComponentsToParams = (template: Template): MappedTemplate => {
  const { components = [], params = [] } = template;
  return components.map(({ type, text, format }) => {
    const { parameters = [] } =
      params.find((x) => x.type === type.toLowerCase()) || {};
    return { type, text, format, parameters };
  });
};

export const renderComponent = (
  template: MsgTemplate,
  templateUI: TemplateComponentsProps
): ReactNode[] => {
  const templateValues = Object.entries(template)?.[0];
  const temp = templateValues?.[0] || '';
  const templateName = temp.split('_').map(startCase).join(' ');
  const currentTemplate = templateValues?.[1];
  const data = mapComponentsToParams(currentTemplate);

  const ui: ReactNode[] = data.map(({ type, text = '', parameters }) => {
    const textParameters = parameters
      .map(({ text }) => text)
      .filter((x) => !isUndefined(x));
    const imageParameters: FileParams[] = parameters
      .map(({ image }) => image)
      .filter((x) => !isUndefined(x));
    const documentParameters: FileParams[] = parameters
      .map(({ document }) => document)
      .filter((x) => !isUndefined(x));

    let templateType: TemplateComponentsType = 'body';

    switch (type) {
      case 'HEADER':
        if (!isEmpty(text)) {
          if (imageParameters.length > 0) templateType = 'imageHeader';
          else if (documentParameters.length > 0)
            templateType = 'documentHeader';
          else templateType = 'header';
        } else {
          if (imageParameters.length > 0) templateType = 'image';
          else if (documentParameters.length > 0) templateType = 'document';
        }
        break;
      case 'BODY':
        templateType = 'body';
        break;
      default:
        break;
    }

    const result = replacePlaceholders(text, textParameters);
    return templateUI[templateType](templateName, result, [
      ...imageParameters,
      ...documentParameters,
    ]);
  });
  return ui;
};

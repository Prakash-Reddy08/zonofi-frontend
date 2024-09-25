import { MappedTemplate, MsgTemplate, Template } from '@zonofi/common';
import { isUndefined, startCase } from 'lodash';
import { ReactNode, useMemo } from 'react';
import { replacePlaceholders } from '../functions';
import { FileParams } from './interface';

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
  | 'payment_received'
  | 'campaign'
  | 'media'
  | 'seller_send_dispatch_note_zono_digital_qa'
  | 'unknown';

export type TemplateButtonKeys =
  | 'view_order'
  | 'upload_invoice'
  | 'view_invoice'
  | 'download_invoice'
  | 'confirm_payment'
  | 'reject_payment'
  | 'review_invoice'
  | 'view_dispatch';

type TemplateComponentsType = 'image' | 'header' | 'body' | 'document';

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

export const useRenderComponent = (
  template: MsgTemplate,
  templateUI: TemplateComponentsProps
): ReactNode[] => {
  const renderComponent = useMemo(() => {
    const templateValues = Object.entries(template)?.[0];
    const temp = templateValues?.[0] || '';
    const templateName = temp.split('_').map(startCase).join(' ');
    const currentTemplate = templateValues?.[1];
    const data = mapComponentsToParams(currentTemplate);

    const ui: ReactNode[] = data.map(
      ({ type, text = '', parameters }, index) => {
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
            if (imageParameters.length > 0) templateType = 'image';
            else if (documentParameters.length > 0) templateType = 'document';
            else templateType = 'header';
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
      }
    );
    return ui;
  }, [template, templateUI]);

  return renderComponent;
};

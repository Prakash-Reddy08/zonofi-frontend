import { MappedTemplate, MsgTemplate, Template } from '@zonofi/common';
import { isNull, isUndefined, startCase } from 'lodash';
import { ReactNode, useMemo } from 'react';
import { replacePlaceholders } from '../functions';
import { FileParams, GenerateLinkParams } from './interface';
import { BannerTypeKeys } from '../types';

type TemplateComponentsType =
  | 'video'
  | 'image'
  | 'header'
  | 'body'
  | 'document'
  | 'banner'
  | 'footer'
  | 'button';

export type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (templateName: string, text: string, extra?: FileParams[]) => ReactNode
>;

const mapComponentsToParams = (template: Template): MappedTemplate => {
  const { components = [], params = [] } = template;
  return components.map(({ type, text, format }) => {
    const { parameters = [] } =
      params.find((x) => x.type.toLowerCase() === type.toLowerCase()) || {};
    return { type, text, format, parameters };
  });
};

export const useRenderComponent = (
  template: MsgTemplate,
  bannerData: {
    type: BannerTypeKeys;
    timetoken: string;
  } | null,
  templateUI: TemplateComponentsProps,
  generateFileUrlPayload?: (
    mimeType: 'image' | 'document'
  ) => GenerateLinkParams
): ReactNode[] => {
  const renderComponent = useMemo(() => {
    const templateValues = Object.entries(template)?.[0];
    const temp = templateValues?.[0] || '';
    const templateName = temp.split('_').map(startCase).join(' ');
    const currentTemplate = templateValues?.[1];
    const data = mapComponentsToParams(currentTemplate);
    const ui: ReactNode[] = [];
    data.forEach(({ type, text = '', parameters }) => {
      const textParameters = parameters
        .map(({ text }) => text)
        .filter((x) => !isUndefined(x));
      const imageParameters: FileParams[] = parameters
        .map(({ image }) => image)
        .filter((x) => !isUndefined(x))
        .filter(({ link }) => !isUndefined(link))
        .map((item) => ({
          ...item,
          generateLinkParams: generateFileUrlPayload?.('image'),
        }));
      const videoParameters: FileParams[] = parameters
        .map(({ video }) => video)
        .filter((x) => !isUndefined(x))
        .filter(({ link }) => !isUndefined(link))
        .map((item) => ({
          ...item,
          generateLinkParams: generateFileUrlPayload?.('document'),
        }));
      const documentParameters: FileParams[] = parameters
        .map(({ document }) => document)
        .filter((x) => !isUndefined(x))
        .filter(({ link }) => !isUndefined(link))
        .map((item) => ({
          ...item,
          generateLinkParams: generateFileUrlPayload?.('document'),
        }));

      let templateType: TemplateComponentsType = 'body';

      switch (type) {
        case 'HEADER':
          if (imageParameters.length > 0) templateType = 'image';
          else if (videoParameters.length > 0) templateType = 'video';
          else if (documentParameters.length > 0) templateType = 'document';
          else templateType = 'header';
          break;
        case 'BODY':
          templateType = 'body';
          break;
        case 'FOOTER':
          templateType = 'footer';
          break;
        case 'BUTTONS':
          templateType = 'button';
          break;
        default:
          break;
      }

      const result = replacePlaceholders(text, textParameters);
      const element = templateUI[templateType](templateName, result, [
        ...videoParameters,
        ...imageParameters,
        ...documentParameters,
      ]);
      if (!isNull(bannerData) && templateType === 'body') {
        const { type, timetoken } = bannerData;
        const element = templateUI['banner'](type, timetoken);
        ui.push(element);
      }
      ui.push(element);
    });
    return ui;
  }, [bannerData, template, templateUI]);

  return renderComponent;
};

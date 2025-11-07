import React, { ReactNode, useMemo } from 'react';
import {
  MappedTemplate,
  MsgTemplate,
  Template,
  Parameters,
} from '../schema/message/inferface';
import {
  BannerTypeKeys,
  FileParams,
  GenerateLinkParams,
} from '../types/interface';
import { isNull, startCase } from 'lodash';
import { replacePlaceholders } from '../functions/replace-placeholders';
import { getChatWidgetTheme, useAppSelector } from '@zonofi/simulator-store';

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

const extractParameters = (
  parameters: Parameters[],
  generateFileUrlPayload?: (
    mimeType: 'image' | 'document'
  ) => GenerateLinkParams
) => {
  const textParameters: string[] = [];
  const imageParameters: FileParams[] = [];
  const videoParameters: FileParams[] = [];
  const documentParameters: FileParams[] = [];

  parameters.forEach(({ text, image, document, video }) => {
    if (text && text.trim().length > 0) {
      textParameters.push(text);
    }
    if (image && image.link) {
      imageParameters.push({
        ...image,
        generateLinkParams: generateFileUrlPayload?.('image'),
      });
    }
    if (document && document.link) {
      documentParameters.push({
        ...document,
        generateLinkParams: generateFileUrlPayload?.('document'),
      });
    }
    if (video && video.link) {
      videoParameters.push({
        ...video,
        generateLinkParams: generateFileUrlPayload?.('document'),
      });
    }
  });

  return {
    textParameters,
    imageParameters,
    videoParameters,
    documentParameters,
  };
};

export const useRenderTemplateUi = (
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
  const chatWidgetTheme = useAppSelector(getChatWidgetTheme);
  const renderComponent = useMemo(() => {
    const templateValues = Object.entries(template)?.[0];
    const temp = templateValues?.[0] || '';
    const templateName = temp.split('_').map(startCase).join(' ');
    const currentTemplate = templateValues?.[1];
    const data = mapComponentsToParams(currentTemplate);
    const ui: ReactNode[] = [];

    data.forEach(({ type, text = '', parameters }) => {
      const {
        documentParameters,
        imageParameters,
        textParameters,
        videoParameters,
      } = extractParameters(parameters, generateFileUrlPayload);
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

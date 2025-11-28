import { ReactNode, useMemo } from 'react';
import {
  MappedTemplate,
  MsgTemplate,
  Template,
  Parameters,
  ContactItem,
  LocationItem,
} from '../schema/message/inferface';
import {
  BannerTypeKeys,
  FileParams,
  GenerateLinkParams,
} from '../types/interface';
import { isNull, startCase } from 'lodash';
import { replacePlaceholders } from '../functions/replace-placeholders';
import { MessageType } from '../schema/message/enum';

type TemplateComponentsType =
  | 'video'
  | 'image'
  | 'header'
  | 'body'
  | 'document'
  | 'banner'
  | 'footer'
  | 'button'
  | 'location'
  | 'audio'
  | 'contact';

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
  const audioParameters: FileParams[] = [];

  parameters.forEach(({ text, image, document, video, audio }) => {
    if (text && text.trim().length > 0) {
      textParameters.push(text);
    }
    if (image) {
      imageParameters.push({
        ...image,
        generateLinkParams: generateFileUrlPayload?.('image'),
      });
    }
    if (document) {
      documentParameters.push({
        ...document,
        generateLinkParams: generateFileUrlPayload?.('document'),
      });
    }
    if (video) {
      videoParameters.push({
        ...video,
        generateLinkParams: generateFileUrlPayload?.('document'),
      });
    }
    if (audio) {
      audioParameters.push({
        ...audio,
        generateLinkParams: generateFileUrlPayload?.('document'),
      });
    }
  });

  return {
    textParameters,
    imageParameters,
    videoParameters,
    documentParameters,
    audioParameters,
  };
};

export const useRenderTemplateUi = (
  template: MsgTemplate,
  bannerData: {
    type: BannerTypeKeys;
    timetoken: string;
  } | null,
  templateUI: TemplateComponentsProps,
  msgType?: MessageType,
  generateFileUrlPayload?: (
    mimeType: 'image' | 'document'
  ) => GenerateLinkParams,
  locationData?: LocationItem,
  contactData?: ContactItem | ContactItem[]
): ReactNode[] => {
  const renderComponent = useMemo(() => {
    // Handle location messages with empty template
    if (msgType === MessageType.LOCATION) {
      const locationElement = templateUI['location'](
        '',
        `${locationData?.latitude}, ${locationData?.longitude}`,
        locationData as any // Location data passed as extra parameter
      );
      return locationElement ? [locationElement] : [];
    }

    // Handle contact messages with empty template
    // Handle both 'contact' (singular) and 'contacts' (plural) message types
    if (
      (msgType === MessageType.CONTACT || msgType === MessageType.CONTACTS) &&
      contactData
    ) {
      const contactElement = templateUI['contact'](
        '',
        '',
        contactData as any // Contact data passed as extra parameter
      );
      return contactElement ? [contactElement] : [];
    }

    // If contactData exists, prioritize contact rendering over template
    if (
      (msgType === MessageType.CONTACT || msgType === MessageType.CONTACTS) &&
      contactData
    ) {
      const contactElement = templateUI['contact'](
        '',
        '',
        contactData as any // Contact data passed as extra parameter
      );
      return contactElement ? [contactElement] : [];
    }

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
        audioParameters,
      } = extractParameters(parameters, generateFileUrlPayload);

      let templateType: TemplateComponentsType = 'body';

      // ✅ Special condition for invoice/dispatch
      const isDocMessage =
        msgType &&
        [MessageType.INVOICE, MessageType.DISPATCH].includes(msgType);

      switch (type) {
        case 'HEADER':
          if (
            isDocMessage &&
            (imageParameters.length > 0 || documentParameters.length > 0)
          ) {
            templateType = 'document';
          } else if (imageParameters.length > 0) {
            templateType = 'image';
          } else if (videoParameters.length > 0) {
            templateType = 'video';
          } else if (audioParameters.length > 0) {
            templateType = 'audio';
          } else if (documentParameters.length > 0) {
            templateType = 'document';
          } else {
            templateType = 'header';
          }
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
        ...audioParameters,
      ]);

      if (!isNull(bannerData) && templateType === 'body') {
        const { type, timetoken } = bannerData;
        const bannerElement = templateUI['banner'](type, timetoken);
        ui.push(bannerElement);
      }

      ui.push(element);
    });

    return ui;
  }, [bannerData, template, templateUI, msgType, locationData, contactData]); // ✅ include msgType, locationData, and contactData in deps

  return renderComponent;
};

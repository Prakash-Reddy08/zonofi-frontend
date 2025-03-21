import { useEffect, useState } from 'react';
import {
  CampaignDetails,
  TemplateComponent,
  getTemplateData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TemplateComponentTypeEnum } from '../../helper';

export const useTemplateBody = (campaignDetails?: CampaignDetails) => {
  const template = campaignDetails?.template;
  const templateState = useAppSelector(getTemplateData);
  const [templateBodyPart, setTemplateBodyPart] = useState<TemplateComponent>();

  useEffect(() => {
    let bodyPart;

    if (template) {
      try {
        const parsedTemplate = JSON.parse(template);
        bodyPart = parsedTemplate.components.find(
          (item: { type: TemplateComponentTypeEnum }) =>
            item.type === TemplateComponentTypeEnum.body
        );
      } catch (error) {
        console.error('Error parsing template:', error);
      }
    } else {
      bodyPart = templateState?.components.find(
        (item) => item.type === TemplateComponentTypeEnum.body
      );
    }

    setTemplateBodyPart(bodyPart);
  }, [template, templateState]);

  return { template, templateBodyPart };
};

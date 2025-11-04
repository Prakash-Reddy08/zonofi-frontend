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
        bodyPart = template?.components?.find(
          (item) =>
            item.type === (TemplateComponentTypeEnum.body as unknown as string)
        );
      } catch (error) {
        console.log('Error parsing template:', error);
      }
    } else {
      bodyPart = templateState?.components?.find(
        (item) =>
          item.type === (TemplateComponentTypeEnum.body as unknown as string)
      );
    }

    setTemplateBodyPart(bodyPart);
  }, [template, templateState]);

  return { template, templateBodyPart };
};

import { useMemo } from 'react';
import { isEmpty } from 'lodash';
import {
  getTemplateCampaignType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TemplateTypeEnum } from '../../../types';

export const useContinueButtonState = ({
  campaignName,
  mediaFile,
  bodyPartKeysData,
}: {
  campaignName: string;
  mediaFile: { path: string; type: string } | null;
  bodyPartKeysData: Array<{ key: string; value: string; label: string }>;
}) => {
  const templateType = useAppSelector(getTemplateCampaignType);

  return useMemo(() => {
    const hasEmptyBodyPartValues = bodyPartKeysData.some((part) => {
      if (isEmpty(part.value)) return true;
      if (part.value === 'custom_message' && isEmpty(part.label)) return true;

      return false;
    });

    const shouldCheckMediaFile = templateType === TemplateTypeEnum.ONE_FORM;

    return (
      !campaignName ||
      (shouldCheckMediaFile && !mediaFile) ||
      hasEmptyBodyPartValues ||
      campaignName.length < 3
    );
  }, [bodyPartKeysData, templateType, campaignName, mediaFile]);
};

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
  ctwaInfo,
  isCTWAEnabled,
}: {
  campaignName: string;
  mediaFile: { path: string; type: string } | null;
  bodyPartKeysData: Array<{ key: string; value: string }>;
  ctwaInfo: { adId: string; postId: string };
  isCTWAEnabled: boolean;
}) => {
  const templateType = useAppSelector(getTemplateCampaignType);

  return useMemo(() => {
    const hasEmptyBodyPartValues = bodyPartKeysData.some((part) =>
      isEmpty(part.value)
    );
    const hasEmptyCtwaInfo = isCTWAEnabled
      ? isEmpty(ctwaInfo.adId) || isEmpty(ctwaInfo.postId)
      : false;
    const shouldCheckMediaFile = templateType === TemplateTypeEnum.ONE_FORM;

    return (
      !campaignName ||
      (shouldCheckMediaFile && !mediaFile) ||
      hasEmptyBodyPartValues ||
      hasEmptyCtwaInfo ||
      campaignName.length < 3
    );
  }, [
    bodyPartKeysData,
    isCTWAEnabled,
    ctwaInfo.adId,
    ctwaInfo.postId,
    templateType,
    campaignName,
    mediaFile,
  ]);
};

import { useMemo } from 'react';
import { isEmpty } from 'lodash';
import { TemplateTypeEnum } from '../../helper';
import {
  getTemplateCampaignType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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
    const shouldCheckMediafile = templateType === TemplateTypeEnum.ONE_FORM;

    return (
      !campaignName ||
      (shouldCheckMediafile && !mediaFile) ||
      hasEmptyBodyPartValues ||
      hasEmptyCtwaInfo ||
      campaignName.length < 3
    );
  }, [
    campaignName,
    mediaFile,
    bodyPartKeysData,
    ctwaInfo,
    isCTWAEnabled,
    templateType,
  ]);
};

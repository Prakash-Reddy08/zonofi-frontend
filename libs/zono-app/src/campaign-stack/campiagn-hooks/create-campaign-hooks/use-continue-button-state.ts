import { useMemo } from 'react';
import { isEmpty } from 'lodash';
import { TemplateTypeEnum } from '../../helper';

export const useContinueButtonState = ({
  campaignName,
  mediaFile,
  bodyPartKeysData,
  ctwaInfo,
  isCTWAEnabled,
  templateType,
}: {
  campaignName: string;
  mediaFile: { path: string; type: string } | null;
  bodyPartKeysData: Array<{ key: string; value: string }>;
  ctwaInfo: { adId: string; postId: string };
  isCTWAEnabled: boolean;
  templateType: string;
}) => {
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

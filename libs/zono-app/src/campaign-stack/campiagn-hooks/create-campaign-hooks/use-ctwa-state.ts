import { useEffect, useMemo, useState } from 'react';
import { Strings } from '../../../constants';
import { valueRequired } from '@zonofi/common';
import { InputKeyboardType } from '../../../types';
import { CampaignDetails } from '@zonofi/seller-rtk-store';

export const useCTWAState = (campaignDetails?: CampaignDetails) => {
  const { adId = '', postId = '' } = campaignDetails ?? {};

  const [isEnabled, setIsEnabled] = useState(false);
  const [ctwaInfo, setCtwaInfo] = useState<{ adId: string; postId: string }>({
    adId: '',
    postId: '',
  });

  const [errors, setErrors] = useState<{
    [key: string]: boolean;
  }>({
    adId: true,
    postId: true,
  });

  useEffect(() => {
    if (
      adId &&
      postId &&
      (adId !== ctwaInfo.adId || postId !== ctwaInfo.postId)
    ) {
      setCtwaInfo({ adId, postId });
      setIsEnabled(true);
    }
  }, [adId, postId, ctwaInfo]);

  const ctwaInputs = useMemo(
    () => [
      {
        key: 'adId',
        label: `${Strings.AD_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
      {
        key: 'postId',
        label: `${Strings.POST_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
    ],
    []
  );

  const onCTWASwitch = () => setIsEnabled((prev) => !prev);

  return {
    ctwaInfo,
    setCtwaInfo,
    errors,
    setErrors,
    isEnabled,
    setIsEnabled,
    ctwaInputs,
    onCTWASwitch,
  };
};

import { CreateCampaignView } from '@zonofi/seller-rtk-store';
import { useState } from 'react';

export const useChatDrawerCreateCampaign = () => {
  const [createCampaignFrom, setCreateCampaignFrom] =
    useState<CreateCampaignView>(CreateCampaignView.FROM_TEMPLATE);

  return {
    createCampaignFrom,
    setCreateCampaignFrom,
  };
};

import React from 'react';
import {
  getCampaignDetailsData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CampaignCustomerStatsProps {}

export const CampaignCustomersStats: React.FC<
  CampaignCustomerStatsProps
> = () => {
  const campaignData = useAppSelector(getCampaignDetailsData);
  return <></>;
};

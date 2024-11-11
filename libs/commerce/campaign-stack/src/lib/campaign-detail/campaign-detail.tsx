import React from 'react';
import './campaign-detail.scss';
import { CampaignDetailHeader } from './section/header';
import { CampaignInformation } from './views/campaign-details-info';
import { CampaignAnalytics } from './section/campaign-analytics';
import { CustomerProductList } from './section/customer-product-list';
export const CampaignDetail = () => {
  return (
    <div className="campaign-detail">
      <CampaignDetailHeader />
      <CampaignInformation />
      <CampaignAnalytics />
      <CustomerProductList />
    </div>
  );
};

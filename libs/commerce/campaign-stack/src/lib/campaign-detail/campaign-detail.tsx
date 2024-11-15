import React from 'react';
import './campaign-detail.scss';
import { CampaignDetailHeader } from './section/header';
import { CampaignInformation } from './views/campaign-details-info';
import { CampaignAnalytics } from './section/campaign-analytics';
import { CustomerProductList } from './section/customer-product-list';
import { useCampaignDetail } from './hooks/useCampaignDetail';
export const CampaignDetail = () => {
  const {
    startDate,
    endDate,
    popup,
    setPopup,
    setDateSelectionRange,
    campaginDetails,
  } = useCampaignDetail();


  return (
    <div className="campaign-detail">
      <CampaignDetailHeader campaginDetails={campaginDetails} />
      <CampaignInformation campaginDetails={campaginDetails} onCampaignEdit={() => {}} />
      <div className="campaign-detail-content">
        <CampaignAnalytics
          datePicker={{
            popup,
            startDate,
            endDate,
            setPopup,
            setDateSelectionRange,
          }}
          campaginDetails={campaginDetails}
        />
        <CustomerProductList />
      </div>
    </div>
  );
};

import React from 'react';
import './campaign-detail.scss';
import { CampaignDetailHeader } from './section/header';
import { CampaignInformation } from './views/campaign-details-info';

import { useCampaignDetail } from './hooks/useCampaignDetail';
import { CreateCampaignDrawer } from '../create-campaigns-drawer/CreateCampaignsDrawer';
import { CampaignActionType } from '@zonofi/seller-rtk-store';
import { CampaignAnalytics } from './section/campaign-analytics';
import { CampaignCustomers } from './section/campaign-customers';
import { CampaignProducts } from './section/campaign-products';

export const CampaignDetail = () => {
  const {
    startDate,
    endDate,
    popup,
    setPopup,
    setDateSelectionRange,
    campaginDetails,
    openCampaignDrawer,
    setOpenCampaignDrawer,
    actionType,
    setActionType,
    selectedTab,
    setSelectedTab,
    tabs,
  } = useCampaignDetail();

  return (
    <div className="campaign-detail">
      <CampaignDetailHeader campaginDetails={campaginDetails} />
      <CampaignInformation
        campaginDetails={campaginDetails}
        onCampaignEdit={() => {
          setActionType(CampaignActionType.CAMPAIGN_EDIT);
          setOpenCampaignDrawer(true);
        }}
      />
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
        {selectedTab === 'Customers' && (
          <CampaignCustomers
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabs={tabs}
          />
        )}

        {selectedTab === 'Products' && (
          <CampaignProducts
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabs={tabs}
          />
        )}
      </div>
      <CreateCampaignDrawer
        open={openCampaignDrawer}
        onClose={() => {
          setOpenCampaignDrawer(false);
        }}
        actionType={actionType}
      />
    </div>
  );
};

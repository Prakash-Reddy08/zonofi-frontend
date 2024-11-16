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
import { useCustomersList } from './hooks/useCustomersList';
import { useProductsList } from './hooks/useProductsList';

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

  const { customersData } =
    useCustomersList();

  const { productsdata } =
    useProductsList();

    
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
            onAddCustomers={() => {
              setActionType(CampaignActionType.CUSTOMER_EDIT);
              setOpenCampaignDrawer(true);
            }}
            columns={customersData?.columns}
            pageNo={customersData?.pageNo}
            pageSize={customersData?.pageSize}
            setPageNo={customersData?.setPageNo}
            setPageSize={customersData?.setPageSize}
            columnData={customersData?.columnData}
          />
        )}

        {selectedTab === 'Products' && (
          <CampaignProducts
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabs={tabs}
            onAddProducts={() => {
              setActionType(CampaignActionType.PRODUCT_EDIT);
              setOpenCampaignDrawer(true);
            }}
            columns={productsdata?.columns}
            pageNo={productsdata?.pageNo}
            pageSize={productsdata?.pageSize}
            setPageNo={productsdata?.setPageNo}
            setPageSize={productsdata?.setPageSize}
            columnData={productsdata?.columnData}
          />
        )}
      </div>
      <CreateCampaignDrawer
        open={openCampaignDrawer}
        onClose={() => {
          productsdata?.getProductList();
          customersData?.getCustomerList();
          setOpenCampaignDrawer(false);
        }}
        actionType={actionType}
      />
    </div>
  );
};

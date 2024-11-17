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
import { CampaignLatestInfoToast } from './views/campaign-latest-info-toast';
import { SHARED_SVGS, SuccessModal } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

export const CampaignDetail = () => {
  const { customersData } = useCustomersList();

  const { productsdata } = useProductsList();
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
    recentAddedCustomerIds,
    setRecentAddedCustomerIds,
    onClickPublish,
    successModal,
    setSuccessModal,
  } = useCampaignDetail({ productIds: productsdata?.productIds });

  return (
    <div className="campaign-detail">
      <CampaignDetailHeader campaginDetails={campaginDetails} />
      {recentAddedCustomerIds?.length > 0 && (
        <CampaignLatestInfoToast
          message={`${recentAddedCustomerIds?.length} new customers have been added to your campaign. Ready to publish the campaign to them?`}
          onClickAction={() => {
            onClickPublish(true);
          }}
        />
      )}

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
        setRecentAddedCustomerIds={setRecentAddedCustomerIds}
      />
      <SuccessModal
        open={successModal}
        onClose={() => setSuccessModal(false)}
        heading={'Campaign Published'}
        content={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <GetString
              text="You have successfully published campaign"
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
            />
          </div>
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => setSuccessModal(true),
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => setSuccessModal(false),
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      />
    </div>
  );
};

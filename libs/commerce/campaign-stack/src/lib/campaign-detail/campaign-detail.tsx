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
import {
  CustomFooter,
  CustomSvg,
  SHARED_SVGS,
  SuccessModal,
  WarningModal,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';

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
    recentAddedCustomerIds,
    setRecentAddedCustomerIds,
    onClickPublish,
    successModal,
    setSuccessModal,
    warningModal,
    setWarningModal,
    setProductIds,
    campaignId,
  } = useCampaignDetail();
  const { customersData } = useCustomersList({ setWarningModal });
  const { productsdata } = useProductsList({ setWarningModal, setProductIds });

  return (
    <div className="campaign-detail">
      <CampaignDetailHeader
        campaginDetails={campaginDetails}
        onPublish={() => {
          onClickPublish(true, customersData?.customerIds, campaignId);
        }}
      />
      {recentAddedCustomerIds?.length > 0 && (
        <CampaignLatestInfoToast
          message={`${recentAddedCustomerIds?.length} new customers have been added to your campaign. Ready to publish the campaign to them?`}
          onClickAction={() => {
            onClickPublish(true, recentAddedCustomerIds);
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
            startRecord={customersData?.startRecord ?? 1}
            endRecord={customersData?.endRecord ?? 20}
            totalRecords={customersData?.totalRecords ?? 0}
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
            startRecord={productsdata?.startRecord ?? 1}
            endRecord={productsdata?.endRecord ?? 20}
            totalRecords={productsdata?.totalRecords ?? 0}
            columns={productsdata?.columns}
            pageNo={productsdata?.pageNo}
            pageSize={productsdata?.pageSize}
            setPageNo={productsdata?.setPageNo}
            setPageSize={productsdata?.setPageSize}
            columnData={productsdata?.columnData}
          />
        )}
      </div>
      {((selectedTab === 'Customers' &&
        customersData?.selectedIds?.length > 0) ||
        (selectedTab === 'Products' &&
          productsdata?.selectedIds?.length > 0)) && (
        <CustomFooter
          left={
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <GetString
                text={
                  selectedTab === 'Customers'
                    ? `${customersData?.selectedIds?.length} Customers  Selected`
                    : `${productsdata?.selectedIds?.length} Products Selected`
                }
                fontColor="#595959"
                fontSize="14px"
                fontStyle="regular"
                style={{ marginRight: 6 }}
              />
              <div
                onClick={() => {
                  selectedTab === 'Customers'
                    ? customersData?.setSelectedIds([])
                    : productsdata?.setSelectedIds([]);
                }}
                style={{ cursor: 'ponter' }}
              >
                <GetString
                  text={'Clear Selection'}
                  fontColor="#DD360C"
                  fontSize="14px"
                  fontStyle="regular"
                />
              </div>
            </div>
          }
          right={
            <DualButton
              primary={{
                text: `${
                  selectedTab === 'Customers'
                    ? customersData?.selectedIds?.every((x) =>
                        customersData?.customerIds?.includes(x)
                      )
                      ? ' Delete'
                      : ' Delete'
                    : productsdata?.selectedIds?.every((x) =>
                        productsdata?.productIds?.includes(x?.toString())
                      )
                    ? ' Delete'
                    : ' Delete'
                }`,
                styles: { fontWeight: '600' },
                onClick: () => {
                  setWarningModal({
                    open: true,
                    heading: `${
                      selectedTab === 'Customers'
                        ? customersData?.selectedIds?.every((x) =>
                            customersData?.customerIds?.includes(x)
                          )
                          ? `Delete ${selectedTab}`
                          : `Delete ${selectedTab}`
                        : productsdata?.selectedIds?.every((x) =>
                            productsdata?.productIds?.includes(x?.toString())
                          )
                        ? `Delete ${selectedTab}`
                        : `Delete ${selectedTab}`
                    }`,
                    description: `${
                      selectedTab === 'Customers'
                        ? customersData?.selectedIds?.every((x) =>
                            customersData?.customerIds?.includes(x)
                          )
                          ? `${customersData?.selectedIds?.length}`
                          : `${customersData?.selectedIds?.length}`
                        : productsdata?.selectedIds?.every((x) =>
                            productsdata?.productIds?.includes(x?.toString())
                          )
                        ? `${productsdata?.selectedIds?.length}`
                        : `${productsdata?.selectedIds?.length}`
                    }  ${selectedTab} will be removed from the campaign`,
                    onClick: () => {
                      if (selectedTab === 'Customers') {
                        customersData?.removeCustomer(
                          customersData?.selectedIds
                        );
                        customersData?.setSelectedIds([]);
                      } else {
                        productsdata?.removeProduct(productsdata?.selectedIds);
                        productsdata?.setSelectedIds([]);
                      }
                    },
                  });
                },
                disabled: false,
                backgroundColor: '#fff',
                width: '122px',
                fontColor: '#DD360C',
                border: '1px solid #DD360C',
                borderRadius: '4px',
                height: '44px',
                icon: (
                  <CustomSvg
                    svg={SHARED_SVGS?.DeleteIconComponent}
                    colors={{
                      fill: '#DD360C',
                    }}
                    height={20}
                    width={20}
                  />
                ),
              }}
              secondary={
                selectedTab === 'Customers'
                  ? {
                      text: 'Publish',
                      onClick: () => {
                        onClickPublish(true, customersData?.selectedIds);
                      },
                      disabled: false,
                      backgroundColor: '#32A7E8',
                      width: '122px',
                      height: '44px',
                      borderRadius: '4px',
                      icon: (
                        <CustomSvg
                          svg={SHARED_SVGS?.RightIcon}
                          colors={{
                            fill: '#fff',
                          }}
                          height={20}
                          width={20}
                        />
                      ),
                    }
                  : undefined
              }
            />
          }
        />
      )}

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
      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
        primaryButton={{
          text: 'Yes',
          onPress: () => {
            warningModal?.onClick && warningModal?.onClick();
            setWarningModal({ ...warningModal, open: false });
          },
        }}
        cancelButton={{
          text: 'No',
          onPress: () => setWarningModal({ ...warningModal, open: false }),
        }}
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

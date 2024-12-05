import React, { useContext, useEffect, useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import { CampaignDetailHeader } from './section/header';

import { useCampaignDetail } from './hooks/useCampaignDetail';
import { CreateCampaignDrawer } from './create-campaigns-drawer/CreateCampaignsDrawer';
import {
  CampaignActionType,
  PublishStatus,
  useAppSelector,
  getChatActionDrawer,
  closeChatActionDrawer,
  getActionToastData,
  dispatch,
  updateActionToastDataVisibility,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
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
import './chat-action-view-campaign-drawer.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import { MultiToast } from '@zonofi/seller-design-system';

export const ChatActionViewCampaignDrawer: React.FC<{
  isWindowComponent?: boolean;
  onCloseCampaignDetailsWindow?: () => void;
}> = ({ isWindowComponent, onCloseCampaignDetailsWindow }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [removalSuccess, setRemovalSuccess] = useState(false);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: campaignId, customerId } = actionDrawer;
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
    recentAddedProductIds,
    setRecentAddedCustomerIds,
    setRecentAddedProductIds,
    onClickPublish,
    successModal,
    setSuccessModal,
    warningModal,
    setWarningModal,
    getCampaignDetails,
    setIsDetailsUpdated,
    isDetailsUpdated,
  } = useCampaignDetail({
    removalSuccess,
    campaignId: campaignId || '',
  });

  const { customersData } = useCustomersList({
    setWarningModal,
    campaignId: campaignId || '',
  });
  const { productsdata } = useProductsList({
    setWarningModal,
    campaignId: campaignId || '',
  });

  React.useEffect(() => {
    if (customersData?.isSuccess || productsdata?.isSuccess) {
      setRemovalSuccess(true);
      setTimeout(() => {
        setRemovalSuccess(false);
      }, 3000);
    }
  }, [customersData?.isSuccess, productsdata?.isSuccess]);

  const handleRefresh = () => {
    setIsRefreshing(true);

    // Call all refresh functions
    customersData?.getCustomerList();
    productsdata?.getProductList();
    getCampaignDetails();

    // Reset loading state after 1.5 seconds
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const actionToastData = useAppSelector(getActionToastData);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    onCloseCampaignDetailsWindow && onCloseCampaignDetailsWindow();
  };

  const drawerComponent = (mainComponent: any) => {
    return (
      <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
        {mainComponent}
      </DrawerWrapper>
    );
  };

  const windowComponent = (mainComponent: any) => {
    return mainComponent;
  };

  const mainComponent = (
    <main className="view-campaign-container">
      <div
        className="view-campaign-detail"
        style={{ margin: openCampaignDrawer ? 0 : 8 }}
      >
        <CampaignDetailHeader
          campaginDetails={campaginDetails}
          onPublish={() => {
            onClickPublish(true);
          }}
          onRefresh={handleRefresh}
        />
        {recentAddedCustomerIds?.length > 0 && (
          <CampaignLatestInfoToast
            message={`${recentAddedCustomerIds?.length} new customers have been added to your campaign. Ready to publish the campaign to them?`}
            onClickAction={() => {
              onClickPublish(false, recentAddedCustomerIds, 'customer');
            }}
          />
        )}
        {recentAddedProductIds?.length > 0 && (
          <CampaignLatestInfoToast
            message={`${recentAddedProductIds?.length} new products have been added to your campaign. Ready to publish the campaign to them?`}
            onClickAction={() => {
              onClickPublish(true, [], 'product');
            }}
          />
        )}
        {isDetailsUpdated && (
          <CampaignLatestInfoToast
            message={`You've updated the campaign details! Ready to publish the changes to everyone?`}
            onClickAction={() => {
              onClickPublish(true, [], 'details');
            }}
          />
        )}

        <div className="view-campaign-detail-content">
          <CampaignAnalytics campaginDetails={campaginDetails} />
          {selectedTab === 'Customers' && (
            <CampaignCustomers
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
              tabs={tabs}
              {...customersData}
              onAddCustomers={() => {
                setActionType(CampaignActionType.CUSTOMER_EDIT);
                setOpenCampaignDrawer(true);
              }}
              isRefreshing={isRefreshing}
            />
          )}

          {selectedTab === 'Products' && (
            <CampaignProducts
              selectedTab={selectedTab}
              isRefreshing={isRefreshing}
              setSelectedTab={setSelectedTab}
              tabs={tabs}
              onAddProducts={() => {
                setActionType(CampaignActionType.PRODUCT_EDIT);
                setOpenCampaignDrawer(true);
              }}
              {...productsdata}
            />
          )}
        </div>
        {((selectedTab === 'Customers' &&
          customersData?.selectedIds?.length > 0) ||
          (selectedTab === 'Products' &&
            productsdata?.selectedIds?.length > 0)) && (
          <CustomFooter
            position={'static'}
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
                    style={{
                      cursor: 'pointer',
                    }}
                  />
                </div>
              </div>
            }
            right={
              <DualButton
                primary={{
                  text: `${
                    selectedTab === 'Customers'
                      ? customersData?.selectedIds?.length ===
                        customersData?.customerIds?.length
                        ? 'Delete All'
                        : 'Delete'
                      : productsdata?.selectedIds?.length ===
                        productsdata?.productIds?.length
                      ? ' Delete All'
                      : ' Delete'
                  }`,
                  styles: { fontWeight: '600' },
                  onClick: () => {
                    setWarningModal({
                      open: true,
                      heading: `${
                        selectedTab === 'Customers'
                          ? customersData?.selectedIds?.length ===
                            customersData?.customerIds?.length
                            ? `“All” Delete ${selectedTab}`
                            : `Delete ${selectedTab}`
                          : productsdata?.selectedIds?.length ===
                            productsdata?.productIds?.length
                          ? `“All” Delete ${selectedTab}`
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
                          productsdata?.removeProduct(
                            productsdata?.selectedIds
                          );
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
                  selectedTab === 'Customers' &&
                  campaginDetails?.data?.status !== PublishStatus.NOT_PUBLISHED
                    ? {
                        text: 'Publish',
                        onClick: () => {
                          onClickPublish(false, customersData?.selectedIds);
                          customersData?.setSelectedIds([]);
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
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: MultiToastType.SUCCESS,
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}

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
      <CreateCampaignDrawer
        open={openCampaignDrawer}
        onClose={() => {
          productsdata?.getProductList();
          customersData?.getCustomerList();
          setOpenCampaignDrawer(false);
          getCampaignDetails();
        }}
        campaginDetails={campaginDetails?.data}
        actionType={actionType}
        setRecentAddedCustomerIds={setRecentAddedCustomerIds}
        setRecentAddedProductIds={setRecentAddedProductIds}
        setIsDetailsUpdated={setIsDetailsUpdated}
      />
    </main>
  );

  if (isWindowComponent) {
    return windowComponent(mainComponent);
  }
  return drawerComponent(mainComponent);
};

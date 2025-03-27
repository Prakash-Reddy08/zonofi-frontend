import React, { useContext, useEffect, useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import { CampaignDetailHeader } from './section/header';

import { useChatActionViewCampaignDrawer } from './hooks/useChatActionViewCampaignDrawer';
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
import { Analytics } from './views/analytics';
import { CampaignTabs } from './section/campaign-tabs';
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
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import './chat-action-view-campaign-drawer.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import {
  CustomerSegmentDrawer,
  MultiToast,
} from '@zonofi/seller-design-system';

interface Customer {
  id: string;
}

export const ChatActionViewCampaignDrawer: React.FC<{
  isWindowComponent?: boolean;
  onCloseCampaignDetailsWindow?: () => void;
}> = ({ isWindowComponent, onCloseCampaignDetailsWindow }) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId } = actionDrawer;
  const { theme } = useContext(ThemeContext);
  const {
    campaginDetails,
    openCampaignDrawer,
    setOpenCampaignDrawer,
    actionType,
    setActionType,
    selectedTab,
    setSelectedTab,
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
    isRefreshing,
    setIsRefreshing,
    setRemovalSuccess,
  } = useChatActionViewCampaignDrawer({
    campaignId: entityId || '',
  });

  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);

  const [selectedCustomersId, setSelectedCustomersId] = useState<Customer[]>(
    []
  );

  const { customersData } = useCustomersList({
    setWarningModal,
    setRemovalSuccess,
    campaignId: entityId || '',
  });
  const { productsdata } = useProductsList({
    setWarningModal,
    setRemovalSuccess,
    campaignId: entityId || '',
  });

  const handleRefresh = () => {
    setIsRefreshing(true);

    customersData?.getCustomerList();
    productsdata?.getProductList();
    getCampaignDetails();

    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const actionToastData = useAppSelector(getActionToastData);
  function refreshCustomerScreen(): void {
    setSegmentDrawerType(null);
  }

  const drawerComponent = (mainComponent: any) => {
    return (
      <DrawerWrapper
        open={open}
        onClose={() => {
          dispatch(closeChatActionDrawer());
          onCloseCampaignDetailsWindow && onCloseCampaignDetailsWindow();
        }}
      >
        {mainComponent}
      </DrawerWrapper>
    );
  };

  const windowComponent = (mainComponent: any) => {
    return mainComponent;
  };

  const handleCustomersObj = async () => {
    const result = await customersData?.selectedIds.map((id) => ({ id }));
    setSelectedCustomersId(result);
    setSegmentDrawerType('assign');
  };

  const selectedCustomers =
    selectedCustomersId.length > 0
      ? selectedCustomersId
      : customersData?.activeItem;

  const mainComponent = (
    <main className="view-campaign-container">
      <div className="view-campaign-detail">
        <CampaignDetailHeader
          campaginDetails={campaginDetails}
          onPublish={() => {
            onClickPublish(true);
          }}
          showClose={true}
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
          <CampaignTabs
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
          {selectedTab === 'Analytics' && <Analytics data={campaginDetails} />}

          {selectedTab === 'Customers' && (
            <CampaignCustomers
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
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
                  fontColor="#FFFFFF"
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
              <div className="view-campaign-footer-container">
                {selectedTab === 'Customers' && (
                  <button
                    onClick={handleCustomersObj}
                    className="view-campaign-custom-footer-assign-button"
                  >
                    <img src={SHARED_SVGS?.AddCircleBlueIcon} alt="addCircle" />
                    <span
                      className="view-campaign-custom-footer-button-text"
                      style={{ ...theme.fontConfig.regular, fontSize: 14 }}
                    >
                      Assign Segments/Routes
                    </span>
                  </button>
                )}
                <DualButton
                  buttonStyles={{ alignItems: 'center' }}
                  primary={{
                    text: `${
                      selectedTab === 'Customers'
                        ? customersData?.selectedIds?.length ===
                          customersData?.customerIds?.length
                          ? 'Remove All'
                          : 'Remove'
                        : productsdata?.selectedIds?.length ===
                          productsdata?.productIds?.length
                        ? ' Remove All'
                        : ' Remove'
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
                                productsdata?.productIds?.includes(
                                  x?.toString()
                                )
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
                    backgroundColor: '#DD360C',
                    width: '122px',
                    fontColor: 'white',
                    border: '1px solid #DD360C',
                    borderRadius: '4px',
                    height: '44px',
                    icon: (
                      <CustomSvg
                        svg={SHARED_SVGS?.minusComponent}
                        colors={{
                          fill: 'white',
                        }}
                        height={20}
                        width={20}
                      />
                    ),
                  }}
                  secondary={
                    selectedTab === 'Customers' &&
                    campaginDetails?.data?.status !==
                      PublishStatus.NOT_PUBLISHED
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
                            <img
                              src={SHARED_SVGS?.VectorIcon}
                              alt="vectorIcon"
                              style={{ marginRight: '4px' }}
                            />
                          ),
                        }
                      : undefined
                  }
                />
              </div>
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

        {(customersData?.segmentType || segmentDrawerType) && (
          <CustomerSegmentDrawer
            isOpen={customersData?.segmentType || segmentDrawerType !== null}
            onClose={() => {
              console.log('onClick Event');
              customersData?.setSegmentType(false);
              setSegmentDrawerType(null);
            }}
            type="assign"
            selectedCustomers={selectedCustomers}
            refreshCustomerScreen={refreshCustomerScreen}
          />
        )}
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
        campaignId={entityId}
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

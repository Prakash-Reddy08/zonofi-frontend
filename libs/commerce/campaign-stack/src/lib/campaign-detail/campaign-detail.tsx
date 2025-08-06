import React, { useEffect, useState } from 'react';
import './campaign-detail.scss';
import { CampaignDetailHeader } from './section/header';
import { CampaignInformation } from './views/campaign-details-info';

import { useCampaignDetail } from './hooks/useCampaignDetail';
import { CreateCampaign } from '../create-campaigns/CreateCampaigns';
import {
  CampaignActionType,
  PublishStatus,
  useAppSelector,
  getActionToastData,
  dispatch,
  updateActionToastDataVisibility,
  MultiToastType,
  clearAppliedFilter,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
} from '@zonofi/seller-rtk-store';
import { CampaignAttempts } from './section/campaign-attempts';
import { CampaignProducts } from './section/campaign-products';
import { useAttempts } from './hooks/useAttempts';
import { useProductsList } from './hooks/useProductsList';
import { CampaignLatestInfoToast } from './views/campaign-latest-info-toast';
import {
  Button,
  CustomBeacon,
  CustomFooter,
  CustomSvg,
  SHARED_PNGS,
  SHARED_SVGS,
  SuccessModal,
  WarningModal,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';

import {
  CustomerSegmentDrawer,
  MultiToast,
} from '@zonofi/seller-design-system';
import { Analytics } from './views/analytics';
import { CampaignAudience } from './section/campaign-audience';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface Customer {
  id: string;
}

export const CampaignDetail = () => {
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [removalSuccess, setRemovalSuccess] = useState(false);

  const [selectedCustomersId, setSelectedCustomersId] = useState<Customer[]>(
    []
  );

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
    campaignId,
    getCampaignDetails,
    setIsDetailsUpdated,
    isDetailsUpdated,
    isScheduled,
    setIsScheduled,
    selectedStatusFilter,
    setSelectedStatusFilter,
    deleteCampaignItem,
  } = useCampaignDetail({
    removalSuccess,
  });
  const { customersData } = useAttempts({
    setWarningModal,
    campaginDetails: campaginDetails?.data,
  });
  const { productsdata } = useProductsList({
    setWarningModal,
  });

  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);

  const handleCustomersObj = async () => {
    const result = await customersData?.selectedIds.map((id) => ({ id }));
    setSelectedCustomersId(result);
    setSegmentDrawerType('assign');
  };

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
    customersData?.getAttemptsList();
    productsdata?.getProductList();
    getCampaignDetails();

    // Reset loading state after 1.5 seconds
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const actionToastData = useAppSelector(getActionToastData);

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, [selectedTab]);

  function refreshCustomerScreen(): void {
    customersData?.setSegmentType(false);
    setSegmentDrawerType(null);
  }
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const selectedCustomers =
    selectedCustomersId.length > 0
      ? selectedCustomersId
      : customersData?.activeItem;

  return (
    <div
      className="campaign-detail tour-campaign-detail"
      style={{
        ...(actionType === CampaignActionType.CAMPAIGN_EDIT ||
        actionType === CampaignActionType.CUSTOMER_EDIT ||
        actionType === CampaignActionType.PRODUCT_EDIT
          ? {
              backgroundImage: `radial-gradient(510px at 20% 63%, #ddcafc, #ddd3f8, transparent 70%), radial-gradient(440px at 85% 88%, #c7ddf5, #d9e7f6, transparent 90%)`,
              paddingTop: 0,
            }
          : {}),
      }}
    >
      {!openCampaignDrawer ? (
        <>
          <CampaignDetailHeader
            campaginDetails={campaginDetails}
            onPublish={() => {
              onClickPublish(true);
            }}
            onRefresh={handleRefresh}
            isAllowDelete={!isRefreshing && isUserPermittedToEditCampaign}
            onDelete={() => {
              setWarningModal({
                open: true,
                heading: `Delete Campaign`,
                description: `Are you sure want to delete ${
                  campaginDetails?.data?.campaignName ?? 'this'
                } Campaign`,
                onClick: () => {
                  deleteCampaignItem();
                },
              });
            }}
            onEdit={() => {
              setActionType(CampaignActionType.CAMPAIGN_EDIT);
              setOpenCampaignDrawer(true);
            }}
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
              message={`You've updated the campaign details!${
                isScheduled ? '' : 'Ready to publish the changes to everyone?'
              } `}
              onClickAction={() => {
                onClickPublish(true, [], 'details');
              }}
              showButton={!isScheduled}
            />
          )}

          <CampaignInformation
            campaginDetails={campaginDetails}
            isRefreshing={isRefreshing}
          />
          <div className="campaign-detail-content">
            <div className="campaign-analytics">
              <div className="campaign-analytics-header">
                <div className="campaign-analytics-top">
                  <div className="campaign-analytics-analytics-ab-test">
                    {tabs.map((tab, index) => (
                      <div
                        className={`campaign-analytics-tabs-view ${
                          tab.tabName === selectedTab ? 'selected' : ' '
                        } 
                        ${
                          tab.tabName === 'Customers Stats'
                            ? ' tour-campaign-customer-tab '
                            : ''
                        }
                        ${
                          tab.tabName === 'Products'
                            ? ' tour-campaign-product-tab '
                            : ''
                        }
                        `}
                        onClick={() => {
                          setSelectedTab(tab.tabName);

                          isTourActive &&
                            [3, 5].includes(activeTourTooltipIndex) &&
                            dispatch(
                              updateActiveTourTooltipIndex(
                                activeTourTooltipIndex + 1
                              )
                            );
                        }}
                      >
                        <CustomSvg
                          svg={tab.tabIcon}
                          height={16}
                          width={16}
                          colors={{
                            fill: '#000000',
                          }}
                        />
                        <div className="campaign-tab-name primary-font-regular">
                          {tab.tabName}
                        </div>
                        {isTourActive &&
                          ((activeTourTooltipIndex === 3 && index === 1) ||
                            (activeTourTooltipIndex === 5 && index === 2)) && (
                            <CustomBeacon style={{ top: '90%', left: '60%' }} />
                          )}
                      </div>
                    ))}
                  </div>
                  <div className="campaign-analytics-hr-line" />
                </div>

                {selectedTab === 'Analytics' && (
                  <Analytics
                    data={campaginDetails}
                    setSelectedTab={setSelectedTab}
                    setSelectedStatusFilter={setSelectedStatusFilter}
                    productsData={productsdata?.productList}
                  />
                )}
                {selectedTab === 'Audience' && <CampaignAudience />}
                {selectedTab === 'Customers Stats' && (
                  <CampaignAttempts
                    onAddCustomers={() => {
                      setActionType(CampaignActionType.CUSTOMER_EDIT);
                      setOpenCampaignDrawer(true);
                    }}
                    setWarningModal={setWarningModal}
                    campaginDetails={campaginDetails?.data}
                    openCampaignDrawer={openCampaignDrawer}
                    {...customersData}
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
            </div>
          </div>
          {((selectedTab === 'Customers Stats' &&
            customersData?.selectedIds?.length > 0) ||
            (selectedTab === 'Products' &&
              productsdata?.selectedIds?.length > 0)) && (
            <CustomFooter
              customInnerStyles={{
                paddingLeft: 16,
                paddingRight: 16,
                paddingTop: 8,
                paddingBottom: 8,
              }}
              // position=''
              left={
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <GetString
                    text={
                      selectedTab === 'Customers Stats'
                        ? `${customersData?.selectedIds?.length} Customers Selected`
                        : `${productsdata?.selectedIds?.length} Products Selected`
                    }
                    fontColor="#FFFFFF"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{ marginRight: 6 }}
                  />
                  <div
                    onClick={() => {
                      selectedTab === 'Customers Stats'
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
                <div className="custom-footer-container">
                  {selectedTab === 'Customers Stats' && (
                    <button
                      onClick={handleCustomersObj}
                      className="custom-footer-assign-button"
                    >
                      <SHARED_SVGS.AddCircleUnfilled color="#33a7e8" />
                      <span
                        className="custom-footer-button-text"
                        style={{ fontFamily: ' Segoe-UI-VF' }}
                      >
                        Assign Segments/Routes
                      </span>
                    </button>
                  )}

                  <DualButton
                    primary={{
                      text: `${
                        selectedTab === 'Customers Stats'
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
                            selectedTab === 'Customers Stats'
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
                            selectedTab === 'Customers Stats'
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
                            if (selectedTab === 'Customers Stats') {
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
                        <SHARED_SVGS.MinusComponent
                          color={'white'}
                          height={20}
                          width={20}
                        />
                      ),
                    }}
                    secondary={
                      selectedTab === 'Customers Stats' &&
                      campaginDetails?.data?.status !==
                        PublishStatus.NOT_PUBLISHED
                        ? {
                            text: 'Resend Campaign',
                            onClick: () => {
                              onClickPublish(false, customersData?.selectedIds);
                              customersData?.setSelectedIds([]);
                            },
                            disabled: false,
                            backgroundColor: '#32A7E8',
                            width: '183px',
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
        </>
      ) : null}

      {openCampaignDrawer && (
        <CreateCampaign
          onClose={() => {
            productsdata?.getProductList();
            customersData?.getAttemptsList();
            setOpenCampaignDrawer(false);
            setTimeout(() => {
              getCampaignDetails();
            }, 1200);
          }}
          customerRefresh={() => customersData?.getAttemptsList()}
          productRefresh={() => productsdata?.getProductList()}
          actionType={actionType}
          setRecentAddedCustomerIds={setRecentAddedCustomerIds}
          setRecentAddedProductIds={setRecentAddedProductIds}
          setIsDetailsUpdated={setIsDetailsUpdated}
          setIsScheduled={setIsScheduled}
          productsData={productsdata?.productList}
        />
      )}

      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
        warningIcon={SHARED_PNGS.DeleteFolder}
        primaryButton={{
          text: 'Delete',
          onPress: () => {
            warningModal?.onClick && warningModal?.onClick();
            setWarningModal({ ...warningModal, open: false });
          },
        }}
        cancelButton={{
          text: 'Cancel',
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
  );
};

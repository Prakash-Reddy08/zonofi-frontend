import React, { useState } from 'react';
import './campaign-detail.scss';
import { CampaignDetailHeader } from './section/header';
import { CampaignInformation } from './views/campaign-details-info';
import { useCampaignDetail } from './hooks/useCampaignDetail';
import { CreateCampaign } from '../create-campaigns/CreateCampaigns';
import {
  CampaignActionType,
  useAppSelector,
  getActionToastData,
  dispatch,
  updateActionToastDataVisibility,
  clearAppliedFilter,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { CampaignAttempts } from './section/campaign-attempts';
import { CampaignProducts } from './section/campaign-products';
import { useAttempts } from './hooks/useAttempts';
import { useProductsList } from './hooks/useProductsList';
import { CampaignLatestInfoToast } from './views/campaign-latest-info-toast';
import {
  CustomBeacon,
  CustomFooter,
  CustomSvg,
  SHARED_PNGS,
  SHARED_SVGS,
  SuccessModal,
  ToastNew,
  WarningModal,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';

import {
  CustomerSegmentDrawer,
  MultiToast,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import { Analytics } from './views/analytics';
import { CampaignAudience } from './section/campaign-audience';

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
    openAudienceDrawer,
    setOpenAudienceDrawer,
  } = useCampaignDetail({
    removalSuccess,
  });
  const { attemptsData } = useAttempts({
    setWarningModal,
    campaginDetails: campaginDetails?.data,
    selectedStatusFilter,
  });
  const { productsdata } = useProductsList({
    setWarningModal,
  });

  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);

  const handleCustomersObj = async () => {
    // const result = await customersData?.selectedIds.map((id) => ({ id }));
    // setSelectedCustomersId(result);
    // setSegmentDrawerType('assign');
  };

  React.useEffect(() => {
    if (attemptsData?.isSuccess || productsdata?.isSuccess) {
      setRemovalSuccess(true);
      setTimeout(() => {
        setRemovalSuccess(false);
      }, 3000);
    }
  }, [attemptsData?.isSuccess, productsdata?.isSuccess]);

  const handleRefresh = () => {
    setIsRefreshing(true);

    // Call all refresh functions
    attemptsData?.getAttemptsList();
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

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const selectedCustomers =
    selectedCustomersId.length > 0 ? selectedCustomersId : [];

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
              onClickPublish({
                sendAll: campaginDetails?.data?.isCTWAEnabled ? false : true,
              });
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
                onClickPublish({
                  sendAll: false,
                  customerIds: recentAddedCustomerIds,
                  varient: 'customer',
                });
              }}
            />
          )}
          {recentAddedProductIds?.length > 0 && (
            <CampaignLatestInfoToast
              message={`${recentAddedProductIds?.length} new products have been added to your campaign. Ready to publish the campaign to them?`}
              onClickAction={() => {
                onClickPublish({
                  sendAll: true,
                  varient: 'product',
                });
              }}
            />
          )}

          {isDetailsUpdated && (
            <CampaignLatestInfoToast
              message={`You've updated the campaign details!${
                isScheduled ? '' : 'Ready to publish the changes to everyone?'
              } `}
              onClickAction={() => {
                onClickPublish({ sendAll: true, varient: 'details' });
              }}
              showButton={!isScheduled}
            />
          )}

          <CampaignInformation
            campaginDetails={campaginDetails}
            isRefreshing={isRefreshing}
          />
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
                        updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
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
          </div>
          <div className="campaign-detail-content">
            <div className="campaign-analytics">
              <div className="campaign-analytics-header">
                {selectedTab === 'Analytics' && (
                  <Analytics
                    data={campaginDetails}
                    setSelectedTab={setSelectedTab}
                    setSelectedStatusFilter={setSelectedStatusFilter}
                    productsData={productsdata?.productList}
                  />
                )}
                {selectedTab === 'Audience' && (
                  <CampaignAudience
                    campaignDetails={campaginDetails?.data}
                    onAddCustomers={() => {
                      setActionType(CampaignActionType.CUSTOMER_EDIT);
                      setOpenCampaignDrawer(true);
                    }}
                    onAddAudience={() => {
                      setActionType(CampaignActionType.AUDIENCE_EDIT);
                      setOpenAudienceDrawer(true);
                    }}
                    setWarningModal={setWarningModal}
                    setOpenAudienceDrawer={setOpenAudienceDrawer}
                    openAudienceDrawer={openAudienceDrawer}
                    onClickPublish={onClickPublish}
                  />
                )}
                {selectedTab === 'Customers Stats' && (
                  <CampaignAttempts
                    openCampaignDrawer={openCampaignDrawer}
                    isCTWAEnabled={campaginDetails?.data?.isCTWAEnabled}
                    {...attemptsData}
                  />
                )}

                {selectedTab === 'Products' && (
                  <>
                    {((productsdata?.selectedIds?.length ?? 0) > 0 ||
                      productsdata?.selectedAllProducts) && (
                      <SelectItemTag
                        totalCount={productsdata?.totalRecords}
                        count={productsdata?.selectedIds?.length ?? 0}
                        text={
                          productsdata?.selectedAllProducts
                            ? 'products are selected.'
                            : 'products on this page are selected.'
                        }
                        isSelectedAll={productsdata?.selectedAllProducts}
                        onClearAction={() => {
                          if (productsdata?.selectedAllProducts) {
                            productsdata?.setSelectedAllProducts(false);
                            productsdata?.setSelectedIds([]);
                          } else {
                            productsdata?.setSelectedAllProducts(true);
                            productsdata?.setSelectedIds([]);
                          }
                        }}
                      />
                    )}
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
                  </>
                )}
              </div>
            </div>
          </div>
          {((selectedTab === 'Products' &&
            productsdata?.selectedIds?.length > 0) ||
            productsdata?.selectedAllProducts) && (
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
                    text={`${
                      productsdata?.selectedAllProducts
                        ? 'All'
                        : productsdata?.selectedIds?.length
                    } Products Selected`}
                    fontColor="#FFFFFF"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{ marginRight: 6 }}
                  />
                  <div
                    onClick={() => {
                      productsdata?.setSelectedIds([]);
                      productsdata?.setSelectedAllProducts(false);
                    }}
                    style={{ cursor: 'ponter' }}
                  >
                    <GetString
                      text={`${productsdata?.selectedIds?.length} Products Selected`}
                      fontColor="#FFFFFF"
                      fontSize="14px"
                      fontStyle="regular"
                      style={{ marginRight: 6 }}
                    />
                    <div
                      onClick={() => {
                        productsdata?.setSelectedIds([]);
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
                </div>
              }
              right={
                <div className="custom-footer-container">
                  {/* {selectedTab === 'Customers Stats' && (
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
                  )} */}

                  <DualButton
                    primary={{
                      text: `${
                        productsdata?.selectedIds?.length ===
                          productsdata?.productIds?.length ||
                        productsdata?.selectedAllProducts
                          ? ' Remove All'
                          : ' Remove'
                      }`,
                      styles: { fontWeight: '600' },
                      onClick: () => {
                        setWarningModal({
                          open: true,
                          heading: `${
                            productsdata?.selectedIds?.length ===
                            productsdata?.productIds?.length
                              ? `“All” Delete ${selectedTab}`
                              : `Delete ${selectedTab}`
                          }`,
                          description: `${
                            productsdata?.selectedAllProducts
                              ? `${productsdata?.totalRecords}`
                              : productsdata?.selectedIds?.every((x) =>
                                    productsdata?.productIds?.includes(
                                      x?.toString()
                                    )
                                  )
                                ? `${productsdata?.selectedIds?.length}`
                                : `${productsdata?.selectedIds?.length}`
                          }  ${selectedTab} will be removed from the campaign`,
                          onClick: () => {
                            productsdata?.removeProduct(
                              productsdata?.selectedIds
                            );
                            productsdata?.setSelectedIds([]);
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
                      undefined
                      // selectedTab === 'Customers Stats' &&
                      // campaginDetails?.data?.status !==
                      //   PublishStatus.NOT_PUBLISHED
                      //   ? {
                      //       text: 'Resend Campaign',
                      //       onClick: () => {
                      //         // onClickPublish(false, customersData?.selectedIds);
                      //         // customersData?.setSelectedIds([]);
                      //       },
                      //       disabled: false,
                      //       backgroundColor: '#32A7E8',
                      //       width: '183px',
                      //       height: '44px',
                      //       borderRadius: '4px',
                      //       icon: (
                      //         <img
                      //           src={SHARED_SVGS?.VectorIcon}
                      //           alt="vectorIcon"
                      //           style={{ marginRight: '4px' }}
                      //         />
                      //       ),
                      //     }
                      //   : undefined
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
            attemptsData?.getAttemptsList();
            setOpenCampaignDrawer(false);
            setTimeout(() => {
              getCampaignDetails();
            }, 1200);
          }}
          customerRefresh={() => attemptsData?.getAttemptsList()}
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
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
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
  );
};

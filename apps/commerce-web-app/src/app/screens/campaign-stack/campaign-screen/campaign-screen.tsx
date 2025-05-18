import React, { useEffect } from 'react';
import './campaign-screen.scss';
import {
  AppliedSiftFilterView,
  CustomHeader,
  CustomDateDropdown,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  SHARED_PNGS,
  globalStyles,
  SuccessModal,
  CustomSvg,
  EmptyViewNew,
} from '@zonofi/shared';

import { useCampaingScreen } from '../hooks/useCampaignScreen';
import { CreateCampaign } from '@zonofi/commerce-campaign-stack';
import moment from 'moment';
import {
  GetStatus,
  GetString,
  KebabMenu,
  ZoButton,
} from '@zonofi/zo-components';
import { EmptyView } from '@zonofi/commerce-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  DayWiseReport,
  RevenueBreakdown,
} from '@zonofi/commerce-campaign-stack';
import {
  PublishStatus,
  SiftScreenEnum,
  updateEpochTimeWithScreen,
  dispatch,
  EpochScreenType,
  updateChecklistItemCompleted,
  getShowChecklistSidebar,
  useAppSelector,
  updateActiveChecklistTaskItem,
  getChecklistSidebarCompletionStatus,
  getUserId,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { CampaignDescription } from '../campaign-description/CampaignDescription';
export const CampaignScreen: React.FC<{}> = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const {
    columns,
    campaignListResponse,
    kebabMenuOptions,
    pageNo,
    pageSize,
    openCalender,
    dateSelectionRange,
    setOpenCalender,
    getColor,
    setPageNo,
    setPageSize,
    openCreateCampaign,
    setOpenCreateCampaign,
    getAllCampaignList,
    isUserPermittedToCreateCampaign,
    successModal,
    setSuccessModal,
    campaignId,
    actionType,
    setActionType,
    revenueBreakdownData,
    campaignDayWiseReport,
    publishNow,
    setPublishNow,
    searchKey,
  } = useCampaingScreen();

  const action = location.state && location.state.action;

  const userId = useAppSelector(getUserId);
  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);
  const updatedChecklistItemsStatus = useAppSelector(
    getChecklistSidebarCompletionStatus
  );

  const getColumnData = () => {
    return campaignListResponse?.data?.data?.map((item) => ({
      name: (
        <div
          className="campaign-screen-img-desc"
          onClick={() => {
            navigate(
              `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${item.id}`
            );
            isChecklistSidebarRendering &&
              !updatedChecklistItemsStatus[userId]?.find(
                (item) => item?.title === 'View and Edit Campaigns'
              )?.isCompleted &&
              (() => {
                dispatch(
                  updateChecklistItemCompleted('View and Edit Campaign')
                );
                dispatch(updateActiveChecklistTaskItem('Create Campaign'));
              })();
          }}
        >
          <img
            alt="img"
            src={
              item?.assets[0]?.source &&
              (item?.imagePreview === 'LIST' ||
                item?.template?.components?.find((x) => x?.type === 'HEADER')
                  ?.format === 'IMAGE')
                ? item?.assets[0]?.source
                : SHARED_SVGS.CampaignDefaultImg
            }
            width={'52px'}
            height={'52px'}
            className="campaign-screen-img-desc-imgTag"
          />

          <div className="campaign-screen-product-desc">
            <TexWithTruncate
              title={item.name}
              truncateValue={28}
              // color={'#32A7E8'}
              color={'#000'}
              textWithHover={true}
              fontSize={14}
              fontStyle="semibold"
            />
            <CampaignDescription templateDetails={item?.template} />

            <div className="campaign-screen-date-desc">
              <CustomSvg
                svg={SHARED_SVGS.SchedulerIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={`${
                  item?.startDate && !_.isEmpty(item?.startDate)
                    ? moment(item?.startDate, 'DD-MM-YYYY HH:mm:ss').format(
                        'DD MMM, hh:mm A'
                      )
                    : '-'
                } to ${
                  item?.endDate && !_.isEmpty(item?.endDate)
                    ? moment(item?.endDate, 'DD-MM-YYYY HH:mm:ss')?.format(
                        'DD MMM YYYY hh:mm A'
                      )
                    : '-'
                } `}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
              <div className="campaign-screen-vr-line" />
              <CustomSvg
                svg={SHARED_SVGS.CustomersIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={`${item?.customersCount}  `}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
              <div className="campaign-screen-vr-line" />
              <CustomSvg
                svg={SHARED_SVGS.ProductIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={` ${item?.productVariantsCount}`}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
            </div>
          </div>
        </div>
      ),
      type: item?.type
        ? item?.type
            ?.toLowerCase()
            .replace(/(^\w|\s\w)/g, (match) => match?.toUpperCase())
        : '-',
      view: item?.imagePreview
        ? item?.imagePreview === 'LIST'
          ? 'One Frame'
          : item?.imagePreview === 'CUSTOM'
          ? 'Custom'
          : 'Carousel'
        : '-',
      target: item?.customersCount || '-',
      sent: item?.metric.sent || '-',
      impressions: item?.metric?.impressions || '-',
      engaged: item?.metric?.engaged || '-',
      ordered: item?.metric?.ordered || '-',
      roi: '-',
      status: (
        <GetStatus
          text={item?.status}
          bgColor={getColor(item?.status).bgColor}
          fontColor={getColor(item?.status).fontColor}
        />
      ),
      actions: (
        <div className="campaign-screen-resend-btn">
          <KebabMenu
            options={
              item?.status === PublishStatus.PUBLISHED
                ? kebabMenuOptions(
                    item?.customersCount ? item?.customersCount : 0
                  ).options.map((option) => ({
                    ...option,
                    onClick: () => option.onClick(item.id, item?.name),
                  }))
                : kebabMenuOptions(
                    item?.customersCount ? item?.customersCount : 0
                  ).optionsForNotPublished.map((option) => ({
                    ...option,
                    onClick: () => option.onClick(item.id, item?.name),
                  }))
            }
            CamId={item?.id}
          />{' '}
        </div>
      ),
    }));
  };

  const CreateCampaignModule = () => {
    if (action) {
      setOpenCreateCampaign(true);
    }
    return (
      <div
        className="campaign-screen-create"
        onClick={() => setOpenCreateCampaign(true)}
      >
        <img
          alt="add-circle"
          src={SHARED_SVGS.AddCircle}
          width="20px"
          height="20px"
          style={{ marginTop: '2px' }}
        />
        <GetString
          text="Create Campaign"
          fontSize="16px"
          fontColor="#33A7E8"
          fontStyle="semibold"
        />
      </div>
    );
  };
  console.log('successModal', successModal);

  useEffect(() => {
    isChecklistSidebarRendering &&
      updatedChecklistItemsStatus[userId]?.find(
        (item) => item?.title === 'View and Edit Campaigns'
      )?.isCompleted &&
      (() => {
        dispatch(updateChecklistItemCompleted('Review Campaign List'));
        // setTimeout(
        //   () =>
        //     dispatch(updateActiveChecklistTaskItem('View and Edit Campaigns')),
        //   5000
        // );
      })();
  }, []);

  return (
    <>
      <div
        className="campaign-screen"
        style={{ overflow: openCreateCampaign ? 'unset' : 'scroll' }}
      >
        {!openCreateCampaign ? (
          <>
            <div style={globalStyles.displayFlex}>
              <div className="campaign-screen-graph">
                <div className="campaign-screen-graph-header">
                  <GetString
                    text={'Revenue Trends'}
                    fontStyle="semibold"
                    fontSize="14px"
                  />
                  <CustomDateDropdown
                    epochScreenType={EpochScreenType.CAMPAIGN_DAY_WISE}
                    background={'shaded'}
                  />
                </div>
                <DayWiseReport
                  data={campaignDayWiseReport?.data}
                  isDataLoading={campaignDayWiseReport?.isLoading}
                  isDataEmpty={campaignDayWiseReport?.isDataEmpty}
                />
              </div>
              <div className="campaign-screen-graph" style={globalStyles.mR0}>
                <div className="campaign-screen-graph-header">
                  <GetString
                    text={'Overall Revenue'}
                    fontStyle="semibold"
                    fontSize="14px"
                  />
                  <CustomDateDropdown
                    epochScreenType={EpochScreenType.REVENUE_BREAKDOWN}
                    background={'shaded'}
                  />
                </div>
                <RevenueBreakdown
                  data={revenueBreakdownData?.data}
                  totalOrderValue={revenueBreakdownData?.totalOrderValue}
                  isDataLoading={revenueBreakdownData?.isLoading}
                />
              </div>
            </div>

            <div className="campaign-screen-view">
              <CustomHeader
                left={['heading']}
                right={[
                  'search',
                  'filter',
                  'calendar',
                  'break',
                  'other',
                  'break',
                  'pagination',
                ]}
                headingStyle={{
                  fontFamily: 'Segoe-UI-SemiBold',
                  marginLeft: 12,
                }}
                heading={{ text: 'Campaigns', fontSize: 16 }}
                pagination={{
                  startRecord: campaignListResponse?.data?.startRecord || 0,
                  endRecord: campaignListResponse?.data?.endRecord || 0,
                  totalRecords: campaignListResponse?.data?.totalCount || 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    (campaignListResponse?.data?.totalCount || 0) / pageSize
                  ),
                  setPageSize: setPageSize,
                  pageSize: pageSize,
                }}
                search={{
                  placeholderText: 'Search by Campaign Name',
                  searchActiveScreen: 'campaignScreen',
                }}
                calendar={{
                  dateSelectionRange: dateSelectionRange,
                  setDateSelectionRange: (val) => {
                    dispatch(
                      updateEpochTimeWithScreen({
                        startDate: val?.startDate,
                        endDate: val?.endDate,
                        screen: EpochScreenType.CAMPAIGN_LIST,
                      })
                    );
                  },
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                // Please Use Sift Filter
                filter={{}}
                SiftScreenType={SiftScreenEnum.CAMPAIGN_LIST_SCREEN}
                extraJSXElements={
                  isUserPermittedToCreateCampaign
                    ? [<CreateCampaignModule />]
                    : []
                }
                customHeaderStyles={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                }}
              />
              <AppliedSiftFilterView
                epochScreenType={EpochScreenType.CAMPAIGN_LIST}
              />
              <div className="campaign-screen-view-table-wrapper">
                {campaignListResponse.isLoading ? (
                  <div style={{ flex: 1, display: 'flex' }}>
                    <TableSkeleton columnCount={5} />
                  </div>
                ) : campaignListResponse?.data?.data?.length === 0 ? (
                  searchKey ? (
                    <EmptyViewNew
                      imageUrl={SHARED_PNGS.NoSearchResultsImage}
                      heading={'No Search Results Found'}
                      text={
                        'We couldn’t find any campaigns matching your search. Try a different keyword.'
                      }
                      textContainerStyles={{
                        width: '320px',
                      }}
                    />
                  ) : (
                    <EmptyViewNew
                      imageUrl={SHARED_PNGS.NoCampaignsImage}
                      heading="No Campaigns Available"
                      text="This section lists all campaigns with details like name, audience, and performance. Insights will populate once campaigns are active"
                      textContainerStyles={{
                        width: '730px',
                      }}
                      button={
                        <ZoButton
                          onClick={() => {
                            setOpenCreateCampaign(true);
                          }}
                          label={'Create'}
                          startIcon={
                            <img
                              src={SHARED_SVGS.IconPlus}
                              width={20}
                              height={20}
                            />
                          }
                          style={{
                            width: '100px',
                            color: '#ffffff',
                            fontSize: '14px',
                          }}
                        />
                      }
                    />
                  )
                ) : (
                  <AllInclusiveTable
                    columns={columns}
                    data={getColumnData() || []}
                    overrideCellWidth={true}
                    headerPaddingLeft={28}
                    customStyles={{
                      borderTop: '1px solid #EEEFF2',
                      borderBottom: '1px solid #EEEFF2',
                    }}
                    wrapperClassName={'fixActionColumn product-data-table'}
                  />
                )}
              </div>
            </div>
          </>
        ) : (
          <CreateCampaign
            onClose={() => {
              setOpenCreateCampaign(false);
              getAllCampaignList();
            }}
            actionType={actionType}
            setActionType={setActionType}
            setSuccessModal={setSuccessModal}
            successModal={successModal}
            setPublishNow={setPublishNow}
          />
        )}
      </div>

      {/* <SuccessModal
        open={successModal}
        onClose={() => {
          setSuccessModal(false);
        }}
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
              text={'You have successfully published campaign'}
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
            />
          </div>
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => {
            if (campaignId) {
              navigate(
                `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
              );
            }
          },
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => {
            setSuccessModal(false);
          },
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      /> */}
      <SuccessModal
        open={successModal}
        onClose={() => {
          setSuccessModal(false);
        }}
        heading={publishNow ? 'Campaign Published' : 'Campaign Saved as Draft'}
        content={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <GetString
              text={
                publishNow
                  ? 'You have successfully published campaign'
                  : 'Campaign saved successfully! You can publish later from the campaign list or detailed view'
              }
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
            />
          </div>
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => {
            if (campaignId) {
              navigate(
                `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
              );
            }
          },
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => {
            setSuccessModal(false);
          },
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      />
    </>
  );
};

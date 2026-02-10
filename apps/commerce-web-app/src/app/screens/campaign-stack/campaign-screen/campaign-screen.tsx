import React, { useRef, useState, useEffect } from 'react';
import './campaign-screen.scss';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import {
  AppliedSiftFilterView,
  CustomHeader,
  CustomDateDropdown,
  AppliedSmartFilterView,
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
  CustomBeacon,
  VideoThumbnail,
  WarningModal,
  Tooltip,
  CustomPopUp,
} from '@zonofi/shared';

import { useCampaingScreen } from '../hooks/useCampaignScreen';
import {
  CreateCampaign,
  DayWiseReport,
  RevenueBreakdown,
} from '@zonofi/commerce-campaign-stack';
import moment from 'moment';
import {
  GetStatus,
  GetString,
  KebabMenu,
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
} from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import {
  PublishStatus,
  SiftScreenEnum,
  dispatch,
  EpochScreenType,
  useAppSelector,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { CampaignDescription } from '../campaign-description/CampaignDescription';
import Popup from 'reactjs-popup';
import { SVGS } from '@zonofi/commerce-design-system';

export const CampaignScreen: React.FC<{}> = () => {
  const navigate = useNavigate();
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const [isHovered, setIsHovered] = useState(false);
  const [popup, setPopup] = useState(false);
  const createCampaignMenuRef = useRef<any>(null);
  const [isJourneyCampaignModalOpen, setIsJourneyCampaignModalOpen] =
    useState(false);

  const {
    columns,
    campaignListResponse,
    kebabMenuOptions,
    pageNo,
    pageSize,
    openCalender,
    dateRange,
    setOpenCalender,
    getColor,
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
    setCampaignId,
    botId,
    setBotId,
    updatePreferences,
    setWarningModal,
    warningModal,
    viewCampaignGraph,
    setViewCampaignGraph,
    setSelectedDraftCampaign,
    selectedDraftCampaign,
    campaignName,
    setCampaignName,
    campaignDescription,
    setCampaignDescription,
    createJourneyCampaign,
  } = useCampaingScreen();

  const getStatusTag = (status: boolean) => {
    if (!status) {
      return (
        <div className="message-bots-list-status-tag message-bots-list-status-tag-inactive">
          <span
            className="primary-font-regular"
            style={{ ...globalStyles.font12 }}
          >
            Inactive
          </span>
        </div>
      );
    }
    return (
      <div className="message-bots-list-status-tag message-bots-list-status-tag-active">
        <span
          className="primary-font-regular"
          style={{ ...globalStyles.font12 }}
        >
          Active
        </span>
      </div>
    );
  };

  const getColumnData = () => {
    return campaignListResponse?.data?.data?.map((item, index) => {
      const format = item?.template?.components?.find(
        (x) => x?.type === 'HEADER'
      )?.format;

      return {
        name: (
          <div
            className="campaign-screen-container-img-desc"
            onClick={() => {
              if (
                _.isNull(item?.audienceType) &&
                !item?.isCTWAEnabled &&
                _.isNull(item?.eventTriggers)
              ) {
                setSelectedDraftCampaign(item);
                setOpenCreateCampaign(true);
              } else {
                setSelectedDraftCampaign(undefined);

                navigate({
                  pathname: `/admin/campaign/details/${item.id}`,
                  search: '',
                });
                // if (!_.isNull(item?.botId)) {
                //   navigate(
                //     `/admin/campaign/details/${item.id}?journeyId=${item.id}`
                //   );
                // } else {
                //   const currentPath = location.pathname;

                // }

                if (isTourActive && activeTourTooltipIndex === 1) {
                  dispatch(
                    updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                  );
                }
              }
            }}
          >
            {format === 'VIDEO' ? (
              <VideoThumbnail
                src={item?.assets?.[0]?.source}
                height={50}
                width={55}
              />
            ) : (
              <img
                alt="img"
                src={
                  item?.assets[0]?.source &&
                  (item?.imagePreview === 'LIST' || format === 'IMAGE')
                    ? item?.assets[0]?.source
                    : !_.isNull(item?.eventTriggers)
                      ? SHARED_SVGS.EventSquareIcon
                      : !_.isNull(item?.adSource)
                        ? SHARED_SVGS.AdSourceSquareIcon
                        : item?.audienceType === 'static'
                          ? SHARED_SVGS.StandardSquareIcon
                          : item?.audienceType === 'dynamic_algo' ||
                              item?.audienceType === 'dynamic_rule'
                            ? SHARED_SVGS.SegmentSquareIcon
                            : SHARED_SVGS.CampaignDefaultImg
                }
                width={'52px'}
                height={'52px'}
                className="campaign-screen-container-img-desc-imgTag"
              />
            )}

            <div className="campaign-screen-container-product-desc">
              <div className="campaign-ctwa-container">
                <TexWithTruncate
                  title={
                    item.name
                      ? item.name.charAt(0).toUpperCase() + item.name.slice(1)
                      : ''
                  }
                  truncateValue={28}
                  // color={'#32A7E8'}
                  color={'#000'}
                  textWithHover={true}
                  fontSize={14}
                  fontStyle="semibold"
                />
              </div>

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 4,
                  flexWrap: 'wrap',
                }}
              >
                {item?.scheduleScope === 'CUSTOMER' ? (
                  <span
                    className="primary-font-regular"
                    style={{ color: '#454545', ...globalStyles.font12 }}
                  >
                    {`${item?.endDate ? 'Recurring' : 'Scheduled'}: Customer Level`}
                  </span>
                ) : (
                  !_.isNull(item?.startDate) && (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                      }}
                    >
                      <span
                        className="primary-font-regular"
                        style={{ color: '#454545', ...globalStyles.font12 }}
                      >
                        {item?.endDate ? 'Recurring: ' : 'Scheduled: '}
                      </span>
                      <span
                        className="campaign-schedule-container-details-date primary-font-regular"
                        style={{ color: '#454545', ...globalStyles.font12 }}
                      >
                        {moment(item?.startDate)
                          .tz('Asia/Kolkata')
                          .format('DD MMM, hh:mm A')}{' '}
                        {item?.endDate
                          ? `- ${moment(item?.endDate)
                              .tz('Asia/Kolkata')
                              .format('DD MMM, hh:mm A')}`
                          : ''}
                      </span>
                    </div>
                  )
                )}

                {item?.botDetails?.name && (
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      gap: '4px',
                    }}
                  >
                    <span
                      className="primary-font-regular"
                      style={{ color: '#454545', ...globalStyles.font12 }}
                    >{` ${!_.isNull(item?.startDate) ? '•' : ''} Bot: `}</span>
                    <TexWithTruncate
                      title={item?.botDetails?.name}
                      truncateValue={16}
                      color={'#454545'}
                      textWithHover={false}
                      fontSize={12}
                      fontStyle="regular"
                    />
                    {item?.botDetails?.name &&
                      !_.isEmpty(item?.botDetails?.name) &&
                      getStatusTag(item?.botDetails?.isEnabled ?? false)}
                  </div>
                )}
              </div>

              <div className="campaign-screen-container-date-desc">
                <img src={SVGS.NewCalenderIcon} height={16} width={16} alt="" />
                <GetString
                  text={` Created on ${
                    item?.createdDate && !_.isEmpty(item?.createdDate)
                      ? moment
                          .utc(item?.createdDate)
                          .local()
                          .format('DD MMM, hh:mm A')
                      : '-'
                  } `}
                  fontSize="12px"
                  fontColor="#8C8C8C"
                  style={{ whiteSpace: 'nowrap' }}
                />

                {!item?.isCTWAEnabled &&
                  _.isNull(item?.adSource) &&
                  _.isNull(item?.eventTriggers) && (
                    <>
                      <div className="campaign-screen-container-vr-line" />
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
                    </>
                  )}

                <div className="campaign-screen-container-vr-line" />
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
            {isTourActive &&
              [1, 9].includes(activeTourTooltipIndex) &&
              index === 0 && (
                <CustomBeacon style={{ top: '50%', left: '50%' }} />
              )}
          </div>
        ),
        type: !_.isNull(item?.eventTriggers) ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            <img
              src={SHARED_SVGS.EventsIcon}
              style={{ width: 20, height: 20 }}
            />
            <GetString text="Event" />
          </div>
        ) : !_.isNull(item?.adSource) ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            {item?.adSource === 'CTWA' || item?.adSource === 'METALEADGEN' ? (
              <Popup
                trigger={
                  <img
                    style={{ width: 20, height: 20, cursor: 'pointer' }}
                    src={SHARED_SVGS.MetaIcon}
                    alt="campaignFacebook"
                  />
                }
                on={['hover']}
                closeOnEscape
                arrow={false}
                arrowStyle={{ display: 'none' }}
                position={['bottom left', 'top left']}
              >
                <div className="campaign-ctwa-container-details">
                  <span className="campaign-ctwa-container-details-header primary-font-regular">
                    CTWA Enabled
                  </span>
                  <div className="campaign-ctwa-container-details-ad">
                    <span className="campaign-ctwa-container-details-ad-title primary-font-regular">
                      Ad Id
                    </span>
                    <span className="campaign-ctwa-container-details-add-value primary-font-regular">
                      {item?.adId ?? '-'}
                    </span>
                  </div>
                  <div className="campaign-ctwa-container-details-ad">
                    <span className="campaign-ctwa-container-details-ad-title primary-font-regular">
                      Post Id
                    </span>
                    <span className="campaign-ctwa-container-details-add-value primary-font-regular">
                      {item?.postId ?? '-'}
                    </span>
                  </div>
                </div>
              </Popup>
            ) : (
              <img
                src={SHARED_PNGS.IndiaMartIcon}
                style={{ width: 20, height: 20 }}
              />
            )}

            <GetString text={`${item?.adSource}`} />
          </div>
        ) : item?.audienceType === 'static' ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            <img src={SHARED_SVGS.Standard} style={{ width: 20, height: 20 }} />
            <GetString text="Standard" />
          </div>
        ) : item?.audienceType === 'dynamic_algo' ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            <img
              src={SHARED_SVGS.Bysegments}
              style={{ width: 20, height: 20 }}
            />
            <GetString text="Dynamic Algo" />
          </div>
        ) : item?.audienceType === 'dynamic_rule' ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            <img
              src={SHARED_SVGS.Bysegments}
              style={{ width: 20, height: 20 }}
            />
            <GetString text="Segments" />
          </div>
        ) : (
          ''
        ),

        target:
          item?.isCTWAEnabled ||
          !_.isNull(item?.adSource) ||
          !_.isNull(item?.eventTriggers) ? (
            <GetString text="None" fontColor="#BFBFBF" />
          ) : (
            item?.customersCount || '-'
          ),
        sent: item?.metric.sent || '-',
        impressions: item?.metric?.impressions || '-',
        engaged: item?.metric?.engaged || '-',
        ordered: item?.metric?.ordered || '-',
        roi: '-',
        status: (
          <GetStatus
            text={!_.isNull(item?.botId) ? 'Active' : item?.status}
            bgColor={
              getColor(!_.isNull(item?.botId) ? 'Active' : item?.status).bgColor
            }
            fontColor={
              getColor(!_.isNull(item?.botId) ? 'Active' : item?.status)
                .fontColor
            }
          />
        ),
        actions: (
          <div className="campaign-screen-container-resend-btn">
            <KebabMenu
              options={
                item?.status === PublishStatus.PUBLISHED
                  ? kebabMenuOptions(
                      item?.customersCount ? item?.customersCount : 0
                    ).options.map((option) => ({
                      ...option,
                      ...(option.text === 'Delete'
                        ? { fontColor: '#DD360C' }
                        : {}),
                      onClick: () => option.onClick(item.id, item?.name),
                      className:
                        option.text === 'Delete'
                          ? 'custom-kabab-option delete-item'
                          : 'custom-kabab-option',
                      nativeID: 'generic-table-cell-text',
                    }))
                  : kebabMenuOptions(
                      item?.customersCount ? item?.customersCount : 0
                    ).optionsForNotPublished.map((option) => ({
                      ...option,
                      ...(option.text === 'Delete'
                        ? { fontColor: '#DD360C' }
                        : {}),
                      onClick: () => option.onClick(item.id, item?.name),
                      className:
                        option.text === 'Delete'
                          ? 'custom-kabab-option delete-item'
                          : 'custom-kabab-option',
                      nativeID: 'generic-table-cell-text',
                    }))
              }
              CamId={item?.id}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              styles={{ marginTop: 5 }}
            />{' '}
          </div>
        ),
      };
    });
  };

  const CreateCampaignModule = () => {
    return (
      <CustomPopUp
        popupRef={createCampaignMenuRef}
        event="click"
        // position={['bottom left', 'bottom right']}
        arrow={false}
        open={popup}
        onOpen={() => setPopup(true)}
        onClose={() => setPopup(false)}
        position={['bottom right', 'top right']}
        contentStyles={{
          padding: 0,
          marginLeft: 4,
          marginTop: 4,
          border: 'none',
          backgroundColor: 'transparent',
          zIndex: 100000,
          transform: 'translateY(0px) !important',
          boxShadow: '0px 0px 12px 0px #00000040',
        }}
        border={{
          borderWidth: 1,
          borderColor: '#D9D9D9',
          borderRadius: 8,
          borderStyle: 'solid',
        }}
        borderRadius={8}
        padding={0}
        containerStyles={{ overflow: 'hidden' }}
        icon={
          <div className="campaign-create-trigger">
            <div className="campaign-screen-container-create">
              <SHARED_SVGS.AddCircleUnfilled
                color="#33a7e8"
                width={18}
                height={18}
              />
              <GetString
                text="Create Campaign"
                fontSize="16px"
                fontColor="#33A7E8"
                fontStyle="semibold"
              />
              <img
                src={SHARED_SVGS.ArrowDownBlue}
                alt=""
                style={{
                  transition: 'transform 0.3s ease',
                  transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            </div>
          </div>
        }
        content={
          <div className="campaign-create-dropdown-menu">
            <div
              className="campaign-create-dropdown-item"
              onClick={() => {
                createCampaignMenuRef?.current?.close?.();
                setPopup(false);
                const currentPath = location.pathname;
                navigate({
                  pathname: currentPath,
                  search: '',
                });
                setOpenCreateCampaign(true);
              }}
            >
              <img
                className="campaign-create-dropdown-item-icon"
                src={SHARED_SVGS.CampaignLogoBlackIcon}
                alt=""
                style={{ width: '16px', height: '16px' }}
              />
              <GetString
                text="General Campaign"
                fontSize="14px"
                fontColor="#000"
                fontStyle="regular"
              />
            </div>
            <div
              className="campaign-create-dropdown-item"
              onClick={() => {
                createCampaignMenuRef?.current?.close?.();
                setPopup(false);
                setCampaignName('');
                setCampaignDescription('');
                setIsJourneyCampaignModalOpen(true);
              }}
            >
              <img
                className="campaign-create-dropdown-item-icon"
                src={SHARED_SVGS.LibraryIcon}
                alt=""
                style={{ width: '16px', height: '16px' }}
              />
              <GetString
                text="Journey Designer"
                fontSize="14px"
                fontColor="#000"
                fontStyle="regular"
              />
            </div>
          </div>
        }
      />
    );
  };

  return (
    <>
      <div className="campaign-screen">
        {!openCreateCampaign ? (
          <div className="campaign-screen-container tour-campaign-screen">
            {viewCampaignGraph && (
              <div className="campaign-screen-container-graph-container">
                <div className="campaign-screen-container-graph">
                  <div className="campaign-screen-container-graph-header">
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
                <div
                  className="campaign-screen-container-graph"
                  style={globalStyles.mR0}
                >
                  <div className="campaign-screen-container-graph-header">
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
            )}

            <div className="campaign-screen-container-view">
              <CustomHeader
                left={['heading']}
                right={[
                  'search',
                  'filter',
                  'calendar',
                  'refresh',
                  'text',
                  'break',
                  'other',
                  'break',
                  'pagination',
                ]}
                textJsxElement={
                  <div
                    className="view-campaign-graph-container"
                    onClick={() => setViewCampaignGraph(!viewCampaignGraph)}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    <Tooltip
                      title={viewCampaignGraph ? 'Hide Graph' : 'Show Graph'}
                      arrow
                    >
                      <img
                        src={
                          viewCampaignGraph
                            ? isHovered
                              ? SHARED_SVGS?.CampaignGraphHideHoverIcon
                              : SHARED_SVGS?.CampaignGraphHideIcon
                            : isHovered
                              ? SHARED_SVGS?.CampaignGraphShowHoverIcon
                              : SHARED_SVGS?.CampaignGraphShowIcon
                        }
                        alt="CampaignGraphView"
                        style={{
                          cursor: 'pointer',
                          width: '34px',
                          height: '34px',
                          borderRadius: 4,
                        }}
                      />
                    </Tooltip>
                  </div>
                }
                refreshOnClickEvent={() => {
                  return getAllCampaignList();
                }}
                headingStyle={{
                  fontFamily: 'Segoe-UI-SemiBold',
                  marginLeft: 0,
                  color: '#000',
                }}
                heading={{ text: 'Campaigns', fontSize: 16 }}
                pagination={{
                  startRecord: campaignListResponse?.data?.startRecord || 0,
                  endRecord: campaignListResponse?.data?.endRecord || 0,
                  totalRecords: campaignListResponse?.data?.totalCount || 0,
                  setPageNo: (pageNo) => {
                    updatePreferences({ pageNo });
                  },
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    (campaignListResponse?.data?.totalCount || 0) / pageSize
                  ),
                  setPageSize: (val) => {
                    updatePreferences({ pageSize: val, pageNo: 1 });
                  },
                  pageSize: pageSize,
                }}
                search={{
                  placeholderText: 'Search by Campaign Name',
                  searchActiveScreen: 'campaignScreen',
                }}
                calendar={{
                  dateSelectionRange: dateRange,
                  setDateSelectionRange: (val) => {
                    // dispatch(
                    //   updateEpochTimeWithScreen({
                    //     startDate: val?.startDate,
                    //     endDate: val?.endDate,
                    //     screen: EpochScreenType.CAMPAIGN_LIST,
                    //   })
                    // );
                    updatePreferences({
                      dateRange: {
                        startDate: val.startDate.toString(),
                        endDate: val.endDate.toString(),
                      },
                      pageNo: 1,
                    });
                  },
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                filter={{
                  // stringInputItemOptions: [StringInputItemOptions.botName],
                  listInputItemOptions: [
                    ListInputItemOptions.botTypeList,
                    ListInputItemOptions.campaignStatus,
                    ListInputItemOptions.imagePreview,
                    ListInputItemOptions.audienceType,
                    ListInputItemOptions.adSource,
                  ],
                }}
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
              <AppliedSmartFilterView />
              <div className="campaign-screen-container-view-table-wrapper">
                {campaignListResponse?.isUninitialized ||
                campaignListResponse.isLoading ? (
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
                        isUserPermittedToCreateCampaign ? (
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
                        ) : null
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
                    wrapperClassName={
                      'fixActionColumn product-data-table tour-campaign-data-table'
                    }
                  />
                )}
              </div>
            </div>
          </div>
        ) : (
          <CreateCampaign
            onClose={() => {
              setSelectedDraftCampaign(undefined);
              setOpenCreateCampaign(false);
              getAllCampaignList();
            }}
            setBotId={setBotId}
            setCampaignId={setCampaignId}
            actionType={actionType}
            setActionType={setActionType}
            setSuccessModal={setSuccessModal}
            successModal={successModal}
            setPublishNow={setPublishNow}
            selectedDraftCampaign={selectedDraftCampaign}
          />
        )}
      </div>

      <Dialog
        open={isJourneyCampaignModalOpen}
        onClose={() => setIsJourneyCampaignModalOpen(false)}
        PaperProps={{
          className: 'journey-campaign-dialog-paper',
        }}
      >
        <DialogTitle className="journey-campaign-dialog-title">
          <GetString
            text="Create Journey Campaign"
            fontSize="16px"
            fontColor="#000"
            fontStyle="semibold"
          />
        </DialogTitle>
        <DialogContent className="journey-campaign-dialog-content">
          <div className="journey-campaign-form">
            <div className="journey-campaign-form-field">
              <ZoInputText
                name="journeyCampaignName"
                title="Campaign Name"
                required={true}
                value={campaignName}
                placeholder="Enter campaign name"
                maxLength={60}
                endAdornment={
                  <span className="journey-campaign-char-count">
                    {campaignName?.length ?? 0}/60
                  </span>
                }
                inputFieldProps={{
                  value: campaignName,
                  onChange: (e) => setCampaignName(e?.target?.value ?? ''),
                }}
                onBlur={() => {}}
              />
            </div>

            <div className="journey-campaign-form-field">
              <ZoInputTextArea
                title="Description"
                required={true}
                value={campaignDescription}
                placeholder="Enter description"
                minRows={5}
                hideResize={true}
                charLimit={300}
                constraintIndicator={`Min 50 • ${campaignDescription?.length ?? 0}/300`}
                inputTextAreaStyle={{
                  resize: 'none',
                }}
                onChange={(e) => setCampaignDescription(e?.target?.value ?? '')}
              />
            </div>
          </div>
        </DialogContent>
        <DialogActions className="journey-campaign-dialog-actions">
          <ZoButton
            variant="secondary"
            label="Cancel"
            className="journey-campaign-cancel-btn"
            onClick={() => setIsJourneyCampaignModalOpen(false)}
          />
          <ZoButton
            variant="primary"
            label="Create Campaign"
            className="journey-campaign-create-btn"
            disabled={
              _.isEmpty(campaignName?.trim()) ||
              _.isEmpty(campaignDescription?.trim())
            }
            onClick={() => {
              createJourneyCampaign();
              setIsJourneyCampaignModalOpen(false);
            }}
          />
        </DialogActions>
      </Dialog>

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
      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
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
        warningIcon={SHARED_PNGS.Delete}
      />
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
              if (!_.isNull(botId) && botId?.length > 0) {
                navigate(
                  `/admin/campaign/details/${campaignId}?journeyId=${campaignId}`
                );
              } else {
                navigate(`/admin/campaign/details/${campaignId}`);
              }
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

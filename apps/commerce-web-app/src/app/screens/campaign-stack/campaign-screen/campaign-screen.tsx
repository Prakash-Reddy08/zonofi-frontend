import React, { useContext } from 'react';
import './campaign-screen.scss';
import {
  AppliedSiftFilterView,
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  TexWithTruncate,
  SHARED_PNGS,
  globalStyles,
  SuccessModal,
  CustomSvg,
  CustomDateDropdown,
} from '@zonofi/shared';
import { useCampaingScreen } from '../hooks/useCampaignScreen';
import { CreateCampaignDrawer } from '@zonofi/commerce-campaign-stack';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import moment from 'moment';
import { GetStatus, GetString, KebabMenu } from '@zonofi/zo-components';
import { EmptyView } from '@zonofi/commerce-design-system';
import { useNavigate } from 'react-router-dom';
import {
  CampaignRevenue,
  DayWiseReport,
  RevenueBreakdown,
} from '@zonofi/commerce-campaign-stack';
import {
  ListInputItemOptions,
  CampaignActionType,
  PublishStatus,
  SiftScreenEnum,
  updateEpochTimeWithScreen,
  dispatch,
  EpochScreenType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
export const CampaignScreen: React.FC<{}> = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const {
    columns,
    openDrawer,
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
    setOpenDrawer,
    getAllCampaignList,
    isUserPermittedToCreateCampaign,
    successModal,
    setSuccessModal,
    campaignId,
    actionType,
    setActionType,
    revenueReportData,
    revenueBreakdownData,
  } = useCampaingScreen();

  const getColumnData = () => {
    return campaignListResponse?.data?.data?.map((item) => ({
      name: (
        <div
          className="campaign-screen-img-desc"
          onClick={() =>
            navigate(
              `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${item.id}`
            )
          }
        >
          <img
            alt="img"
            src={
              item?.assets[0]?.source && item?.imagePreview === 'LIST'
                ? item?.assets[0]?.source
                : SHARED_SVGS.CampaignDefaultImg
            }
            width={'78px'}
            height={'52px'}
          />
          <div className="campaign-screen-product-desc">
            <TexWithTruncate
              title={item.name}
              truncateValue={28}
              color={'#32A7E8'}
              textWithHover={true}
              fontSize={14}
              fontFamily={theme.fontConfig.semiBold.fontFamily}
            />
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

  const CreateCampaign = () => {
    return (
      <div
        className="campaign-screen-create"
        onClick={() => setOpenDrawer(true)}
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

  return (
    <>
      <div className="campaign-screen">
        <div style={globalStyles.displayFlex}>
          <div className="campaign-screen-graph">
            <div className="campaign-screen-graph-header">
              <GetString text={'Campaign Revenue'} fontStyle="semibold" />
              <CustomDateDropdown
                epochScreenType={EpochScreenType.CAMPAIGN_REVENUE}
                background={'shaded'}
              />
            </div>
            {/* <CampaignRevenue
              data={revenueReportData?.data}
              isDataLoading={revenueReportData?.isLoading}
            /> */}
            <DayWiseReport
            data={[
              { date: "2025-02-20", fieldTeam: 42000, selfService: 18000, campaign: 12000, totalRevenue: 72000 },
              { date: "2025-02-21", fieldTeam: 45000, selfService: 22000, campaign: 15000, totalRevenue: 82000 },
              { date: "2025-02-22", fieldTeam: 8550, selfService: 4244, campaign: 3444, totalRevenue:  16238},
              { date: "2025-02-23", fieldTeam: 40000, selfService: 20000, campaign: 14000, totalRevenue: 74000 },
              { date: "2025-02-24", fieldTeam: 47000, selfService: 23000, campaign: 16000, totalRevenue: 86000 },
              { date: "2025-02-25", fieldTeam: 50000, selfService: 27000, campaign: 19000, totalRevenue: 96000 },
              { date: "2025-02-26", fieldTeam: 42000, selfService: 21000, campaign: 13000, totalRevenue: 76000 },
              { date: "2025-02-27", fieldTeam: 46000, selfService: 24000, campaign: 15000, totalRevenue: 85000 },
              { date: "2025-02-28", fieldTeam: 49000, selfService: 26000, campaign: 18000, totalRevenue: 93000 },
              { date: "2025-02-29", fieldTeam: 53000, selfService: 28000, campaign: 20000, totalRevenue: 101000 }
            ]}
             isDataLoading={false}
             />
          </div>
          <div className="campaign-screen-graph" style={globalStyles.mR0}>
            <div className="campaign-screen-graph-header">
              <GetString text={'Overall Revenue'} fontStyle="semibold" />
              <CustomDateDropdown
                epochScreenType={EpochScreenType.REVENUE_BREAKDOWN}
                background={'shaded'}
              />
            </div>
            <RevenueBreakdown
              data={revenueBreakdownData?.data}
              isDataLoading={revenueBreakdownData?.isLoading}
            />
          </div>
        </div>
        <div className="campaign-screen-view">
          <CustomHeader
            left={['heading']}
            right={[
              'search',
              'calendar',
              'columns',
              'filter',
              'other',
              'break',
              'pagination',
            ]}
            heading={{ text: '' }}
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
              isUserPermittedToCreateCampaign ? [<CreateCampaign />] : []
            }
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
              <EmptyView
                header={'No campaign yet!'}
                subHeader={'No problem — let’s start one!'}
                headerStyle={{ marginTop: -4 }}
                action={{
                  text: 'Create Campaign',
                  function: () => {
                    setOpenDrawer(true);
                  },
                }}
                icon={
                  <img
                    src={SHARED_PNGS.CampaignIcon}
                    alt=""
                    style={{ height: 173, width: 174, marginLeft: 20 }}
                  />
                }
              />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getColumnData() || []}
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                }}
                wrapperClassName={'fixActionColumn'}
              />
            )}
          </div>
        </div>
      </div>
      <CreateCampaignDrawer
        open={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
          getAllCampaignList();
        }}
        actionType={actionType}
        setActionType={setActionType}
      />
      <SuccessModal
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
      />
    </>
  );
};

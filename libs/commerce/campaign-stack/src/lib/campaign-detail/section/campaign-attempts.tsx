import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import './campaign-attempts.scss';
import React, { useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  globalStyles,
} from '@zonofi/shared';
import {
  CampaignAttemptCustomer,
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  MetricData,
  SiftScreenEnum,
  useAppSelector,
  useGetIsUserPermitted,
  getToken,
  getRefreshToken,
  getWorkspaceId,
  setCustomerPaymentSearch,
  CampaignScheduleDetails,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
interface ModifiedCustomers extends Omit<CampaignAttemptCustomer, 'stats'> {
  stats: MetricData[];
}
import _ from 'lodash';
import { getConfigValue } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';

interface CampaignAttemptsProps {
  openCampaignDrawer?: boolean;
  columns: any;
  pageNo: number;
  pageSize: number;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  isLoading: boolean;
  isError: boolean;
  customers?: CampaignAttemptCustomer[];
  onCancelSearch: () => void;
  handleKeyEnter: () => void;
  getAttemptsList: (attemptId?: string, searchKey?: string) => void;
  customerIds: string[];
  removeCustomer: (customerIds: string[]) => void;
  isSuccess: boolean;
  activeItem: {
    id: string;
  }[];
  downloadCampaignCustomer: () => void;
  isDownloadLoading: boolean;
  getChannelDetailsByCustomer: (
    customerId: string,
    channelType: string
  ) => void;
  onSelectPage: (pageSize: number) => void;
  dates: {
    id: string;
    attemptDate: string;
  }[];
  setAttemptId: React.Dispatch<React.SetStateAction<string>>;
  attemptId: string;
  isCTWAEnabled: boolean;
  botId: string;
  selectedBlockId?: string;
  setSelectedBlockId?: React.Dispatch<React.SetStateAction<string | undefined>>;
  setOpenCustomerStatsDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  schedules?: CampaignScheduleDetails[];
}

export const CampaignAttempts: React.FC<CampaignAttemptsProps> = ({
  openCampaignDrawer,
  columns,
  pageNo,
  pageSize,
  setPageNo,
  startRecord,
  endRecord,
  totalRecords,
  isLoading,
  isError,
  onCancelSearch,
  handleKeyEnter,
  customerIds,
  downloadCampaignCustomer,
  isDownloadLoading,
  getChannelDetailsByCustomer,
  onSelectPage,
  customers,
  dates,
  attemptId,
  setAttemptId,
  isCTWAEnabled,
  botId,
  selectedBlockId,
  setSelectedBlockId,
  setOpenCustomerStatsDrawer,
  schedules,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [searchParams] = useSearchParams();
  const journeyId = searchParams.get('journeyId');

  const mergeMetricsByInviteId = (data: any[]) => {
    const result: Record<string, ModifiedCustomers> = {};

    data.forEach((item) => {
      const { inviteId, stats, ...rest } = item;

      if (!result[inviteId]) {
        result[inviteId] = { ...rest, inviteId, stats: [stats] };
      } else {
        result[inviteId].stats.push(stats);
      }
    });

    return Object.values(result);
  };

  const renderTickIcon = () => (
    <img src={SHARED_SVGS?.RightBlack} style={{ height: 20, width: 20 }} />
  );

  const renderErrorIcon = () => (
    <img src={SHARED_SVGS?.ErrorIcon} style={{ height: 20, width: 20 }} />
  );

  const normalizeString = (str: string) => {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const tabs = [
    {
      tabName: 'Customers',
      tabWidth: 135,
    },
    {
      tabName: 'Workflow',
      tabWidth: 130,
    },
  ];

  const getTableData = (data: CampaignAttemptCustomer[]) => {
    return data?.map((item, index) => {
      const schedule = schedules?.find((x) => x?.customerId === item?.id);
      return {
        sNo: item?.isFooter ? '' : (index + startRecord)?.toString(),
        // customerCode: item?.customerCode ?? '-',
        customerName: item?.isFooter
          ? item?.customerName
          : {
              companyName: item?.firmName
                ? item?.firmName
                : item?.customerName || '-',
              name: `${item?.firstName ? `${item?.firstName} • ` : ''}+${
                (item?.mobileNo || item?.phoneNumber) ?? '-'
              }`,
              profilePic: '',
              status: '',
              isHyperLinkWithNoUnderline: false,
              onClick: () => {
                // navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path)
                getChannelDetailsByCustomer(item?.id, 'C');
              },
              textStyle: { color: '#32A7E8' },
              textOverflowLimit: 25,
            },
        schedule: item?.isFooter ? (
          ''
        ) : (
          <GetString
            text={`${moment(
              moment.utc(schedule?.startDate).tz('Asia/Kolkata').toDate(),
              'DD-MM-YYYY HH:mm:ss'
            ).format('DD MMM, hh:mm A')} - ${
              schedule?.endDate
                ? moment(
                    moment.utc(schedule?.endDate).tz('Asia/Kolkata').toDate(),
                    'DD-MM-YYYY HH:mm:ss'
                  ).format('DD MMM, hh:mm A')
                : 'NA'
            }`}
          />
        ),
        addedDate: (
          <div className="campaign-flex-column-gap">
            <span className="seller-font-size-regular">
              {moment(item?.addedDate).format('DD MMM')}
            </span>
            <span className="seller-font-size-small">
              {moment(item?.addedDate).format('LT')}
            </span>
          </div>
        ),
        sent: item?.sent ? (
          item?.sent
        ) : item?.stats?.MESSAGE_SENT || item?.stats?.MESSAGE_DELIVERED ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <CustomSvg
              svg={SHARED_SVGS.RightIcon}
              colors={{
                fill: '#2ABB7F',
              }}
              height={20}
              width={20}
            />
            <GetString
              text={
                item?.stats?.MESSAGE_SENT?.description ||
                item?.stats?.MESSAGE_DELIVERED?.description
              }
              fontStyle="regular"
              fontSize="10px"
              fontColor="#2ABB7F"
            />
          </div>
        ) : item?.stats?.error ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderErrorIcon()}
            <TexWithTruncate
              title={item?.stats?.error?.type ?? ''}
              truncateValue={36}
              color="#DD360C"
              fontSize={10}
            />
          </div>
        ) : (
          '-'
        ),
        impressions: item?.impressions
          ? item?.impressions
          : item?.stats?.MESSAGE_SEEN
            ? renderTickIcon()
            : '-',
        engaged: item?.engaged
          ? item?.engaged
          : item?.stats?.engaged
            ? renderTickIcon()
            : '-',
        ordered: item?.ordered
          ? item?.ordered
          : item?.stats?.ordered
            ? renderTickIcon()
            : '-',
        completed: item?.isFooter
          ? item?.isCompleted
          : item?.stats?.isCompleted
            ? renderTickIcon()
            : '-',
        style: {
          ...(item?.isFooter
            ? {
                height: '65px',
                backgroundColor: '#132C45',
                boxShadow: 'rgba(0, 0, 0, 0.16) 0px 0px 3px 0.5px',
                zIndex: 9999999999999999999,
              }
            : {}),
        },
      };
    });
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const renderDownlodAction = () => {
    return (
      <div
        style={{
          ...globalStyles.mT3,
          cursor: 'pointer',
          display: 'inline-block',
          background: isHovered ? '#EBF6FD' : 'transparent',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          downloadCampaignCustomer();
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.DownloadComponent}
          height={24}
          width={24}
          colors={{
            fill: isHovered ? '#32A7E8' : '#262626',
          }}
        />
      </div>
    );
  };

  const renderDatesDropDown = () => (
    <div
      style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
    >
      <GetString text="Published Date" fontSize="14px" />
      <div style={{ width: 245, ...globalStyles.mL12 }}>
        <ZoSelect
          title=""
          value={
            dates?.find((x) => x?.attemptDate === attemptId)?.attemptDate ??
            dates?.[0]?.attemptDate
          }
          options={dates?.map((x) => ({
            label: x?.attemptDate,
            value: x?.attemptDate,
          }))}
          placeholder="Select Date"
          onSelectValue={(selctedValue) => {
            const id =
              dates?.find((x) => x?.attemptDate === selctedValue)?.id || '';
            setAttemptId(id);
          }}
          startAdornment={
            <img
              src={SHARED_SVGS.CalendarIcon}
              style={{ width: 20, height: 20 }}
            />
          }
          selectInputStyle={{
            fontWeight: 400,
            fontFamily: 'Segoe-UI-VF',
            fontSize: '14px',
          }}
          customInputStyle={{
            height: '36px',
            borderRadius: '4px',
            fontSize: '12px',
            paddingRight: '0px',
            fontWeight: 400,
            fontFamily: 'Segoe-UI-VF',
            border: '0.5px solid #D9D9D9',
            //@ts-ignore
            '& .MuiSelect-select': {
              marginTop: '4px',
            },
          }}
          required={false}
        />
      </div>
    </div>
  );

  const iframeUrl = useMemo(
    () =>
      attemptId &&
      `${process.env.NX_TYPEBOT_LOCAL_URL}/typebots/${botId}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&attemptId=${attemptId}&isGuest=true`,
    [attemptId, token, refreshToken, workspaceId]
  );

  useEffect(() => {
    const handleResponseFromIframe = (event) => {
      console.log('[local env] : ', process.env.NX_TYPEBOT_LOCAL_URL);
      if (event.origin !== process.env.NX_TYPEBOT_LOCAL_URL) {
        return;
      }

      if (event.data.type === 'openCustomerStats') {
        console.log('Got response from iframe:', event.data.payload);
        const { blockId, attemptId } = event.data?.payload;
        console.log('[Payload Extraction]', blockId, attemptId);
        if (blockId) {
          console.log('[Payload Extraction]', blockId, attemptId);
          setSelectedBlockId?.(blockId);
          setOpenCustomerStatsDrawer?.(true);
        }
      }
    };

    window.addEventListener('message', handleResponseFromIframe);

    return () => {
      window.removeEventListener('message', handleResponseFromIframe);
    };
  }, []);

  console.log('iframeUrl : ', iframeUrl);

  console.log('iframeUrl', iframeUrl);

  return (
    <div className="customer-products-list">
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR16 }}>
        <CustomHeader
          left={!journeyId ? ['other'] : ['newTabs']}
          right={
            selectedTab === 1
              ? []
              : !journeyId
                ? ['search', 'filter', 'action', 'break', 'pagination']
                : ['other', 'search', 'filter', 'action', 'break', 'pagination']
          }
          customHeight={60}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalRecords,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.campaignStatus],
            listInputItemOptionsWithSearch: [
              ListInputItemOptionsWithSearch.dynamicSegments,
              ListInputItemOptionsWithSearch.routes,
              ListInputItemOptionsWithSearch.segments,
            ],
          }}
          SiftScreenType={SiftScreenEnum.CAMPAIGN_ATTEMPTS}
          iconSize={25}
          extraJSXElements={isCTWAEnabled ? [] : [renderDatesDropDown()]}
          tabs={{
            setSelectedTab: (e) => {
              setSelectedTab(e);
            },
            selectedTab: selectedTab,
            tabContent: tabs,
            tabButtonContainerStyles: {
              paddingLeft: 0,
              marginLeft: 0,
              paddingBottom: 0,
            },
            tabTextStyle: {
              fontSize: '16px',
              lineHeight: '22px',
            },
            tabButtonStyle: {
              minWidth: '195px',
              height: '58px',
            },
            tabHeight: 58,
            changeHoverState: true,
          }}
          search={{
            searchActiveScreen: 'campaignCustomers',
            handleKeyEnter: handleKeyEnter,
            onCancelSearch: onCancelSearch,
            width: 278,
            borderColor: '#32A7E8',
            placeholderText: 'Search by firm, contact name',
          }}
          actionJsxElement={renderDownlodAction()}
        />
      </div>
      {selectedTab === 0 ? (
        <>
          <AppliedSiftFilterView />
          {isLoading ? (
            <div style={{ width: '100%', display: 'flex' }}>
              <TableSkeleton columnCount={7} />
            </div>
          ) : customerIds?.length === 0 || isError ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColAlCenterJcCenter,
                height: '100%',
              }}
            >
              <img
                src={SHARED_SVGS.NoResults}
                style={{ height: 180, width: 180 }}
              />
              <GetString
                text={'No Results Found'}
                fontStyle={'semibold'}
                fontColor={'#626F86'}
                style={{
                  textAlign: 'center',
                }}
              />
            </div>
          ) : (
            <div style={{ overflow: 'scroll', height: '100%' }}>
              <AllInclusiveTable
                columns={columns}
                data={getTableData(customers || [])}
                overrideCellWidth={true}
                columnIndicesAllowedToBeSpanned={[0, 1, 2, 8]}
                TableStyles={{ height: '100%' }}
                cellStyles={{
                  verticalAlign: 'top',
                  paddingTop: '12px',
                  borderBottom: '1px solid #F0F0F0',
                  backgroundColor: '#FCFCFC',
                }}
                isLastColumnFixed={true}
                tableContainerStyles={{ overflow: 'inherit' }}
                wrapperClassName={
                  'fixLastRow product-data-table tour-campaign-data-table'
                }
              />
            </div>
          )}
        </>
      ) : (
        <>
          <div
            style={{ height: 1, width: '100%', backgroundColor: '#D9D9D9' }}
          />
          {attemptId && (
            <iframe
              src={iframeUrl}
              width="100%"
              height="100%"
              className="typebot-preview-drawer-iframe"
            />
          )}
        </>
      )}
    </div>
  );
};

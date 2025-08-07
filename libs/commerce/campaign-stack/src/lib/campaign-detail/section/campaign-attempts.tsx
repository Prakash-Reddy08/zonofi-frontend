import {
  AppliedSmartFilterView,
  CustomHeader,
  CustomerKebabMenu,
} from '@zonofi/seller-design-system';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  globalStyles,
} from '@zonofi/shared';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { CampaignAttemptCustomer, MetricData } from '@zonofi/seller-rtk-store';
import moment from 'moment';
interface ModifiedCustomers extends Omit<CampaignAttemptCustomer, 'stats'> {
  stats: MetricData[];
}
import _ from 'lodash';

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
}) => {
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

  const getTableData = (data: CampaignAttemptCustomer[]) => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData: any = [];
    let newIndex = 0;
    mergeMetricsByInviteId(data)?.forEach((item, index) => {
      rowIndexToRowSpanCount.set(newIndex, item?.stats?.length || 1);
      ++newIndex;
      columnData.push({
        sNo: !_.isUndefined(item?.sNo)
          ? item?.sNo
          : index + (startRecord || 1)?.toString(),
        customerCode: item?.customerCode ?? '-',
        customerName: item?.name
          ? item?.name
          : {
              companyName: item?.firmName
                ? item?.firmName
                : item?.customerName || '-',
              name: `${item?.firstName ? `${item?.firstName} • ` : ''}+91${
                (item?.mobileNo?.slice(3) || item?.phoneNumber?.slice(3)) ?? '-'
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
        ) : item?.stats?.[0]?.MESSAGE_SENT ||
          item?.stats?.[0]?.MESSAGE_DELIVERED ? (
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
                item?.stats?.[0]?.MESSAGE_SENT?.description ||
                item?.stats?.[0]?.MESSAGE_DELIVERED?.description
              }
              fontStyle="regular"
              fontSize="10px"
              fontColor="#2ABB7F"
            />
          </div>
        ) : item?.stats?.[0]?.error ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderErrorIcon()}
            <TexWithTruncate
              title={item?.stats?.[0]?.error?.type ?? ''}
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
          : item?.stats?.[0]?.MESSAGE_SEEN
          ? renderTickIcon()
          : '-',
        engaged: item?.engaged
          ? item?.engaged
          : item?.stats?.[0]?.engaged
          ? renderTickIcon()
          : '-',
        ordered: item?.ordered
          ? item?.ordered
          : item?.stats?.[0]?.ordered
          ? renderTickIcon()
          : '-',
        style: {
          ...(item?.isFooter
            ? {
                backgroundColor: '#fff',
                boxShadow: 'rgba(0, 0, 0, 0.16) 0px 0px 3px 0.5px',
                zIndex: 9999999999999999999,
              }
            : {}),
        },
      });
      for (let i = 1; i < item?.stats?.length; i++) {
        newIndex++;
        columnData.push({
          sNo: null,
          customerCode: null,
          customerName: item?.name ? item?.name : null,
          sentDate: item?.stats?.[i]?.MESSAGE_SENT?.dateTime
            ? moment(item?.stats?.[i]?.MESSAGE_SENT?.dateTime).format(
                'DD/MM/YYYY'
              )
            : item?.stats?.[i]?.ERROR?.dateTime
            ? moment(item?.stats?.[i]?.ERROR?.dateTime).format('DD/MM/YYYY')
            : item?.stats?.[i]?.error?.dateTime
            ? moment(item?.stats?.[i]?.error?.dateTime).format('DD/MM/YYYY')
            : '-',
          sent:
            item?.stats?.[i]?.MESSAGE_SENT ||
            item?.stats?.[i]?.MESSAGE_DELIVERED ? (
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
                    item?.stats?.[i]?.MESSAGE_SENT?.description ||
                    item?.stats?.[i]?.MESSAGE_DELIVERED?.description
                  }
                  fontStyle="regular"
                  fontSize="10px"
                  fontColor="#2ABB7F"
                />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {renderErrorIcon()}
                {item?.stats?.[i] && (
                  <TexWithTruncate
                    title={Object.keys(item?.stats?.[i])
                      ?.map((key) => normalizeString(key ?? ''))
                      ?.join(',')}
                    truncateValue={36}
                    color="#DD360C"
                    fontSize={10}
                  />
                )}
              </div>
            ),
          impressions: item?.stats?.[i]?.MESSAGE_SEEN ? renderTickIcon() : '-',
          engaged: item?.stats?.[i]?.engaged ? renderTickIcon() : '-',
          ordered: item?.stats?.[i]?.ordered ? renderTickIcon() : '-',
          style: {
            ...(item?.isFooter
              ? {
                  backgroundColor: '#fff',
                  boxShadow: 'rgba(0, 0, 0, 0.16) 0px 0px 3px 0.5px',
                  zIndex: 9999999999999999999,
                }
              : {}),
          },
        });
        rowToColIndexToRender.set(columnData.length - 1, [3, 4, 5, 6, 7]);
      }
    });
    return { columnData, rowIndexToRowSpanCount, rowToColIndexToRender };
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const renderDownlodAction = () => {
    return (
      <CustomSvg
        svg={SHARED_SVGS.DownloadComponent}
        height={20}
        width={20}
        colors={{
          fill: '#000',
        }}
        style={{
          ...globalStyles.m12,
          cursor: 'pointer',
        }}
        onClick={() => {}}
      />
    );
  };

  const renderDatesDropDown = () => (
    <div
      style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
    >
      <GetString text="Published Date" fontSize="14px" />
      <div style={{ width: 225, ...globalStyles.mL12 }}>
        <ZoSelect
          title=""
          value={
            dates?.find((x) => x?.attemptDate === attemptId)?.attemptDate ?? ''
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
          customInputStyle={{
            height: '36px',
            borderRadius: '4px',
            fontSize: '12px',
            paddingRight: '0px',
            border: '0.5px solid #D9D9D9',
            //@ts-ignore
            //@ts-ignore
            // '& .MuiOutlinedInput-input': {
            //   border: '1px solid #D9D9D9',
            //   // border: '',
            // },
          }}
          required={false}
        />
      </div>
    </div>
  );

  const { columnData, rowIndexToRowSpanCount, rowToColIndexToRender } =
    getTableData(customers || []);

  return (
    <div className="customer-products-list">
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR16 }}>
        <CustomHeader
          left={['other']}
          right={[
            'search',
            'filter',
            //@ts-ignore
            'action',
            //@ts-ignore
            'break',
            //@ts-ignore
            'pagination',
          ]}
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
            stringInputItemOptions: [],
            listInputItemOptions: [],
          }}
          iconSize={25}
          extraJSXElements={isCTWAEnabled ? [] : [renderDatesDropDown()]}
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

      {!openCampaignDrawer && <AppliedSmartFilterView />}
      {isLoading ? (
        <div style={{ width: '100%', display: 'flex' }}>
          <TableSkeleton columnCount={7} />
        </div>
      ) : customerIds?.length === 0 || isError ? (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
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
        <div style={{ overflow: 'scroll' }}>
          <AllInclusiveTable
            columns={columns}
            data={columnData}
            overrideCellWidth={true}
            columnIndicesAllowedToBeSpanned={[0, 1, 2, 8]}
            rowIndexToRowSpanCount={rowIndexToRowSpanCount}
            rowToColIndexToRender={rowToColIndexToRender}
            cellStyles={{
              verticalAlign: 'top',
              paddingTop: '12px',
              borderBottom: '1px solid #F0F0F0',
              backgroundColor: '#FCFCFC',
            }}
            isLastColumnFixed={true}
            tableContainerStyles={{ overflow: 'inherit' }}
            wrapperClassName={'fixLastRow tour-campaign-customer-list'}
          />
        </div>
      )}
    </div>
  );
};

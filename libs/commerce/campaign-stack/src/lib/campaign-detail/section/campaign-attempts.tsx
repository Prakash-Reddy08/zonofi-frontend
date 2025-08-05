import {
  AppliedSmartFilterView,
  CustomHeader,
  CustomerKebabMenu,
} from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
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
import {
  CampaignAttemptCustomer,
  MetricData,
  CampaignDetails,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
interface ModifiedCustomers extends Omit<CampaignAttemptCustomer, 'stats'> {
  stats: MetricData[];
}
import { useAttempts } from '../hooks/useAttempts';
import _ from 'lodash';
import zIndex from '@mui/material/styles/zIndex';

interface CampaignAttemptsProps {
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
  campaginDetails?: CampaignDetails;
  openCampaignDrawer?: boolean;
  onAddCustomers: () => void;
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
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  customerIds: string[];
  removeCustomer: (customerIds: string[]) => void;
  isSuccess: boolean;
  segmentType: boolean;
  setSegmentType: React.Dispatch<React.SetStateAction<boolean>>;
  activeItem: {
    id: string;
  }[];
  downloadCampaignCustomer: () => void;
  isDownloadLoading: boolean;
  getChannelDetailsByCustomer: (
    customerId: string,
    channelType: string
  ) => void;
  optionsAction: {
    text: string;
    icon: string;
    onClick: (item: any) => void;
  }[];
  onSelectPage: (pageSize: number) => void;
}

export const CampaignAttempts: React.FC<CampaignAttemptsProps> = ({
  setWarningModal,
  campaginDetails,
  openCampaignDrawer,
  onAddCustomers,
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
  selectedIds,
  setSelectedIds,
  customerIds,
  downloadCampaignCustomer,
  isDownloadLoading,
  getChannelDetailsByCustomer,
  optionsAction,
  onSelectPage,
  customers,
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
          : {
              title: (index + (startRecord || 1))?.toString(),
              image: (
                <div
                  onClick={() => {
                    if (selectedIds?.includes(item?.id)) {
                      setSelectedIds(
                        selectedIds?.filter((x) => x !== item?.id)
                      );
                    } else {
                      setSelectedIds([...selectedIds, item?.id]);
                    }
                  }}
                  style={{
                    paddingRight: 20,
                    paddingLeft: 5,
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={
                      selectedIds?.includes(item?.id)
                        ? SHARED_SVGS.CheckBoxBlueSVG
                        : SHARED_SVGS.CheckBoxDefault
                    }
                    style={{
                      height: 15,
                      width: 15,
                    }}
                    alt=""
                  />
                </div>
              ),
              isHyperLink: false,
              navigate: () => {},
              textOverflowLimit: 20,
              containerStyle: { marginVertical: 12 },
            },
        customerCode: item?.customerCode ?? '-',
        customerName: item?.customerName
          ? item?.customerName
          : {
              companyName: item?.firmName ?? '-',
              name: `${item?.firstName ?? '-'} • ${item?.phoneNumber ?? '-'}`,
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
        actions: item?.ordered ? (
          <div />
        ) : (
          <div>
            <CustomerKebabMenu options={optionsAction} CamId="" item={item} />
          </div>
        ),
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
          customerName: item?.customerName ? item?.customerName : null,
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
          actions: null,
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
      <button
        className="download-button"
        onClick={() => {
          downloadCampaignCustomer();
        }}
        style={{
          ...globalStyles.mR10,
          ...globalStyles.mL2,
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.DownloadComponent}
          height={16}
          width={16}
          colors={{
            fill: '#fff',
          }}
        />
        <GetString
          text={isDownloadLoading ? 'Please Wait...' : 'Download'}
          fontStyle={'semibold'}
          fontColor={'#FFFFFF'}
          fontSize="14px"
        />
      </button>
    );
  };

  const { columnData, rowIndexToRowSpanCount, rowToColIndexToRender } =
    getTableData(customers || []);

  return (
    <div className="customer-products-list">
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR16 }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'filter',
            //@ts-ignore
            ...(isUserPermittedToEditCampaign ? ['add'] : []),
            //@ts-ignore
            'action',
            //@ts-ignore
            'break',
            //@ts-ignore
            'pagination',
          ]}
          customHeight={60}
          heading={{ text: 'Published Date', fontSize: 16 }}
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
          onAddAction={onAddCustomers}
          iconSize={25}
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
        <div>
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

import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import '../../campaign-detail/campaign-detail.scss';
import { customersList } from '../configs/customers';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
  CampaignCustomer,
  useRemoveCustomerFromCampaignMutation,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  CampaignMessageStatus,
  ListInputItemOptions,
  StringInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  CampaignMessageEnum,
  MultiToastType,
  updateActionToastData,
  actionToastContent,
  ColumnKey,
  ColumnConfig,
  useCampaignCustomerReportDownloadMutation,
  CampaignDetails,
  MetricData,
  updateListInputItem,
  updateAppliedFilters,
  getCustomerThreads,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { debounce, isError } from 'lodash';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ALL_ROUTES,
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  TexWithTruncate,
} from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import React from 'react';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import { on } from 'events';
import { CustomerKebabMenu } from '@zonofi/seller-components';
import moment from 'moment';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { CustomListInputItems } from '@zonofi/seller-design-system';

interface CustomersListProps {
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
  selectedStatusFilter?: string;
  setSelectedStatusFilter: React.Dispatch<React.SetStateAction<string>>
}

interface ModifiedCustomers extends Omit<CampaignCustomer, 'metric'> {
  metrics: MetricData[];
}
export const useCustomersList = (props: CustomersListProps) => {
  const {
    setWarningModal,
    campaginDetails,
    openCampaignDrawer,
    selectedStatusFilter,
    setSelectedStatusFilter
  } = props;
  const navigate = useNavigate();
  const [currentChannel, setCurrentChannel] = useState<string>('');
  const customerThreads = useAppSelector(getCustomerThreads);
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => {
      // console.log('data channel details are fetched 1', data);
      // if(customerThreads?.find(x => x?.id === currentChannel)?.customerInfo) {
      //   navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      // }
    },
  });

  React.useEffect(() => {
    if(customerThreads?.find(x => x?.id === currentChannel)?.customerInfo) {
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    }
  }, [customerThreads, currentChannel]);
  const { getChannelDetailsByCustomer } = useGetChannelDetails({
    onSuccess: (data) => {
      console.log('data channel details are fetched 2', data);
      data?.id && setCurrentChannel(data?.id);
      data?.id && getChannelDetails(data?.id);
    },
  });

  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();
  const [removeCustomerFromCampaign, removeCustomerFromCampaignResponse] =
    useRemoveCustomerFromCampaignMutation();
  const [downloadCampaignCustomerApi, downloadCampaignCustomeResponse] =
    useCampaignCustomerReportDownloadMutation();
  const [params] = useSearchParams();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const campaignId = params?.get('id') || '';
  const [filterTab, setFilterTab] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [segmentType, setSegmentType] = useState(false);
  const [activeItem, setActiveItem] = useState([{ id: '' }]);
  const [apiCalled, setApiCalled] = useState(false);

  const optionsAction = [
    // {
    //   text: 'Regularize Customer',
    //   icon: SHARED_SVGS?.ShareIcon,
    //   onClick: () => {},
    // },
    // {
    //   text: 'Resend Campaign',
    //   icon: SHARED_SVGS?.ResendIcon,
    //   onClick: () => {},
    // },
    {
      text: 'Assign Segment/Routes',
      icon: SHARED_SVGS?.PlusIconBlack,
      onClick: (item) => {
        setSegmentType(true);
        setActiveItem([{ id: item?.inviteId }]);
      },
    },
    {
      text: 'Remove Customer',
      icon: SHARED_SVGS?.Minus,
      onClick: (item) => {
        setWarningModal({
          open: true,
          heading: `Delete Customer`,
          description: `${item?.firmName} will be removed from the campaign`,
          onClick: () => {
            removeCustomer([item?.inviteId]);
          },
        });
      },
    },
  ];
  const getCustomerList = (searchKey?: string) => {
    const stats = getSelectedIds(ListInputItemOptions.messageStatus)?.join(',');
    const channelId =
      getSelectedIds(ListInputItemOptions.customerSegments)?.[0] ?? '';
    fetchCampaignCustomer({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspace.id,
      isActive: 1,
      pageNo: pageNo,
      pageSize,
      ...(stats ? { stats } : {}),
      ...(!_.isEmpty(channelId) ? { 'channelIds[]': channelId } : {}),
      sellerWorkspaceId: workspace.id,
    });
  };

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const normalizeString = (str: string) => {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const listInputItems: CustomListInputItems[] = useMemo(() => {
    const statusArray = campaignCustomersResponse?.data?.data?.filter?.find(
      (x) => x?.type === 'status'
    );
    const customerSegmentArray =
      campaignCustomersResponse?.data?.data?.filter?.find(
        (x) => x?.type === 'segments'
      );

    // Define the desired order of status options
    const statusOrder = [
      CampaignMessageEnum.SENT,
      CampaignMessageEnum.IMPRESSIONS,
      CampaignMessageEnum.ENGAGED,
      CampaignMessageEnum.ORDERED,
      CampaignMessageEnum.ERROR,
    ];

    // Define status display text and icons
    const statusConfig = {
      [CampaignMessageEnum.SENT]: {
        text: 'Sent',
        imgUrl: SHARED_SVGS.RightBlue,
      },
      [CampaignMessageEnum.IMPRESSIONS]: {
        text: 'Impressions',
        imgUrl: SHARED_SVGS.ViewIcon,
      },
      [CampaignMessageEnum.ENGAGED]: {
        text: 'Engaged',
        imgUrl: SHARED_SVGS.Click,
      },
      [CampaignMessageEnum.ORDERED]: {
        text: 'Ordered',
        imgUrl: SHARED_SVGS.OrderIcon_,
      },
      [CampaignMessageEnum.ERROR]: {
        text: 'Error',
        imgUrl: SHARED_SVGS.ErrorIcon,
      },
    };

    // Get available statuses from API response
    const availableStatuses = new Set(
      statusArray?.options?.map((x) => x?.name) ?? []
    );

    // Create ordered status options array
    const orderedStatusOptions = statusOrder
      .filter((status) => availableStatuses.has(status))
      .map((status) => ({
        id:
          status === 'SENT'
            ? CampaignMessageEnum.MESSAGE_SENT
            : status === 'IMPRESSIONS'
            ? CampaignMessageEnum.MESSAGE_SEEN
            : status,
        text: statusConfig[status].text,
        imgUrl: statusConfig[status].imgUrl,
      }));

    const customerSegments =
      customerSegmentArray?.options?.map((x) => ({
        id: x?.channelId ?? '',
        text: x?.channelName ?? '',
      })) ?? [];
    const uniquecustomerSegments = Array.from(
      new Map(customerSegments.map((obj) => [obj.id, obj])).values()
    );

    return [
      {
        key: ListInputItemOptions.messageStatus,
        showDropdown: false,
        expanded: true,
        multiSelection: true,
        textWithImage: true,
        options: orderedStatusOptions,
      },
      ...(!_.isEmpty(customerSegments)
        ? [
            {
              key: ListInputItemOptions.customerSegments,
              showDropdown: false,
              expanded: true,
              multiSelection: false,
              textWithImage: false,
              options: uniquecustomerSegments,
            },
          ]
        : []),
    ];
  }, [campaignCustomersResponse]);

  const textInputsItems = [
    {
      key: StringInputItemOptions.customerCode,
      label: 'Customer Code',
      placeholderText: 'Enter series',
    },
    // {
    //   key: StringInputItemOptions.sellerName,
    //   label: 'Customer Name',
    //   placeholderText: 'Enter Firm',
    // },
  ];

  const downloadXLSX = (data: any, name: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${name}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    getCustomerList();
  }, [pageNo, pageSize, !openCampaignDrawer ? appliedFilters : null]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  useEffect(() => {
    if (customerCode && customerCode?.length > 1) {
      getCustomerList(customerCode);
    }
  }, [customerCode]);

  useEffect(() => {
    if (
      downloadCampaignCustomeResponse?.isSuccess &&
      downloadCampaignCustomeResponse?.data
    ) {
      downloadXLSX(
        downloadCampaignCustomeResponse?.data,
        `${campaginDetails?.campaignName ?? ''}`
      );
    }
  }, [downloadCampaignCustomeResponse]);

  useEffect(() => {
    if (activeSearchScreen === 'campaignCustomers') {
      getCustomerList(searchKey);
    } else if (
      activeSearchScreen === 'campaignCustomers' ||
      searchKey?.length === 0
    ) {
      getCustomerList();
    }
  }, [searchKey]);

  useEffect(() => {
    if (removeCustomerFromCampaignResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'customers',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      getCustomerList();
    }
  }, [removeCustomerFromCampaignResponse]);

  const removeCustomer = (customerIds: string[]) => {
    removeCustomerFromCampaign({
      campaignId,
      sellerWorkspaceId: workspace.id,
      customerIds,
    });
  };

  const downloadCampaignCustomer = () => {
    const channelId =
      getSelectedIds(ListInputItemOptions.customerSegments)?.[0] ?? '';
    const stats = getSelectedIds(ListInputItemOptions.messageStatus);
    downloadCampaignCustomerApi({
      sellerWorkspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      campaignId,
      ...(searchKey ? { searchKey } : {}),
      filters: {
        ...(stats && !_.isEmpty(stats) ? { campaignStatus: stats } : {}),
        ...(channelId && !_.isEmpty(channelId)
          ? { segments: [channelId] }
          : {}),
      },
    });
  };

  const renderTickIcon = () => (
    <img src={SHARED_SVGS?.RightBlack} style={{ height: 20, width: 20 }} />
  );

  const renderErrorIcon = () => (
    <img src={SHARED_SVGS?.ErrorIcon} style={{ height: 20, width: 20 }} />
  );

  const selectedData =
    campaignCustomersResponse?.data?.data?.customers?.map((x) => x?.inviteId) ??
    [];

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedData?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedData?.every((x) => selectedIds?.includes(x))) {
        setSelectedIds(selectedIds?.filter((x) => !selectedData?.includes(x)));
      } else {
        selectedData && setSelectedIds([...selectedIds, ...selectedData]);
      }
    },
  };
  const mergeMetricsByInviteId = (data: any[]) => {
    const result: Record<string, ModifiedCustomers> = {};

    data.forEach((item) => {
      const { inviteId, metric, ...rest } = item;

      if (!result[inviteId]) {
        result[inviteId] = { ...rest, inviteId, metrics: [metric] };
      } else {
        result[inviteId].metrics.push(metric);
      }
    });

    return Object.values(result);
  };

  useEffect(() => {
      if (!_.isEmpty(selectedStatusFilter) && apiCalled) {
        setTimeout(() => {
          const values = {
            Sent: CampaignMessageEnum.MESSAGE_SENT,
            Impressions: CampaignMessageEnum.MESSAGE_SEEN,
            Engaged: CampaignMessageEnum.ENGAGED,
            Ordered: CampaignMessageEnum.ORDERED,
            Error: CampaignMessageEnum.ERROR,
          };
          let listInputItemsData = listInputItems
            ?.map((x) => ({
              key: x?.key,
              value: x?.secondaryOptions
                ? [...x?.options, ...x?.secondaryOptions]?.map((y) => ({
                    id: y?.id,
                    value: y?.text,
                    selected: false,
                  }))
                : x?.options?.map((z) => ({
                    id: z?.id,
                    value: z?.text,
                    selected: false,
                  })),
            }))
            ?.find((x) => x?.key === ListInputItemOptions.messageStatus);
    
          const appliedData = listInputItemsData?.value?.map((x) => {
            //@ts-ignore
            if (x?.id === values[selectedStatusFilter]) {
              return {
                ...x,
                selected: true,
              };
            } else {
              return x;
            }
          });
          appliedData &&
            dispatch(
              updateListInputItem({
                value: appliedData,
                key: ListInputItemOptions.messageStatus,
              })
            );
          dispatch(updateAppliedFilters());
          setApiCalled(false)
          setSelectedStatusFilter('')
        }, 300);
      }

  }, [selectedStatusFilter, apiCalled]);


  useEffect(() => {
      if(campaignCustomersResponse?.isSuccess) {
        setApiCalled(true)
      }
  },[campaignCustomersResponse])

  const getTableData = (data: CampaignCustomer[]) => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData: any = [];
    let newIndex = 0;
    mergeMetricsByInviteId(data)?.forEach((item, index) => {
      rowIndexToRowSpanCount.set(newIndex, item?.metrics?.length || 1);
      ++newIndex;
      columnData.push({
        sNo: {
          title: (
            index + (campaignCustomersResponse?.data?.data?.startRecord || 1)
          )?.toString(),
          image: (
            <div
              onClick={() => {
                if (selectedIds?.includes(item?.inviteId)) {
                  setSelectedIds(
                    selectedIds?.filter((x) => x !== item?.inviteId)
                  );
                } else {
                  setSelectedIds([...selectedIds, item?.inviteId]);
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
                  selectedIds?.includes(item?.inviteId)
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
        customerName: {
          companyName: item?.firmName ?? '-',
          name: `${item?.firstName ?? '-'} • ${item?.phoneNumber ?? '-'}`,
          profilePic: '',
          status: '',
          isHyperLinkWithNoUnderline: false,

          onClick: () => {
            // navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path)
            getChannelDetailsByCustomer(item?.inviteId, 'C');
          },
          textStyle: { color: '#32A7E8' },
          textOverflowLimit: 25,
        },
        sentDate: item?.metrics?.[0]?.MESSAGE_SENT?.dateTime
          ? moment(item?.metrics?.[0]?.MESSAGE_SENT?.dateTime).format(
              'DD/MM/YYYY'
            )
          : item?.metrics?.[0]?.ERROR?.dateTime
          ? moment(item?.metrics?.[0]?.ERROR?.dateTime).format('DD/MM/YYYY')
          : item?.metrics?.[0]?.error?.dateTime
          ? moment(item?.metrics?.[0]?.error?.dateTime).format('DD/MM/YYYY')
          : '-',
        sent:
          item?.metrics?.[0]?.MESSAGE_SENT ||
          item?.metrics?.[0]?.MESSAGE_DELIVERED ? (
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
                  item?.metrics?.[0]?.MESSAGE_SENT?.description ||
                  item?.metrics?.[0]?.MESSAGE_DELIVERED?.description
                }
                fontStyle="regular"
                fontSize="10px"
                fontColor="#2ABB7F"
              />
            </div>
          ) : item?.metrics?.[0]?.error ? (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {renderErrorIcon()}
              <TexWithTruncate
                title={item?.metrics?.[0]?.error?.type ?? ''}
                truncateValue={36}
                color="#DD360C"
                fontSize={10}
              />
            </div>
          ) : '-',
        impressions: item?.metrics?.[0]?.MESSAGE_SEEN ? renderTickIcon() : '-',
        engaged: item?.metrics?.[0]?.engaged ? renderTickIcon() : '-',
        ordered: item?.metrics?.[0]?.ordered ? renderTickIcon() : '-',
        actions: (
          <div>
            <CustomerKebabMenu options={optionsAction} CamId="" item={item} />
          </div>
        ),
      });
      for (let i = 1; i < item?.metrics?.length; i++) {
        newIndex++;
        columnData.push({
          sNo: null,
          customerCode: null,
          customerName: null,
          sentDate: item?.metrics?.[i]?.MESSAGE_SENT?.dateTime
            ? moment(item?.metrics?.[i]?.MESSAGE_SENT?.dateTime).format(
                'DD/MM/YYYY'
              )
            : item?.metrics?.[i]?.ERROR?.dateTime
            ? moment(item?.metrics?.[i]?.ERROR?.dateTime).format('DD/MM/YYYY')
            : item?.metrics?.[i]?.error?.dateTime
            ? moment(item?.metrics?.[i]?.error?.dateTime).format('DD/MM/YYYY')
            : '-',
          sent:
            item?.metrics?.[i]?.MESSAGE_SENT ||
            item?.metrics?.[i]?.MESSAGE_DELIVERED ? (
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
                    item?.metrics?.[i]?.MESSAGE_SENT?.description ||
                    item?.metrics?.[i]?.MESSAGE_DELIVERED?.description
                  }
                  fontStyle="regular"
                  fontSize="10px"
                  fontColor="#2ABB7F"
                />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {renderErrorIcon()}
                {item?.metrics?.[i] && (
                  <TexWithTruncate
                    title={Object.keys(item?.metrics?.[i])
                      ?.map((key) => normalizeString(key ?? ''))
                      ?.join(',')}
                    truncateValue={36}
                    color="#DD360C"
                    fontSize={10}
                  />
                )}
              </div>
            ),
          impressions: item?.metrics?.[i]?.MESSAGE_SEEN
            ? renderTickIcon()
            : '-',
          engaged: item?.metrics?.[i]?.engaged ? renderTickIcon() : '-',
          ordered: item?.metrics?.[i]?.ordered ? renderTickIcon() : '-',
          actions: null,
        });
        rowToColIndexToRender.set(columnData.length - 1, [3, 4, 5, 6, 7]);
      }
    });
    return { columnData, rowIndexToRowSpanCount, rowToColIndexToRender };
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const getFilteredCustomersList = () => {
    const filteredList = { ...customersList };
    if (!isUserPermittedToEditCampaign) {
      delete filteredList.actions;
    }
    return filteredList;
  };

  const columns = useReactTableCell(
    getFilteredCustomersList() as Record<ColumnKey, ColumnConfig>,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const handleKeyEnter = () => {};
  const { columnData, rowIndexToRowSpanCount, rowToColIndexToRender } =
    getTableData(campaignCustomersResponse?.data?.data?.customers ?? []);
  const customersData = {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    startRecord: campaignCustomersResponse?.data?.data?.startRecord ?? 1,
    endRecord: campaignCustomersResponse?.data?.data?.endRecord ?? 20,
    totalRecords: campaignCustomersResponse?.data?.data?.totalItems ?? 0,
    isLoading: campaignCustomersResponse?.isLoading,
    isError: campaignCustomersResponse?.isError,
    onCancelSearch: () => dispatch(updateSearchKey('')),
    handleKeyEnter,
    columnData,
    rowIndexToRowSpanCount,
    rowToColIndexToRender,
    getCustomerList,
    selectedIds,
    setSelectedIds,
    customerIds:
      campaignCustomersResponse?.data?.data?.customers?.map(
        (x) => x?.inviteId
      ) ?? [],
    removeCustomer,
    listInputItems,
    textInputsItems,
    filterTab,
    setFilterTab,
    isSuccess: removeCustomerFromCampaignResponse?.isSuccess,
    segmentType,
    setSegmentType,
    activeItem,
    downloadCampaignCustomer,
    isDownloadLoading: downloadCampaignCustomeResponse?.isLoading,
  };

  return {
    customersData,
  };
};

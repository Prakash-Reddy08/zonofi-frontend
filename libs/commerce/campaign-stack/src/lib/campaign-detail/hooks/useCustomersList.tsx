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
}

interface SuccessMessage {
  id: CampaignMessageEnum;
  text: string;
  imgUrl: string;
}

export const useCustomersList = (props: CustomersListProps) => {
  const { setWarningModal, campaginDetails, openCampaignDrawer } = props;
  const navigate = useNavigate();
  const {getChannelDetailsByCustomer} = useGetChannelDetails({ onSuccess: (data) => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path)
  }})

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

  const listInputItems = useMemo(() => {
    const statusArray = campaignCustomersResponse?.data?.data?.filter?.find(
      (x) => x?.type === 'status'
    );
    const customerSegmentArray =
      campaignCustomersResponse?.data?.data?.filter?.find(
        (x) => x?.type === 'segments'
      );
    let successMessages: SuccessMessage[] = [];
    const messages =
      statusArray?.options
        ?.map((x) => {
          return {
            id: x?.name,
            text: normalizeString(x?.name ?? ''),
            imgUrl: SHARED_SVGS.ErrorIcon,
          };
        })
        ?.filter(
          (x) =>
            !(x?.id === CampaignMessageEnum.MESSAGE_SEEN) &&
            !(x?.id === CampaignMessageEnum.MESSAGE_DELIVERED) &&
            !(x?.id === CampaignMessageEnum.MESSAGE_SENT)
        ) ?? [];
    if (
      statusArray?.options?.some(
        (x) =>
          x?.name === CampaignMessageEnum.MESSAGE_SEEN ||
          x?.name === CampaignMessageEnum.MESSAGE_DELIVERED ||
          x?.name === CampaignMessageEnum.MESSAGE_SENT
      )
    ) {
      successMessages = [{
        id: CampaignMessageEnum.MESSAGE_SENT,
        text: 'Sent',
        imgUrl: SHARED_SVGS.RightBlue,
      }]
     
    }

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
        options: [
          ...successMessages,
          {
            id: CampaignMessageEnum.MESSAGE_SEEN,
            text: 'Impressions',
            imgUrl: SHARED_SVGS.ViewIcon,
          },
          {
            id: CampaignMessageEnum.ENGAGED,
            text: 'Engaged',
            imgUrl: SHARED_SVGS.Click,
          },
          {
            id: CampaignMessageEnum.ORDERED,
            text: 'Ordered',
            imgUrl: SHARED_SVGS.OrderIcon_,
          },
          ...messages.map(item => ({
            id: item?.text === 'Other' ? 'ERROR' : item?.id,
            text: item?.text === 'Other' ? 'Error' : item?.text,
            imgUrl: item?.imgUrl,
          })),
        ],
        // secondaryOptionsHeader: Ot'SENT',
        // secondaryOptions: messages,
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
  const getTableData = (data: CampaignCustomer[]) => {
    return data?.map((item, index) => ({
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
      sent:
        item?.metric?.MESSAGE_SENT || item?.metric?.MESSAGE_DELIVERED ? (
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
                item?.metric?.MESSAGE_SENT?.description ||
                item?.metric?.MESSAGE_DELIVERED?.description
              }
              fontStyle="regular"
              fontSize="10px"
              fontColor="#2ABB7F"
            />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderErrorIcon()}
            {item?.metric && (
              <TexWithTruncate
                title={Object.keys(item?.metric)
                  ?.map((key) => normalizeString(key ?? ''))
                  ?.join(',')}
                truncateValue={36}
                color="#DD360C"
                fontSize={10}
              />
            )}
          </div>
        ),
      impressions: item?.metric?.MESSAGE_SEEN ? renderTickIcon() : '-',
      engaged: item?.metric?.engaged ? renderTickIcon() : '-',
      ordered: item?.metric?.ordered ? renderTickIcon() : '-',
      roi: '-',
      actions: (
        <div>
          <CustomerKebabMenu options={optionsAction} CamId="" item={item} />
        </div>

        // <div
        //   style={{ cursor: 'pointer' }}
        //   onClick={() => {
        //     setWarningModal({
        //       open: true,
        //       heading: `Delete Customer`,
        //       description: `${item?.firmName} will be removed from the campaign`,
        //       onClick: () => {
        //         removeCustomer([item?.inviteId]);
        //       },
        //     });
        //   }}
        // >
        //   <CustomSvg
        //     svg={SHARED_SVGS?.DeleteIconComponent}
        //     colors={{
        //       fill: '#DD360C',
        //     }}
        //     height={20}
        //     width={20}
        //   />
        // </div>
      ),
    }));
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
    columnData: getTableData(
      campaignCustomersResponse?.data?.data?.customers ?? []
    ),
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

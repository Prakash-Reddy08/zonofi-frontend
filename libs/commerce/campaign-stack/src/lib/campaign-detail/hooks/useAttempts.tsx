import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import '../../campaign-detail/campaign-detail.scss';
import { attemptsList } from '../configs/attempts';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCampaignAttemptsQuery,
  useRemoveCustomerFromCampaignMutation,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  MultiToastType,
  updateActionToastData,
  actionToastContent,
  ColumnKey,
  ColumnConfig,
  useCampaignCustomerReportDownloadMutation,
  CampaignDetails,
  CampaignAttemptCustomer,
  getCustomerThreads,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ALL_ROUTES,
  SHARED_SVGS,
  globalStyles,
  renderFooterContentItem,
} from '@zonofi/shared';
import React from 'react';
import _ from 'lodash';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';

interface AttemptsProps {
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
  campaginDetails?: CampaignDetails;
}

export const useAttempts = (props: AttemptsProps) => {
  const { setWarningModal, campaginDetails } = props;
  const navigate = useNavigate();
  const [currentChannel, setCurrentChannel] = useState<string>('');
  const customerThreads = useAppSelector(getCustomerThreads);
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => {},
  });

  React.useEffect(() => {
    if (customerThreads?.find((x) => x?.id === currentChannel)?.customerInfo) {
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
  const [fetchCampaignAttempt, campaignAttemptResponse] =
    useLazyGetCampaignAttemptsQuery();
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
  const getAttemptsList = (attemptId?: string, searchKey?: string) => {
    fetchCampaignAttempt({
      campaignId: campaignId,
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      ...(attemptId ? { attemptId } : {}),
    });
  };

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
    getAttemptsList();
  }, [
    pageNo,
    pageSize,
    !_.isUndefined(appliedFilters) ? appliedFilters : null,
  ]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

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

  // useEffect(() => {
  //   if (activeSearchScreen === 'campaignCustomers') {
  //     getAttemptsList(searchKey);
  //   } else if (
  //     activeSearchScreen === 'campaignCustomers' ||
  //     searchKey?.length === 0
  //   ) {
  //     getAttemptsList();
  //   }
  // }, [searchKey]);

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
      getAttemptsList();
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

  const selectedData =
    campaignAttemptResponse?.data?.data?.attempts?.customers?.map(
      (x) => x?.id
    ) ?? [];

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

  useEffect(() => {
    if (campaignAttemptResponse?.isSuccess) {
      setApiCalled(true);
    }
  }, [campaignAttemptResponse]);

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const getFilteredCustomersList = () => {
    const filteredList = { ...attemptsList };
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

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const footerData: CampaignAttemptCustomer = {
    isFooter: true,
    sNo: '',
    customerCode: '',
    firstName: '',
    customerName: renderFooterContentItem(
      {
        title: 'Total Count',
        value: campaignAttemptResponse?.data?.data?.attempts?.totalPages,
      },
      '',
      true,
      -60,
      true
    ),
    sent: renderFooterContentItem(
      {
        title: 'Total Sent',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Sent']}/${campaignAttemptResponse?.data?.data?.attempts?.totalPages}`,
      },
      '',
      true,
      -60,
      true
    ),
    impressions: renderFooterContentItem(
      {
        title: 'Total Impressions',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Impressions']}/${campaignAttemptResponse?.data?.data?.attempts?.totalPages}`,
      },
      '',
      true,
      -60,
      true
    ),
    engaged: renderFooterContentItem(
      {
        title: 'Total Engaged',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Engaged']}/${campaignAttemptResponse?.data?.data?.attempts?.totalPages}`,
      },
      '',
      true,
      -60,
      true
    ),
    ordered: renderFooterContentItem(
      {
        title: 'Total Ordered',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Ordered']}/${campaignAttemptResponse?.data?.data?.attempts?.totalPages}`,
      },
      '',
      true,
      -60,
      true
    ),
  };

  const customers =
    campaignAttemptResponse?.data?.data?.attempts?.customers &&
    !_.isEmpty(campaignAttemptResponse?.data?.data?.attempts?.customers)
      ? [
          ...(campaignAttemptResponse?.data?.data?.attempts?.customers || []),
          footerData,
        ]
      : [];

  const data_ = {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    startRecord:
      campaignAttemptResponse?.data?.data?.attempts?.startRecord ?? 1,
    endRecord: campaignAttemptResponse?.data?.data?.attempts?.endRecord ?? 20,
    totalRecords:
      campaignAttemptResponse?.data?.data?.attempts?.totalPages ?? 0,
    isLoading: campaignAttemptResponse?.isLoading,
    isError: campaignAttemptResponse?.isError,
    customers,
    onCancelSearch: () => {
      dispatch(updateSearchKey(''));
    },
    handleKeyEnter,
    getAttemptsList,
    selectedIds,
    setSelectedIds,
    customerIds: customers?.map((x) => x?.id) ?? [],
    removeCustomer,
    isSuccess: removeCustomerFromCampaignResponse?.isSuccess,
    segmentType,
    setSegmentType,
    activeItem,
    downloadCampaignCustomer,
    isDownloadLoading: downloadCampaignCustomeResponse?.isLoading,
    getChannelDetailsByCustomer,
    optionsAction,
    onSelectPage,
  };

  return {
    customersData: data_,
  };
};

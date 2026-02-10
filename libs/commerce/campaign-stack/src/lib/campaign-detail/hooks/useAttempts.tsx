import { useReactTableCell } from '@zonofi/seller-utilities';
import '../../campaign-detail/campaign-detail.scss';
import { attemptsList } from '../configs/attempts';
import { attemptsCustomerLevelList } from '../configs/attempts-customer-level';
import {
  useGetIsUserPermitted,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCampaignAttemptsQuery,
  useRemoveCustomerFromCampaignMutation,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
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
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  updateAppliedFiltersByScreen,
  updateIndividualSiftByKeyAndScreen,
  InputItem,
  clearAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ALL_ROUTES,
  renderFooterContentItem,
  SHARED_SVGS,
} from '@zonofi/shared';
import React from 'react';
import _ from 'lodash';
import { useGetChannelDetails } from '@zonofi/chats-common';
import moment from 'moment';

interface AttemptsProps {
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
  selectedStatusFilter: string;
  campaginDetails?: CampaignDetails;
}

export const useAttempts = (props: AttemptsProps) => {
  const { setWarningModal, campaginDetails, selectedStatusFilter } = props;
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
  const [fetchCampaignAttempt, campaignAttemptResponse] =
    useLazyGetCampaignAttemptsQuery();
  const [removeCustomerFromCampaign, removeCustomerFromCampaignResponse] =
    useRemoveCustomerFromCampaignMutation();
  const [downloadCampaignCustomerApi, downloadCampaignCustomeResponse] =
    useCampaignCustomerReportDownloadMutation();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const location = useLocation();

  const campaignId = location?.pathname?.split('/')?.at(-1) || '';
  const [filterTab, setFilterTab] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [activeItem, setActiveItem] = useState([{ id: '' }]);
  const [attemptId, setAttemptId] = useState('');

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CAMPAIGN_ATTEMPTS)
  );

  const dates = campaignAttemptResponse?.data?.data?.attemptsSummary
    ? campaignAttemptResponse?.data?.data?.attemptsSummary?.map((x) => ({
        id: x?.id,
        attemptDate: moment(x?.attemptDate).isSame(moment(), 'day')
          ? moment(x?.attemptDate).format('[Today] D MMMM h:mm:ss.SSSa')
          : moment(x?.attemptDate).format('D MMMM h:mm:ss.SSSa'),
      }))
    : [];

  const getAttemptsList = (searchKey?: string) => {
    const campaignStatusList = appliedSiftFilters?.campaignStatus ?? [];
    const dynamicSegmentsList = appliedSiftFilters?.dynamicSegments ?? [];
    const routesList = appliedSiftFilters?.routes ?? [];
    const segmentsList = appliedSiftFilters?.segments ?? [];

    fetchCampaignAttempt({
      campaignId: campaignId,
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      pageNo,
      pageSize,
      campaignStatusList,
      dynamicSegmentsList,
      routesList,
      segmentsList,
      ...(attemptId ? { attemptId } : { attemptId: dates[0]?.id }),
    });
  };

  useEffect(() => {
    if (attemptId && !_.isEmpty(attemptId)) {
      const currentPath = location.pathname;
      navigate({
        pathname: currentPath,
        search: location.search,
      });
      dispatch(
        clearAppliedFiltersByScreen({
          screen: SiftScreenEnum.CAMPAIGN_ATTEMPTS,
        })
      );
    }
  }, [attemptId]);

  useEffect(() => {
    if (selectedStatusFilter) {
      const value = selectedStatusFilter?.split(',')?.[0];
      const id = selectedStatusFilter?.split(',')?.[1];
      dispatch(
        updateIndividualSiftByKeyAndScreen({
          value: [{ id, value, selected: true }],
          key: 'campaignStatus',
          screen: SiftScreenEnum.CAMPAIGN_ATTEMPTS,
        })
      );
      dispatch(
        updateAppliedFiltersByScreen({
          screen: SiftScreenEnum.CAMPAIGN_ATTEMPTS,
        })
      );
    }
  }, [selectedStatusFilter]);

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
    attemptId,
    selectedStatusFilter,
    !_.isUndefined(appliedSiftFilters) ? appliedSiftFilters : null,
  ]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedSiftFilters]);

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
    const stats = appliedSiftFilters?.campaignStatus ?? [];
    const dynamicSegmentsList = appliedSiftFilters?.dynamicSegments ?? [];
    const routesList = appliedSiftFilters?.routes ?? [];
    const segmentsList = appliedSiftFilters?.segments ?? [];
    downloadCampaignCustomerApi({
      sellerWorkspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      campaignId,
      ...(stats.includes('ERROR')
        ? { attemptId: attemptId || dates[0]?.id }
        : {}),
      ...(searchKey ? { searchKey } : {}),
      filters: {
        ...(stats && !_.isEmpty(stats) ? { campaignStatus: stats } : {}),
        ...(!_.isEmpty(segmentsList) ? { segments: segmentsList } : {}),
        ...(!_.isEmpty(routesList) ? { routes: routesList } : {}),
        ...(!_.isEmpty(dynamicSegmentsList)
          ? { dynamicSegments: dynamicSegmentsList }
          : {}),
      },
    });
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const getFilteredCustomersList = () => {
    const filteredList: any =
      campaginDetails?.scheduleScope === 'CAMPAIGN'
        ? {
            ...attemptsList,
            ...(!_.isNull(campaginDetails?.botId)
              ? {
                  completed: {
                    name: 'Completed',
                    icon: SHARED_SVGS.RightBlue,
                  },
                }
              : {}),
          }
        : {
            ...attemptsCustomerLevelList,
            ...(!_.isNull(campaginDetails?.botId)
              ? {
                  completed: {
                    name: 'Completed',
                    icon: SHARED_SVGS.RightBlue,
                  },
                }
              : {}),
          };
    if (!_.isNull(campaginDetails?.botId)) {
      delete filteredList?.ordered;
    }
    if (!isUserPermittedToEditCampaign) {
      delete filteredList?.actions;
    }
    if (campaginDetails?.isCTWAEnabled) {
      delete filteredList.customerCode;
    } else {
      delete filteredList.addedDate;
    }
    return filteredList;
  };

  const columns = useReactTableCell(
    getFilteredCustomersList() as Record<ColumnKey, ColumnConfig>,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleKeyEnter = () => {};

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const footerData: CampaignAttemptCustomer = {
    isFooter: true,
    sNo: '',
    id: '',
    customerCode: '',
    firstName: '',
    schedule: '',
    customerName: renderFooterContentItem(
      {
        title: 'Total Count',
        value:
          campaignAttemptResponse?.data?.data?.attempts?.totalItems?.toString(),
        color: '#fff',
      },
      '',
      true,
      0,
      true
    ),
    sent: renderFooterContentItem(
      {
        title: 'Total Sent',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Sent']}/${campaignAttemptResponse?.data?.data?.attempts?.totalItems}`,
        color: '#fff',
      },
      '',
      true,
      0,
      true
    ),
    impressions: renderFooterContentItem(
      {
        title: 'Total Impressions',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Impressions']}/${campaignAttemptResponse?.data?.data?.attempts?.totalItems}`,
        color: '#fff',
      },
      '',
      true,
      0,
      true
    ),
    engaged: renderFooterContentItem(
      {
        title: 'Total Engaged',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Engaged']}/${campaignAttemptResponse?.data?.data?.attempts?.totalItems}`,
        color: '#fff',
      },
      '',
      true,
      0,
      true
    ),
    ordered: renderFooterContentItem(
      {
        title: 'Total Ordered',
        value: `${campaignAttemptResponse?.data?.data?.attempts?.metrics?.['Total Ordered']}/${campaignAttemptResponse?.data?.data?.attempts?.totalItems}`,
        color: '#fff',
      },
      '',
      true,
      0,
      true
    ),
    isCompleted: <div />,
  };

  const customers =
    campaignAttemptResponse?.data?.data?.attempts?.customers &&
    !_.isEmpty(campaignAttemptResponse?.data?.data?.attempts?.customers)
      ? [
          ...(campaignAttemptResponse?.data?.data?.attempts?.customers || []),
          footerData,
        ]
      : [];

  useEffect(() => {
    if (campaignAttemptResponse?.data?.data?.attempts) {
      const attempts = campaignAttemptResponse?.data?.data?.attempts;
      if (attempts?.id) setAttemptId(attempts?.id);
    }
  }, [campaignAttemptResponse?.data?.data?.attempts]);

  // useEffect(() => {
  //    if (dates?.length > 0) {
  //     setAttemptId(dates?.[0]?.id)
  //    }
  // },[campaignAttemptResponse])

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
      campaignAttemptResponse?.data?.data?.attempts?.totalItems ?? 0,
    isLoading: campaignAttemptResponse?.isLoading,
    isError: campaignAttemptResponse?.isError,
    dates: dates,
    customers,
    onCancelSearch: () => {
      dispatch(updateSearchKey(''));
    },
    handleKeyEnter,
    getAttemptsList,
    customerIds: customers?.map((x) => x?.id) ?? [],
    removeCustomer,
    isSuccess: removeCustomerFromCampaignResponse?.isSuccess,
    activeItem,
    downloadCampaignCustomer,
    isDownloadLoading: downloadCampaignCustomeResponse?.isLoading,
    getChannelDetailsByCustomer,
    onSelectPage,
    attemptId,
    setAttemptId,
  };

  return {
    attemptsData: data_,
  };
};

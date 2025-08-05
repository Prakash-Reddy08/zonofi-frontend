import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import '../../campaign-detail/campaign-detail.scss';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCampaignAudienceQuery,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import _ from 'lodash';
import { audienceList } from '../configs/audience';

export const useAudienceList = () => {
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();
  // const [downloadCampaignCustomerApi, downloadCampaignCustomeResponse] =
  //   useCampaignCustomerReportDownloadMutation();
  const [params] = useSearchParams();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const campaignId = params?.get('id') || '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const getAudienceList = (searchKey?: string) => {
    const stats = getSelectedIds(ListInputItemOptions.messageStatus)?.join(',');
    const channelId =
      getSelectedIds(ListInputItemOptions.customerSegments)?.[0] ?? '';
    fetchCampaignAudience({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspace.id,
      ...(searchKey ? { pageNo: 1 } : { pageNo: pageNo }),
      pageSize,
      sellerWorkspaceId: workspace.id,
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
    getAudienceList();
  }, [
    pageNo,
    pageSize,
    !_.isUndefined(appliedFilters) ? appliedFilters : null,
  ]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  // useEffect(() => {
  //   if (
  //     downloadCampaignCustomeResponse?.isSuccess &&
  //     downloadCampaignCustomeResponse?.data
  //   ) {
  //     downloadXLSX(
  //       downloadCampaignCustomeResponse?.data,
  //       `${campaginDetails?.campaignName ?? ''}`
  //     );
  //   }
  // }, [downloadCampaignCustomeResponse]);

  useEffect(() => {
    if (activeSearchScreen === 'campaignCustomers') {
      getAudienceList(searchKey);
    } else if (
      activeSearchScreen === 'campaignCustomers' ||
      searchKey?.length === 0
    ) {
      getAudienceList();
    }
  }, [searchKey]);

  const downloadCampaignAudience = () => {
    const channelId =
      getSelectedIds(ListInputItemOptions.customerSegments)?.[0] ?? '';
    const stats = getSelectedIds(ListInputItemOptions.messageStatus);
    // downloadCampaignCustomerApi({
    //   sellerWorkspaceId: workspace.id,
    //   pageNo: pageNo,
    //   pageSize,
    //   campaignId,
    //   ...(searchKey ? { searchKey } : {}),
    //   filters: {
    //     ...(stats && !_.isEmpty(stats) ? { campaignStatus: stats } : {}),
    //     ...(channelId && !_.isEmpty(channelId)
    //       ? { segments: [channelId] }
    //       : {}),
    //   },
    // });
  };

  const currentPageIds =
    campaignAudienceResponse?.data?.data?.data?.map(
      (item) => item?.dynamicSegmentId
    ) || [];

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? currentPageIds?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (currentPageIds?.every((x) => selectedIds?.includes(x))) {
        setSelectedIds(
          selectedIds?.filter((x) => !currentPageIds?.includes(x))
        );
      } else {
        currentPageIds && setSelectedIds([...selectedIds, ...currentPageIds]);
      }
    },
  };

  const columns = useReactTableCell(
    audienceList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const handleKeyEnter = () => {};

  return {
    columns,
    setPageNo,
    pageNo,
    pageSize,
    setPageSize,
    startRecord: campaignAudienceResponse?.data?.data?.startRecord ?? 1,
    endRecord: campaignAudienceResponse?.data?.data?.endRecord ?? 20,
    totalRecords: campaignAudienceResponse?.data?.data?.total ?? 0,
    isLoading: campaignAudienceResponse?.isLoading,
    isError: campaignAudienceResponse?.isError,
    isEmpty:
      campaignAudienceResponse?.isSuccess &&
      campaignAudienceResponse?.data?.data?.data?.length === 0,
    onCancelSearch: () => {
      dispatch(updateSearchKey(''));
    },
    data: campaignAudienceResponse?.data?.data?.data ?? [],
    handleKeyEnter,
    getAudienceList,
    selectedIds,
    setSelectedIds,
    currentPageIds,
  };
};

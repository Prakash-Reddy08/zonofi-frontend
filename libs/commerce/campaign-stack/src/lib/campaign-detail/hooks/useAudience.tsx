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
  CampaignCustomer,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  CampaignDetails,
  MetricData,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import _, { isEmpty } from 'lodash';
import moment from 'moment';
import { audienceList } from '../configs/audience';
import { CustomerKebabMenu } from '@zonofi/seller-design-system';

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

  const getTableData = (
    data: {
      id: number;
      createdAt: string;
      dynamicSegmentId: string;
      name: string;
    }[]
  ) => {
    return data?.map((item, index) => ({
      sNo: {
        title: (
          index + (campaignAudienceResponse?.data?.data?.startRecord || 1)
        )?.toString(),
        image: (
          <div
            onClick={() => {
              if (selectedIds?.includes(item?.dynamicSegmentId)) {
                setSelectedIds(
                  selectedIds?.filter((x) => x !== item?.dynamicSegmentId)
                );
              } else {
                setSelectedIds([...selectedIds, item?.dynamicSegmentId]);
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
                selectedIds?.includes(item?.dynamicSegmentId)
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
      addedDate: item?.createdAt
        ? moment(item?.createdAt).format('DD/MM/YYYY')
        : '-',
      segmentName: item?.name,
      actions: (
        <div>
          <CustomerKebabMenu options={[]} CamId="" item={item} />
        </div>
      ),
    }));
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const handleKeyEnter = () => {};
  const columnData = getTableData(
    campaignAudienceResponse?.data?.data?.data ?? []
  );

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
    columnData,
    handleKeyEnter,
    getAudienceList,
    selectedIds,
    setSelectedIds,
    currentPageIds,
  };
};

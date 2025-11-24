import { useReactTableCell } from '@zonofi/seller-utilities';
import '../../campaign-detail/campaign-detail.scss';
import {
  useGetIsUserPermitted,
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
  CampaignDetails,
  useCreateCampaignMutation,
  updateActionToastData,
  MultiToastType,
  useDeleteCampaignAudienceMutation,
  DeleteCampaignAudienceRequest,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import _ from 'lodash';
import {
  routeList,
  lifeCyclesList,
  dynamicSegmentsList,
  segmentsList,
  customersList,
} from '../configs';
interface AudienceListProps {
  campaignDetails?: CampaignDetails;
  setOpenAudienceDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}
export const useAudienceList = (props: AudienceListProps) => {
  const { campaignDetails, setOpenAudienceDrawer } = props;
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();
  const [isHovered, setIsHovered] = useState(false);
  // const [downloadCampaignCustomerApi, downloadCampaignCustomeResponse] =
  //   useCampaignCustomerReportDownloadMutation();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const location = useLocation();
  const [allCustomerSelection, setAllCustomerSelection] =
    useState<boolean>(false);

  const campaignId = location?.pathname?.split('/')?.at(-1) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [audienceIds, setAudienceIds] = useState<string[]>([]);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [deleteCampaignAudience, deleteCampaignAudienceResponse] =
    useDeleteCampaignAudienceMutation();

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

  console.log(selectedIds, 'return the selectedIds');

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
      (item) =>
        item?.dynamicSegmentId ??
        item?.customerGroupId ??
        item?.customerId ??
        ''
    ) || [];

  const audienceType:
    | 'Customers'
    | 'Segments'
    | 'Dynamic Segments'
    | 'Routes'
    | 'Life Cycles' =
    campaignDetails?.audienceType === 'static'
      ? 'Customers'
      : !_.isUndefined(
            campaignAudienceResponse?.data?.data?.data?.[0]?.dynamicSegmentId
          )
        ? 'Dynamic Segments'
        : campaignAudienceResponse?.data?.data?.data?.[0]?.customerGroupType ===
            'SEGMENT'
          ? 'Segments'
          : campaignAudienceResponse?.data?.data?.data?.[0]
                ?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
            ? 'Life Cycles'
            : 'Routes';

  const checkboxData = {
    checkboxIcon: allCustomerSelection
      ? SHARED_SVGS.CheckBoxBlueSVG
      : selectedIds?.length > 0
        ? currentPageIds?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,

    handleCheckboxClick: () => {
      if (allCustomerSelection) {
        setAllCustomerSelection(false);
        setSelectedIds([]);
      } else {
        if (currentPageIds?.every((x) => selectedIds?.includes(x))) {
          setSelectedIds(
            selectedIds?.filter((x) => !currentPageIds?.includes(x))
          );
        } else {
          if (currentPageIds) {
            setSelectedIds((prev) =>
              Array.from(new Set([...prev, ...currentPageIds]))
            );
          }
        }
      }
    },
    options:
      audienceType === 'Customers'
        ? [
            {
              text: 'Select this page',
              onClick: () => {
                setSelectedIds((prev) =>
                  Array.from(new Set([...prev, ...currentPageIds]))
                );

                setAllCustomerSelection(false);
              },
            },
            {
              text: 'Select all customers',
              onClick: () => {
                setSelectedIds([]);
                setAllCustomerSelection(true);
              },
            },
          ]
        : [],
  };

  const checkboxData = {
    checkboxIcon: allCustomerSelection
      ? SHARED_SVGS.CheckBoxBlueSVG
      : selectedIds?.length > 0
        ? currentPageIds?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,

    handleCheckboxClick: () => {
      if (allCustomerSelection) {
        setAllCustomerSelection(false);
        setSelectedIds([]);
      } else {
        if (currentPageIds?.every((x) => selectedIds?.includes(x))) {
          setSelectedIds(
            selectedIds?.filter((x) => !currentPageIds?.includes(x))
          );
        } else {
          if (currentPageIds) {
            setSelectedIds((prev) =>
              Array.from(new Set([...prev, ...currentPageIds]))
            );
          }
        }
      }
    },
    options:
      audienceType === 'Customers'
        ? [
            {
              text: 'Select this page',
              onClick: () => {
                setSelectedIds((prev) =>
                  Array.from(new Set([...prev, ...currentPageIds]))
                );

                setAllCustomerSelection(false);
              },
            },
            {
              text: 'Select all customers',
              onClick: () => {
                setSelectedIds([]);
                setAllCustomerSelection(true);
              },
            },
          ]
        : [],
  };

  const getConfig = () => {
    switch (audienceType) {
      case 'Customers':
        return customersList;
      case 'Dynamic Segments':
        return dynamicSegmentsList;
      case 'Segments':
        return segmentsList;
      case 'Routes':
        return routeList;
      case 'Life Cycles':
        return lifeCyclesList;
      default:
        return customersList;
    }
  };

  const audienceConfig = getConfig();

  const columns = useReactTableCell(
    audienceConfig,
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

  const onSearchAddAudience = () => {
    const formData = new FormData();

    if (audienceType === 'Dynamic Segments') {
      audienceIds?.map((id) => {
        formData.append('dynamicSegmentIds[]', id);
      });
    }

    if (audienceType === 'Segments') {
      audienceIds?.map((id) => {
        formData.append(
          'customerGroups[]',
          JSON.stringify({ id, type: 'segments' })
        );
      });
    }

    if (audienceType === 'Routes') {
      audienceIds?.map((id) => {
        formData.append(
          'customerGroups[]',
          JSON.stringify({ id, type: 'routes' })
        );
      });
    }
    if (audienceType === 'Life Cycles') {
      audienceIds?.map((id) => {
        formData.append(
          'customerGroups[]',
          JSON.stringify({ id, type: 'life_cycle' })
        );
      });
    }
    formData.append('id', campaignId);
    //@ts-ignore
    formData.append('sendNow', false);

    createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  const onDeleteCampaignAudience = (ids: string[]) => {
    let payload: DeleteCampaignAudienceRequest = {
      campaignId,
      workspaceId: workspace.id,
      body: {
        audienceType: audienceType === 'Customers' ? 'static' : 'dynamic',
        ...(audienceType === 'Customers' ? { customerIds: ids } : {}),
        ...(audienceType === 'Dynamic Segments'
          ? { dynamicSegmentIds: ids }
          : {}),
        ...(audienceType === 'Segments' ||
        audienceType === 'Routes' ||
        audienceType === 'Life Cycles'
          ? { customerGroupIds: ids }
          : {}),
        ...(allCustomerSelection && { isSelectAllCustomers: true }),
      },
    };
    deleteCampaignAudience(payload);
  };

  useEffect(() => {
    if (createCampaignResponse?.isSuccess) {
      setOpenAudienceDrawer(false);
      getAudienceList();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${audienceType} Added Successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (createCampaignResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to add ${audienceType}`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
      setOpenAudienceDrawer(false);
    }
  }, [createCampaignResponse]);

  useEffect(() => {
    if (deleteCampaignAudienceResponse?.isSuccess) {
      getAudienceList();
      setAllCustomerSelection(false);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${audienceType} Removed Successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (deleteCampaignAudienceResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to Removed ${audienceType}`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [deleteCampaignAudienceResponse]);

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
    audienceType,
    audienceIds,
    setAudienceIds,
    onSearchAddAudience,
    isAudienceMaping: createCampaignResponse?.isLoading,
    onDeleteCampaignAudience,
    allCustomerSelection,
    setAllCustomerSelection,
    isHovered,
    setIsHovered,
  };
};

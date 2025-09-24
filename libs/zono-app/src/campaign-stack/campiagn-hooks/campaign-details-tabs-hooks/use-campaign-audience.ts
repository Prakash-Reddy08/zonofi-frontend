import { useCallback, useEffect, useState } from 'react';
import { isEmpty, uniqBy } from 'lodash';
import {
  CampaignAudienceData,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getCampaignAudienceType,
  getSearchKey,
  getSelectedItemsIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updateSelectedItemIds,
  useAppSelector,
  useDeleteCampaignAudienceMutation,
  useLazyGetCampaignAudienceQuery,
  usePublishCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { usePagination } from '../../../helpers';

export const useCampaignAudience = (campaignId: string) => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const searchKey = useAppSelector(getSearchKey);
  const audienceType = useAppSelector(getCampaignAudienceType);
  const selectedAudienceItems = useAppSelector(getSelectedItemsIds);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchCampaignAudience, campaignAudienceResponse] =
    useLazyGetCampaignAudienceQuery();
  const [deleteCampaignAudience, deleteCampaignAudienceResponse] =
    useDeleteCampaignAudienceMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();

  const [campaignAudience, setCampaignAudience] = useState<
    CampaignAudienceData[]
  >([]);
  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [deleteAudienceId, setDeleteAudienceId] = useState<string>('');

  // reset audience list on search
  useEffect(() => {
    resetPageNo();
    setCampaignAudience([]);
  }, [searchKey]);

  // clear selections on unmount
  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearSelectedItemIds());
      };
    }, [])
  );

  // sync select all state
  useEffect(() => {
    if (isEmpty(selectedAudienceItems)) {
      setIsSelectedAll(false);
    }
  }, [selectedAudienceItems]);

  const fetchCampaignAudienceApi = useCallback(() => {
    fetchCampaignAudience({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId,
      pageNo,
      pageSize: 20,
      sellerWorkspaceId,
    });
  }, [campaignId, workspaceId, sellerWorkspaceId, searchKey, pageNo]);

  // trigger fetch
  useEffect(() => {
    if (!campaignId) return;
    fetchCampaignAudienceApi();
  }, [pageNo, searchKey, campaignId, fetchCampaignAudienceApi]);

  // update audience list
  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      campaignAudienceResponse.isSuccess &&
      campaignAudienceResponse.data.data?.data
    ) {
      const audienceData = campaignAudienceResponse.data.data?.data;

      setCampaignAudience((prev) =>
        pageNo === 1 ? audienceData : uniqBy([...prev, ...audienceData], 'id')
      );
    }
  }, [campaignAudienceResponse, pageNo, config]);

  // pagination handler
  useEffect(() => {
    paginate(
      campaignAudienceResponse,
      campaignAudienceResponse?.data?.data?.data,
      () => {}
    );
  }, [campaignAudienceResponse]);

  const handleEndReached = useCallback(() => {
    const audienceData = campaignAudienceResponse?.data?.data;
    if (
      audienceData &&
      !isEmpty(audienceData?.data) &&
      pageNo < audienceData.totalPages
    ) {
      nextPage();
    }
  }, [campaignAudienceResponse, pageNo, nextPage]);

  // selection
  const onAudiencePress = useCallback((item: CampaignAudienceData) => {
    dispatch(updateSelectedItemIds(item.customerId as string));
  }, []);

  const onSelectAllPress = useCallback(() => {
    if (isSelectedAll) {
      setIsSelectedAll(false);
      dispatch(clearSelectedItemIds());
    } else {
      setIsSelectedAll(true);
      const allIds = campaignAudience.map((item) => item.customerId as string);
      allIds.forEach((id) => {
        if (!selectedAudienceItems.includes(id)) {
          dispatch(updateSelectedItemIds(id));
        }
      });
    }
  }, [isSelectedAll, campaignAudience, selectedAudienceItems]);

  // delete
  const onDeletePress = useCallback(
    (type: 'single' | 'multi', item?: CampaignAudienceData) => {
      let customerIds: string[] = [];
      if (type === 'single' && item?.customerId) {
        setDeleteAudienceId(item.customerId);
        customerIds = [item.customerId];
      } else if (type === 'multi') {
        customerIds = selectedAudienceItems.map(String);
      }

      deleteCampaignAudience({
        campaignId,
        workspaceId,
        body: {
          audienceType: audienceType === 'Customers' ? 'static' : 'dynamic',
          ...(audienceType === 'Customers' ? { customerIds } : {}),
        },
      });
    },
    [campaignId, audienceType, selectedAudienceItems]
  );

  useEffect(() => {
    if (
      deleteCampaignAudienceResponse.isSuccess &&
      deleteCampaignAudienceResponse.data
    ) {
      setDeleteAudienceId('');
      dispatch(
        showToast({
          message: `${audienceType} Removed Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      dispatch(clearSelectedItemIds());
      fetchCampaignAudienceApi();
    } else if (deleteCampaignAudienceResponse.isError) {
      setDeleteAudienceId('');
    }
  }, [deleteCampaignAudienceResponse, audienceType]);

  // resend campaign
  const onResendPress = useCallback(() => {
    publishCampaignAPI({
      workspaceId,
      sellerWorkspaceId,
      body: {
        campaignId,
        customerIds: selectedAudienceItems.map(String),
        sendAll: true,
      },
    });
  }, [campaignId, selectedAudienceItems]);

  useEffect(() => {
    if (
      publishCampaignAPIResponse.isSuccess &&
      publishCampaignAPIResponse.data
    ) {
      dispatch(
        showToast({
          message: `You have successfully published campaign`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      navigation.goBack();
    }
  }, [publishCampaignAPIResponse]);

  const onClearAllPress = () => {
    setIsSelectedAll(false);
    dispatch(clearSelectedItemIds());
  };

  return {
    campaignAudience,
    isSelectedAll,
    deleteAudienceId,
    onAudiencePress,
    onSelectAllPress,
    onDeletePress,
    onResendPress,
    handleEndReached,
    onClearAllPress,
    isLoading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
    deleteLoader: deleteCampaignAudienceResponse.isLoading,
    publishLoader: publishCampaignAPIResponse.isLoading,
  };
};

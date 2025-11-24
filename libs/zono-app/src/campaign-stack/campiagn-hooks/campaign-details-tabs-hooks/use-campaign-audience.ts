import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isEmpty, uniqBy } from 'lodash';
import {
  CampaignAudienceData,
  CampaignAudienceType,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getCampaignAudienceType,
  getSearchKey,
  getSelectedItemsIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updatedBuyerSelectedIds,
  updateSelectedItemIds,
  useAppSelector,
  useCreateCampaignMutation,
  useDeleteCampaignAudienceMutation,
  useLazyGetCampaignAudienceQuery,
  usePublishCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { usePagination } from '../../../helpers';
import { Strings } from 'libs/zono-app/src/locales';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const useCampaignAudience = (campaignId: string) => {
  const navigation = useNavigation();
  const addCustomerModalRef = useRef<BottomSheetModal>(null);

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
  const [createCampaignApi, createCampaignApiResponse] =
    useCreateCampaignMutation();

  const [campaignAudience, setCampaignAudience] = useState<
    CampaignAudienceData[]
  >([]);
  const [isSelectedAll, setIsSelectedAll] = useState(false);
  const [deleteAudienceId, setDeleteAudienceId] = useState<string>('');
  const [localSelectedCustomerIds, setLocalSelectedCustomerIds] = useState<
    string[]
  >([]);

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
        dispatch(updatedBuyerSelectedIds(null));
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
  }, [campaignId, searchKey, pageNo]);

  // trigger fetch
  useEffect(() => {
    if (!campaignId) return;
    fetchCampaignAudienceApi();
  }, [pageNo, searchKey, campaignId]);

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
  }, [campaignAudienceResponse, pageNo]);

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
          audienceType:
            audienceType === CampaignAudienceType.CUSTOMER
              ? 'static'
              : 'dynamic',
          ...(audienceType === CampaignAudienceType.CUSTOMER
            ? { customerIds }
            : {}),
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

  const onAddCustomerPress = useCallback(() => {
    if (campaignAudience.length > 0) {
      const customerDataIds = campaignAudience
        .filter((item) => item != null)
        .map((item) => item?.customerId as string);

      dispatch(
        updatedBuyerSelectedIds({
          id: customerDataIds,
        })
      );
    }
    setLocalSelectedCustomerIds([]);
    addCustomerModalRef.current?.present();
  }, [campaignAudience]);

  const handleCustomerPress = useCallback((id: string) => {
    setLocalSelectedCustomerIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds.filter((item) => item !== id);
      } else {
        return [...prevIds, id];
      }
    });
  }, []);

  const onAddCampaignCustomer = () => {
    const formData = new FormData();
    formData.append('id', campaignId);
    // @ts-ignore
    formData.append('sendNow', false);

    if (localSelectedCustomerIds.length > 0) {
      localSelectedCustomerIds.forEach((id) => {
        formData.append('customerIds[]', id.toString());
      });
    }

    createCampaignApi({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignApiResponse.isSuccess && createCampaignApiResponse.data) {
      handleModalClose();
      dispatch(
        showToast({
          canDisplay: true,
          message: `${localSelectedCustomerIds.length} Customer Added Successfully`,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      fetchCampaignAudienceApi();
    } else if (createCampaignApiResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createCampaignApiResponse]);

  const handleModalClose = () => {
    dispatch(updatedBuyerSelectedIds(null));
    setLocalSelectedCustomerIds([]);
    addCustomerModalRef.current?.close();
  };

  const totalCount = useMemo(() => {
    return campaignAudienceResponse?.data?.data?.total || 0;
  }, [campaignAudienceResponse]);

  return {
    audienceType,
    campaignAudience,
    isSelectedAll,
    deleteAudienceId,
    onAudiencePress,
    onSelectAllPress,
    onDeletePress,
    onResendPress,
    handleEndReached,
    onClearAllPress,
    onAddCampaignCustomer,
    onAddCustomerPress,
    handleCustomerPress,
    isLoading: pageNo === 1 && config.loading,
    pageLoading: pageNo !== 1 && config.paginatedLoading,
    deleteLoader: deleteCampaignAudienceResponse.isLoading,
    publishLoader: publishCampaignAPIResponse.isLoading,
    addCustomerLoader: createCampaignApiResponse.isLoading,
    localSelectedCustomerIds,
    setLocalSelectedCustomerIds,
    handleModalClose,
    addCustomerModalRef,
    totalCount,
  };
};

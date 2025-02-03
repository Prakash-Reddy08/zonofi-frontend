import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  getWorkspaceId,
  getSelectedIds,
  useAppSelector,
  getCurrentChannel,
  removeSelectedIds,
  updateSelectedIds,
  updatedBuyerSelectedIds,
  useUpdateCampaignMutation,
  updateCampaignsProductData,
  usePublishCampaignMutation,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsV2Query,
} from '@zonofi/seller-rtk-store';
import { isEmpty, lowerCase } from 'lodash';
import { MediaFile } from '../../types';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { transformProductVariants } from './transform-products-variants';
import { useNewCreateCampaignApi } from './use-create-new-campaign-api';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

interface useCreateCampaignProps {
  campaignId: string;
  isEdit?: boolean;
  fromScreen?: string;
  publishDate?: string;
  publishCampaignSuccess?: () => void;
}

export const useCreateCampaign = ({
  campaignId,
  isEdit = false,
  fromScreen = '',
  publishDate = '',
  publishCampaignSuccess = () => {},
}: useCreateCampaignProps) => {
  const navigation = useNavigation();

  // Redux Selectors
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const productIds = useAppSelector(getSelectedIds);
  const sendNow = true;
  const imagePreview = 'LIST';
  const { customerId, channelName } = channel || {};

  // API Hooks
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();
  const { createCampaignViaTemplate, isLoading } = useNewCreateCampaignApi();

  // Local state management
  const [sendCampaignLoader, setSendCampaignLoader] = useState(false);
  const [editCampaignLoader, setEditCampaignLoader] = useState(false);
  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [inputs, setInputs] = useState({ title: '', description: '' });
  const [campaignTypeData, setCampaignTypeData] = useState<CampaignType[]>([
    {
      id: 1,
      title: Strings.BOOK_ORDERS,
      description: Strings.DISPLAY_PRODUCTS_PRICE,
      selected: true,
      first: true,
      value: 'order',
    },
    {
      id: 2,
      title: Strings.BOOK_ENQUIRES,
      description: Strings.DISPLAY_PRODUCTS_PRICE,
      selected: false,
      last: true,
      value: 'enquiry',
    },
  ]);

  // Toast Notification
  const showErrorToast = useCallback(
    (message = Strings.SOMETHING_WENT_WRONG) => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    },
    []
  );

  // Fetch Campaign Details
  useEffect(() => {
    if (!isEdit || !campaignId) return;
    setEditCampaignLoader(true);
    getCampaignDetails({
      workspaceId,
      params: {
        customerId: customerId,
        sellerWorkspaceId: workspaceId,
        campaignId,
        includeProducts: true,
      },
    })
      .unwrap()
      .then((data) => {
        const { campaignName, description, productVariants, source, type } =
          data?.data || {};

        setInputs({
          title: campaignName || '',
          description: description || '',
        });

        setMediafile(
          source ? { path: String(source), type: 'image/jpg' } : null
        );

        const updatedCampaignTypeData = campaignTypeData.map((item) => ({
          ...item,
          selected: item.value === lowerCase(type),
        }));
        setCampaignTypeData(updatedCampaignTypeData);

        const selectedItems = transformProductVariants(productVariants || []);
        dispatch(
          updateSelectedIds(selectedItems.map((item) => item.productVariantId))
        );
        dispatch(updateCampaignsProductData(selectedItems));
      })
      .catch(() => showErrorToast())
      .finally(() => setEditCampaignLoader(false));
  }, [campaignId, isEdit]);

  // Clean up selected data on unmount
  useEffect(() => {
    return () => {
      dispatch(updatedBuyerSelectedIds(null));
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
    };
  }, []);

  const onCreateNewCampaign = async () => {
    // const selectedCampaignType = campaignTypeData.find(
    //   (item) => item.selected
    // )?.value;
    // createCampaignViaTemplate(
    //   {
    //     mediafile: mediafile,
    //     inputs: inputs,
    //     campaignType: String(selectedCampaignType),
    //     productIds: productIds,
    //     customerIds: [String(customerId)],
    //     sendNow: sendNow,
    //     imagePreview: imagePreview,
    //   },
    //   (response) => {
    //     if (!isEmpty(response)) {
    //       // @ts-ignore
    //       navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    //     }
    //   },
    //   (error) => {
    //     showErrorToast();
    //   }
    // );
  };

  const onUpdateCampaign = () => {
    const selectedCampaignType = campaignTypeData.find(
      (item) => item.selected
    )?.value;

    updateCampaign({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      campaignId: campaignId,
      body: {
        name: inputs.title,
        description: inputs.description,
        type: selectedCampaignType,
        productVariants: productIds,
      },
    })
      .unwrap()
      .then(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CAMPAIGN_UPDATED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN);
      })
      .catch((err) => {
        showErrorToast();
      });
  };

  const onSendCampaign = () => {
    setSendCampaignLoader(true);
    publishCampaignAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        campaignId: campaignId,
        ...(customerId ? { customerIds: [customerId] } : {}),
        ...(fromScreen === ZONOAPPROUTES.PROMOTION_LIST_SCREEN
          ? { sendAll: true }
          : {}),
      },
    });
  };

  useEffect(() => {
    if (publishCampaignAPIResponse.isSuccess) {
      setSendCampaignLoader(false);
      if (fromScreen === ZONOAPPROUTES.PROMOTION_LIST_SCREEN) {
        dispatch(
          showToast({
            canDisplay: true,
            message: publishDate
              ? Strings.CAMPIGN_REPUBLISHED
              : Strings.CAMPAIGN_SENT,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
        publishCampaignSuccess?.();
      } else {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      }
    } else if (publishCampaignAPIResponse.isError) {
      setSendCampaignLoader(false);
      showErrorToast(publishCampaignAPIResponse?.error?.data?.message);
    }
  }, [publishCampaignAPIResponse]);

  const handleGoBack = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  // Campaign Type Selection
  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  };

  const onRemoveFile = useCallback(() => {
    setMediafile(null);
  }, []);

  const onUploadImagePress = async () => {
    try {
      const media = await ImagePicker.openPicker(imagePickerConfig as Options);
      setMediafile({ path: media.path, type: media.mime });
    } catch {
      showErrorToast();
    }
  };

  const showLockedCustomerMsg = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: `${channelName ?? 'customer'} is Locked`,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

  const allSendCampaignApiLoading = useMemo(() => {
    return (
      sendCampaignLoader ||
      publishCampaignAPIResponse.isLoading ||
      getCampaignDetailsResponse.isLoading ||
      isLoading
    );
  }, [
    sendCampaignLoader,
    publishCampaignAPIResponse.isLoading,
    getCampaignDetailsResponse.isLoading,
    isLoading,
  ]);

  return {
    inputs,
    channel,
    setInputs,
    mediafile,
    handleGoBack,
    onRemoveFile,
    onSendCampaign,
    campaignTypeData,
    onUpdateCampaign,
    onUploadImagePress,
    editCampaignLoader,
    onCampaignTypePress,
    onCreateNewCampaign,
    showLockedCustomerMsg,
    updateCampaignResponse,
    allSendCampaignApiLoading,
  };
};

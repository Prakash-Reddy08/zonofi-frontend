import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  store,
  dispatch,
  getToken,
  showToast,
  CampaignType,
  ErrorVariants,
  getWorkspaceId,
  getSelectedIds,
  useAppSelector,
  getCurrentChannel,
  removeSelectedIds,
  updateSelectedIds,
  useUpdateCampaignMutation,
  updateCampaignsProductData,
  usePublishCampaignMutation,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsV2Query,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import { isEmpty, lowerCase } from 'lodash';
import { MediaFile } from '../../types';
import { getConfigValue } from '@zonofi/common';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { transformProductVariants } from './transform-products-variants';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

interface useCreateCampaignProps {
  campaignId: string;
}

export const useCreateCampaign = ({ campaignId }: useCreateCampaignProps) => {
  const navigation = useNavigation();

  // Redux Selectors
  const accessToken = getToken(store.getState());
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedIds = useAppSelector(getSelectedIds);
  const sendNow = true;
  const imagePreview = 'LIST';
  const { customerId, channelName } = channel || {};

  // API Hooks
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();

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
    if (!campaignId) return;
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
  }, [campaignId]);

  // Clean up selected data on unmount
  useEffect(() => {
    return () => {
      dispatch(updatedBuyerSelectedIds(null));
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
    };
  }, []);

  const onCreateNewCampaign = async () => {
    setSendCampaignLoader(true);
    const selectedCampaignType = campaignTypeData.find(
      (item) => item.selected
    )?.value;

    const apiUrl = `${getConfigValue(
      'API_ENDPOINT'
    )}hub/commerce-v2/campaigns/${workspaceId}?sellerWorkspaceId=${
      selectedPrincipal?.principalWorkspaceId || workspaceId
    }`;

    const cntType = mediafile?.type;
    const filePath = mediafile?.path?.replace('file://', '');

    try {
      await ReactNativeBlobUtil.fetch(
        'POST',
        apiUrl,
        {
          Accept: '*/*',
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data',
        },
        [
          { name: 'name', data: String(inputs.title) },
          { name: 'description', data: String(inputs.description) },
          { name: 'type', data: String(selectedCampaignType) },
          { name: 'sendNow', data: String(sendNow) },
          { name: 'imagePreview', data: String(imagePreview) },
          ...selectedIds.map((id) => ({
            name: 'productVariants[]',
            data: String(id),
          })),
          { name: 'customerIds[]', data: String(customerId) },
          {
            name: 'files',
            filename: `temp.${cntType?.split('/')[1]}`,
            type: cntType,
            data: ReactNativeBlobUtil.wrap(String(filePath)),
          },
        ]
      )
        .then((response) => response.json())
        .then((result) => {
          if (!isEmpty(result)) {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
          }
        })
        .catch((error) => {
          showErrorToast();
        });
      setSendCampaignLoader(false);
    } catch (error) {
      showErrorToast();
      setSendCampaignLoader(false);
    }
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
        productVariants: selectedIds,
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
        customerIds: [customerId ?? ''],
      },
    });
  };

  useEffect(() => {
    if (publishCampaignAPIResponse.isSuccess) {
      setSendCampaignLoader(false);
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    } else if (publishCampaignAPIResponse.isError) {
      setSendCampaignLoader(false);
      showErrorToast();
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
      getCampaignDetailsResponse.isLoading
    );
  }, [
    sendCampaignLoader,
    publishCampaignAPIResponse.isLoading,
    getCampaignDetailsResponse.isLoading,
  ]);

  return {
    channel,
    handleGoBack,
    inputs,
    setInputs,
    onUploadImagePress,
    mediafile,
    onRemoveFile,
    editCampaignLoader,
    campaignTypeData,
    onCampaignTypePress,
    onCreateNewCampaign,
    onUpdateCampaign,
    onSendCampaign,
    allSendCampaignApiLoading,
    updateCampaignResponse,
    showLockedCustomerMsg,
  };
};

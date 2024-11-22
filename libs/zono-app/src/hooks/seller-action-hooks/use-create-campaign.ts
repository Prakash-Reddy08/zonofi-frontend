import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CampaignDetailsV2Data,
  CampaignType,
  ErrorVariants,
  SendCampaignInterface,
  dispatch,
  getCurrentChannel,
  getSelectedIds,
  getSelectedPrincipalAccount,
  getToken,
  getWorkspace,
  getWorkspaceId,
  removeSelectedIds,
  showToast,
  store,
  updateCampaignsProductData,
  updateSelectedIds,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCampaignDetailsV2Query,
  useSendCampaignsMutation,
  useUpdateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import uuid from 'react-native-uuid';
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
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedIds = useAppSelector(getSelectedIds);
  const loggedInUserType = useGetLoggedInUserType();

  const { customerId, id: channelId, channelName } = channel || {};

  // API Hooks
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();
  const [sendCampaign, sendCampaignApiResponse] = useSendCampaignsMutation();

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
        const { campaignName, description, productVariants, source } =
          data?.data || {};

        setInputs({
          title: campaignName || '',
          description: description || '',
        });
        setMediafile(
          source ? { path: String(source), type: 'image/jpg' } : null
        );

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
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
    };
  }, []);

  const handleGoBack = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  // Campaign Type Selection
  const onCampaignTypePress = useCallback((id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  }, []);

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

  const prepareSendCampaignData = useCallback(
    (campaignData: CampaignDetailsV2Data) => {
      const selectedCampaignType = campaignTypeData.find(
        (item) => item.selected
      )?.value;

      const products = campaignData?.productVariants?.map((product) => {
        const variant = product.productVariants[0];
        return {
          translations: [{ name: variant.name }],
          productVariantPrices: [{ price: variant.price }],
          productVariantAttribute: {
            minOrderQty: variant.minOrderQty,
          },
        };
      })[0];

      return {
        id: campaignData?.id,
        name: campaignData?.campaignName,
        description: String(campaignData?.description),
        type: String(selectedCampaignType),
        sellerName:
          loggedInUserType === 'distributor'
            ? String(selectedPrincipal?.spaceName)
            : String(workspace?.spaceName),
        assetUrl: String(campaignData?.source),
        products: products,
      };
    },
    [campaignTypeData, loggedInUserType]
  );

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
            const { id } = result;
            getCampaignDetails({
              workspaceId,
              params: {
                customerId,
                sellerWorkspaceId: workspaceId,
                campaignId: id,
                includeProducts: true,
              },
            })
              ?.unwrap()
              ?.then((response) => {
                const campaignData = response?.data;
                const preparedCampaignData =
                  prepareSendCampaignData(campaignData);
                sendCampaignApi(preparedCampaignData);
              });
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

  const sendCampaignApi = (campaignData: SendCampaignInterface) => {
    const formData = new FormData();
    const conversation = { id: uuid.v4() };

    const activity = {
      prefilledVariables: {
        campaign: {
          id: campaignData.id,
          name: campaignData.name,
          description: campaignData.description,
          type: campaignData.type,
          sellerName: campaignData.sellerName,
          assetUrl: campaignData.assetUrl,
          products: campaignData.products,
        },
      },
      intent: 'campaign',
      type: 'campaign Request',
      text: 'campaign Request',
      workspaceId: workspaceId,

      conversation,
      inviteId: customerId ?? '',
      channelId: channelId ?? '',
    };

    formData.append('activity', JSON.stringify(activity));
    sendCampaign({
      body: formData,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    }).finally(() => {
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    });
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
        handleGoBack();
      })
      .catch((err) => {
        showErrorToast();
      });
  };

  const onSendCampaign = () => {
    if (!isEmpty(getCampaignDetailsResponse.data?.data)) {
      const { data: campaignData } = getCampaignDetailsResponse.data;
      const preparedCampaignData = prepareSendCampaignData(campaignData);
      sendCampaignApi(preparedCampaignData);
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
      sendCampaignApiResponse.isLoading ||
      getCampaignDetailsResponse.isLoading
    );
  }, [sendCampaignLoader, sendCampaignApiResponse.isLoading]);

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

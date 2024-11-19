import { useEffect, useMemo, useState } from 'react';
import { BackHandler } from 'react-native';
import {
  CampaignItem,
  CampaignType,
  ErrorVariants,
  dispatch,
  getCampaignsProduct,
  getCurrentChannel,
  getSelectedIds,
  getSelectedPrincipalAccount,
  getToken,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  removeSelectedIds,
  showToast,
  store,
  updateCampaignsProductData,
  updateSelectedIds,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCampaignByIdQuery,
  useSendCampaignsMutation,
  useUpdateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { MediaFile } from '../../types';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import uuid from 'react-native-uuid';
import { getConfigValue } from '@zonofi/common';
import { isEmpty } from 'lodash';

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

  // Redux & State selectors
  const accessToken = getToken(store.getState());
  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const campaignProducts = useAppSelector(getCampaignsProduct);
  const selectedIds = useAppSelector(getSelectedIds);

  // Destructuring values from selectors
  const { customerId, id: channelId, channelName } = channel || {};

  // Lazy query for fetching campaign details
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignByIdQuery();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();

  const loggedInUserType = useGetLoggedInUserType();
  const [sendCampaign, sendCampaignApiResponse] = useSendCampaignsMutation();

  // Local state management
  const [sendCampaignLoader, setSendCampaignLoader] = useState(false);
  const [editCampaignLoader, setEditCampaignLoader] = useState(false);
  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });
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

  // Fetch campaign details when campaignId is available
  useEffect(() => {
    if (campaignId) {
      setEditCampaignLoader(true);
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId: campaignId,
        customerId: customerId ?? '',
      });
    }
  }, [campaignId]);

  // Update input fields when campaign data is fetched successfully
  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data) {
      const {
        name = '',
        description = '',
        productVariants = [],
        assets = [],
      } = campaignByIdResponse.data?.data || {};

      setInputs({
        title: name,
        description: description,
      });

      if (!isEmpty(assets)) {
        setMediafile({
          path: assets[0]?.source,
          type: assets[0]?.mimeType,
        });
      }

      const selectedItems = productVariants?.map((variant) => ({
        sku: variant.sku,
        id: variant.id,
        price: variant.price,
        PTR: variant.productVariantAttribute?.PTR,
        maxOrderQty: variant.productVariantAttribute?.maxOrderQty,
        minOrderQty: variant.productVariantAttribute?.minOrderQty,
        MRP: variant.productVariantAttribute?.MRP,
        name: variant.translations?.[0]?.name,
        shortDescription: variant.translations?.[0]?.shortDescription,
        shortName: variant.translations?.[0]?.shortName,
        productVariantId: variant.productVariantAttribute?.productVariantId,
        packSize: variant.productVariantAttribute?.packSize,
        createdDate: variant.productVariantAttribute?.createdDate,
        expiryDate: variant.productVariantAttribute?.expiryDate,
      }));

      // Dispatching the selected product data to the store
      dispatch(updateSelectedIds(selectedItems.map((item) => item.id)));
      dispatch(updateCampaignsProductData(selectedItems));
      setEditCampaignLoader(false);
    } else if (campaignByIdResponse.isError) {
      setEditCampaignLoader(true);
    }
  }, [campaignByIdResponse]);

  // Handle going back to the previous screen
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
    }
  };

  // Handle hardware back press to reset data
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleGoBack();
        return true;
      }
    );
    return () => backHandler.remove();
  }, []);

  // Handle image upload
  const onUploadImagePress = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        setMediafile({
          path: media.path,
          type: media.mime,
        });
      });
    } catch (error) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    }
  };

  // Handle campaign type selection
  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prevData) =>
      prevData.map((item) => ({
        ...item,
        selected: item.id === id,
      }))
    );
  };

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
          sendCampaignApi(result?.data);
        })
        .catch((error) => {
          dispatch(
            showToast({
              canDisplay: true,
              message: Strings.SOMETHING_WENT_WRONG,
              responseStatus: 'Warning',
              type: ErrorVariants.WARNING,
            })
          );
        });
      setSendCampaignLoader(false);
    } catch (error) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      setSendCampaignLoader(false);
    }
  };

  const sendCampaignApi = (campaignItem: CampaignItem) => {
    const formData = new FormData();
    const selectedCampaignType = campaignTypeData.find(
      (item) => item.selected
    )?.value;

    const products = campaignItem?.productVariants?.map((x) => ({
      name: x?.translations?.[0]?.name,
      price: x?.productVariantPrices?.[0]?.price,
      qty: x?.productVariantAttribute?.minOrderQty ?? 0,
    }));

    const prefilledVariables = {
      campaign: {
        id: campaignItem?.id,
        name: campaignItem?.name,
        description: campaignItem?.description,
        type: selectedCampaignType,
        sellerName:
          loggedInUserType === 'distributor'
            ? selectedPrincipal?.spaceName
            : workspace?.spaceName,
        assetUrl: campaignItem?.assets?.[0]?.source,
        products: products,
      },
    };

    const conversation = { id: uuid.v4() };

    const activity = {
      prefilledVariables,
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
    });
  };

  const onSendCampaign = () => {
    const campaignData = campaignByIdResponse.data?.data;
    if (campaignData) {
      sendCampaignApi(campaignData);
    }
  };

  useEffect(() => {
    if (updateCampaignResponse.isSuccess && updateCampaignResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CAMPAIGN_UPDATED,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      handleGoBack();
    } else if (updateCampaignResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [updateCampaignResponse]);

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
    return sendCampaignLoader || sendCampaignApiResponse.isLoading;
  }, [sendCampaignLoader, sendCampaignApiResponse.isLoading]);

  return {
    channel,
    useDetails,
    campaignProducts,
    handleGoBack,
    inputs,
    setInputs,
    onUploadImagePress,
    mediafile,
    setMediafile,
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

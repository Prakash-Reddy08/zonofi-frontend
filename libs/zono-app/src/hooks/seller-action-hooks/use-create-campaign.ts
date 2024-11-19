import { useEffect, useMemo, useState } from 'react';
import { BackHandler } from 'react-native';
import {
  CampaignType,
  ErrorVariants,
  SendCampaignInterface,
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
  useLazyGetCampaignDetailsV2Query,
  useSendCampaignsMutation,
  useUpdateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import uuid from 'react-native-uuid';
import { getConfigValue } from '@zonofi/common';
import { MediaFile } from '../../types';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import ImagePicker, { Options } from 'react-native-image-crop-picker';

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
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();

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
      getCampaignDetails({
        workspaceId,
        params: {
          customerId,
          sellerWorkspaceId: workspaceId,
          campaignId,
          includeProducts: true,
        },
      });
    }
  }, [campaignId]);

  // Update input fields when campaign data is fetched successfully
  useEffect(() => {
    if (
      getCampaignDetailsResponse.isSuccess &&
      getCampaignDetailsResponse.data
    ) {
      const {
        campaignName = '',
        description = '',
        productVariants = [],
        source,
      } = getCampaignDetailsResponse.data?.data || {};

      setInputs({
        title: campaignName,
        description: description,
      });

      if (!isEmpty(source)) {
        setMediafile({
          path: String(source),
          type: 'image/jpg',
        });
      }

      const selectedItems = productVariants?.map((variant) => ({
        sku: variant.parentSku,
        id: variant.id,
        price: variant.productVariants?.[0]?.price,
        PTR: variant.productVariants?.[0]?.PTR,
        maxOrderQty: variant.productVariants?.[0]?.maxOrderQty,
        minOrderQty: variant.productVariants?.[0]?.minOrderQty,
        MRP: variant.productVariants?.[0]?.MRP,
        name: variant.productVariants?.[0]?.name,
        shortDescription: variant.productVariants?.[0]?.shortDescription,
        shortName: variant.productVariants?.[0]?.shortName,
        productVariantId: variant.productVariants?.[0]?.productVariantId,
        packSize: variant.productVariants?.[0]?.packSize,
        createdDate: variant.productVariants?.[0]?.manufacturingDate,
        expiryDate: variant.productVariants?.[0]?.expiryDate,
        promotions: variant.productVariants?.[0]?.promotions?.map(
          (promotion) => ({
            id: promotion.id,
            name: promotion.name,
            promotionType: promotion.promotionType,
            promotionCode: promotion.promotionCode,
            enabled: promotion.enabled,
            startsAt: promotion.startsAt ? promotion.startsAt.toString() : '',
            endsAt: promotion.endsAt ? promotion.endsAt.toString() : '',
            productVariantId: promotion.productVariantId,
            discount: promotion.discount,
            discountType: promotion.discountType || '',
            minQtyASC: promotion.minQtyASC,
            freeQtyASC: promotion.freeQtyASC,
            promotion: promotion.promotion,
          })
        ),
        assets: [],
      }));

      // Dispatching the selected product data to the store
      dispatch(
        updateSelectedIds(selectedItems.map((item) => item.productVariantId))
      );
      dispatch(updateCampaignsProductData(selectedItems));
      setEditCampaignLoader(false);
    } else if (getCampaignDetailsResponse.isError) {
      setEditCampaignLoader(false);
    }
  }, [getCampaignDetailsResponse]);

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
                const selectedCampaignType = campaignTypeData.find(
                  (item) => item.selected
                )?.value;

                const products = response?.data?.productVariants.map(
                  (product) => {
                    const variant = product.productVariants[0];
                    return {
                      translations: [{ name: variant.name }],
                      productVariantPrices: [{ price: variant.price }],
                      productVariantAttribute: {
                        minOrderQty: variant.minOrderQty,
                      },
                    };
                  }
                )[0];

                const preparedCampaignData = {
                  id: response?.data?.id,
                  name: response?.data?.campaignName,
                  description: String(response?.data?.description),
                  type: String(selectedCampaignType),
                  sellerName:
                    loggedInUserType === 'distributor'
                      ? String(selectedPrincipal?.spaceName)
                      : String(workspace?.spaceName),
                  assetUrl: String(response?.data?.source),
                  products: products,
                };
                sendCampaignApi(preparedCampaignData);
              });
          }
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
    });
  };

  const onSendCampaign = () => {
    if (!isEmpty(getCampaignDetailsResponse.data?.data)) {
      const { data } = getCampaignDetailsResponse.data;
      const selectedCampaignType = campaignTypeData.find(
        (item) => item.selected
      )?.value;

      const products = data?.productVariants.map((product) => {
        const variant = product.productVariants[0];
        return {
          translations: [{ name: variant.name }],
          productVariantPrices: [{ price: variant.price }],
          productVariantAttribute: { minOrderQty: variant.minOrderQty },
        };
      })[0];

      // Prepare campaign data
      const preparedCampaignData = {
        id: data?.id,
        name: data?.campaignName,
        description: String(data?.description),
        type: String(selectedCampaignType),
        sellerName:
          loggedInUserType === 'distributor'
            ? String(selectedPrincipal?.spaceName)
            : String(workspace?.spaceName),
        assetUrl: String(data?.source),
        products: products,
      };
      sendCampaignApi(preparedCampaignData);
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
    return (
      sendCampaignLoader ||
      sendCampaignApiResponse.isLoading ||
      getCampaignDetailsResponse.isLoading
    );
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

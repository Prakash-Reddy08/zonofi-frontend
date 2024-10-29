import { useEffect, useRef, useState } from 'react';
import { BackHandler, ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  CreateCampaignDetails,
  CreateCompaignProducts,
  CreateCampaignType,
  MediaFile,
  CampaignProductModal,
  Encoding,
  ZONOAPPROUTES,
  CampaignButtonGroup,
} from '@zonofi/zono-app';
import {
  CampaignItem,
  CampaignType,
  ErrorVariants,
  dispatch,
  getCampaignsProduct,
  getCurrentChannel,
  getSelectedIds,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  removeSelectedIds,
  showToast,
  store,
  updateCampaignsProductData,
  updateSelectedIds,
  useAppSelector,
  useCreateCampaignMutation,
  useGetLoggedInUserType,
  useLazyGetCampaignByIdQuery,
  useSendCampaignsMutation,
  useUpdateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isEmpty } from 'lodash';
import ReactNativeBlobUtil from 'react-native-blob-util';
import uuid from 'react-native-uuid';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  ompressImageQuality: 0.6,
};

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';

  const addProductModalRef = useRef<BottomSheetModal>(null);

  // Redux & State selectors
  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const campaignProducts = useAppSelector(getCampaignsProduct);
  const selectedIds = useAppSelector(getSelectedIds);

  // Destructuring values from selectors
  const { channelName, customerId, id: channelId } = channel || {};
  const { firstName } = useDetails || {};

  // Lazy query for fetching campaign details
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignByIdQuery();
  const [createNewCampaign, createNewCampaignResponse] =
    useCreateCampaignMutation();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();

  const loggedInUserType = useGetLoggedInUserType();
  const [sendCampaign] = useSendCampaignsMutation();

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
        customerId: channel?.customerId ?? '',
      });
    }
  }, [campaignId]);

  // Update input fields when campaign data is fetched successfully
  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data) {
      const { name, description, productVariants, assets } =
        campaignByIdResponse.data?.data;

      setInputs({
        title: name,
        description: description,
      });
      setMediafile({
        path: assets[0]?.source,
        type: assets[0]?.mimeType,
      });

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

    const fileData = await ReactNativeBlobUtil.fs.readFile(
      String(mediafile?.path),
      Encoding.BASE_64
    );

    const formData = new FormData();
    formData.append('name', inputs.title);
    formData.append('description', inputs.description);
    selectedIds?.forEach((id) => {
      //@ts-ignore
      formData.append('productVariants[]', id);
    });
    formData.append('type', String(selectedCampaignType));
    formData.append('files', fileData);

    createNewCampaign({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: formData,
    });
  };

  const sendCampaignApi = (campaignItem: CampaignItem) => {
    setSendCampaignLoader(true);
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
      setSendCampaignLoader(false);
      dispatch(removeSelectedIds());
      dispatch(updateCampaignsProductData([]));
      //@ts-ignore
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
    if (createNewCampaignResponse.isSuccess && createNewCampaignResponse.data) {
      sendCampaignApi(createNewCampaignResponse?.data?.data);
    } else if (createNewCampaignResponse.isError) {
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
  }, [createNewCampaignResponse]);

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

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pB80]}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.mB12,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <TopHeader
            headerText={Strings.CREATE_CAMPAIGN}
            onGoBack={handleGoBack}
            subHeaderText={`${Strings.THREADS} / ${channelName}`}
            subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
            truncateText={false}
          />
          <View style={[globalStyles.p16]}>
            {/* CAMPAIGN_DETAILS */}
            <CreateCampaignDetails
              userName={firstName}
              inputs={inputs}
              setInputs={setInputs}
              onUploadImage={onUploadImagePress}
              mediafile={mediafile}
              onRemoveFile={() => setMediafile(null)}
              showLoader={editCampaignLoader}
              needCross={!isEmpty(campaignId)}
            />

            {/* CAMPAIGN TYPE */}
            <CreateCampaignType
              campaignTypeData={campaignTypeData}
              onCampaignTypePress={onCampaignTypePress}
            />

            {/* PRODUCTS IN CAMPAIGN */}
            <CreateCompaignProducts
              onAddProducts={() => addProductModalRef.current?.present()}
              showLoader={editCampaignLoader}
            />
          </View>
        </View>
      </ScrollView>
      <CampaignButtonGroup
        isNewCampaign={isEmpty(campaignId)}
        onCreateNewCampaign={onCreateNewCampaign}
        onUpdateCampaign={onUpdateCampaign}
        onSendCampaign={onSendCampaign}
        disabled={
          mediafile === null ||
          (mediafile && isEmpty(mediafile.path)) ||
          isEmpty(campaignProducts) ||
          !inputs.title.trim() ||
          !inputs.description.trim()
        }
        sendCampaignLoader={sendCampaignLoader}
        updateCampaignLoader={updateCampaignResponse.isLoading}
      />

      <CampaignProductModal
        ref={addProductModalRef}
        onClose={() => {
          if (isEmpty(campaignProducts)) {
            dispatch(removeSelectedIds());
            dispatch(updateCampaignsProductData([]));
          }
          addProductModalRef.current?.close();
        }}
      />
    </>
  );
};

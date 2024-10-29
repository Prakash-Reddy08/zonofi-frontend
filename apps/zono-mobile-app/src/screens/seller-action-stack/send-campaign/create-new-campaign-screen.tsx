import { useEffect, useRef, useState } from 'react';
import { BackHandler, ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  GradientButton,
  CreateCampaignDetails,
  CreateCompaignProducts,
  CreateCampaignType,
  MediaFile,
  CampaignProductModal,
} from '@zonofi/zono-app';
import {
  CampaignType,
  ErrorVariants,
  dispatch,
  getCampaignsProduct,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  removeSelectedIds,
  showToast,
  store,
  updateCampaignsProductData,
  updateSelectedIds,
  useAppSelector,
  useLazyGetCampaignByIdQuery,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isEmpty } from 'lodash';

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
  const workspaceId = useAppSelector(getWorkspaceId);
  const campaignProducts = useAppSelector(getCampaignsProduct);

  // Destructuring values from selectors
  const { channelName } = channel || {};
  const { firstName } = useDetails || {};

  // Lazy query for fetching campaign details
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignByIdQuery();

  // Local state management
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
    },
    {
      id: 2,
      title: Strings.BOOK_ENQUIRES,
      description: Strings.DISPLAY_PRODUCTS_PRICE,
      selected: false,
      last: true,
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

  const onCreateNewCampaign = () => {};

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
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom20,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onCreateNewCampaign}
          text={Strings.CREATE_CAMPAIGN}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={
            mediafile === null ||
            (mediafile && isEmpty(mediafile.path)) ||
            isEmpty(campaignProducts) ||
            !inputs.title.trim() ||
            !inputs.description.trim()
          }
          isLoading={false}
        />
      </View>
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

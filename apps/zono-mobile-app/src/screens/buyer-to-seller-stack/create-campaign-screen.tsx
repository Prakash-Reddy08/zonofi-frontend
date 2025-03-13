import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  Text,
  colors,
  Strings,
  MediaFile,
  globalStyles,
  ZONOAPPROUTES,
  GradientButton,
  HeaderWithSteps,
  CreateCampaignDetails,
  useNewCreateCampaignApi,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import {
  dispatch,
  showToast,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  getCreateCampaignData,
  getProductsForCampaign,
  updateCreateCampaignData,
  useLazyGetCustomerListQuery,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { isEmpty, upperCase } from 'lodash';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const CreateCampaignScreen: React.FC<
  BuyerToSellerStackNavProps<'CreateCampaignScreen'>
> = ({ navigation, route }) => {
  const { isNewCampaign } = route?.params ?? {};
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const workspaceId = useAppSelector(getWorkspaceId) || '';
  const productForCampaign = useAppSelector(getProductsForCampaign) || [];
  const useDetails = useAppSelector(getUserData);
  const getCampaignData = useAppSelector(getCreateCampaignData) || {};
  const { firstName } = useDetails || {};
  const sendNow = true;
  const imagePreview = 'LIST';

  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const { createCampaignViaTemplate, isLoading } = useNewCreateCampaignApi();

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    return () => {
      ImagePicker.clean();
    };
  }, []);

  useEffect(() => {
    const isCampaignDataEmpty = Object.values(getCampaignData).every(
      (value) => value.trim() === ''
    );
    if (!isCampaignDataEmpty) {
      fetchCustomers({
        workspaceId: workspaceId,
      });
      const { title, description, path, type } = getCampaignData;
      setInputs({ title, description });
      setMediafile({ path, type });
    }
  }, [getCampaignData]);

  const handleGoBack = () => {
    if (isNewCampaign) {
      navigation.canGoBack() && navigation.goBack();
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.SELECT_PRODUCT_SCREEN,
      });
    }
  };

  const campaignExtraDetails = [
    {
      key: 0,
      title: upperCase(Strings.CUSTOMERS),
      value: Strings.X_CUSTOMERS_SELECTED.replace(
        'X',
        String(
          (fetchCustomersResponse?.data?.totalCount ?? 0) > 9
            ? fetchCustomersResponse?.data?.totalCount
            : `0${fetchCustomersResponse?.data?.totalCount ?? 0}`
        )
      ),
    },
    {
      key: 1,
      title: upperCase(Strings.PRODUCTS),
      value: Strings.X_PRODUCTS_SELECTED.replace(
        'X',
        String(
          productForCampaign?.length > 9
            ? productForCampaign?.length
            : `0${productForCampaign?.length ?? 0}`
        )
      ),
    },
  ];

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
          responseStatus: 'Error',
        })
      );
    }
  };

  const onSelectProductPress = () => {
    dispatch(
      updateCreateCampaignData({
        title: inputs.title,
        description: inputs.description,
        path: String(mediafile?.path),
        type: String(mediafile?.type),
      })
    );
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.SELECT_PRODUCT_SCREEN,
    });
  };

  const onCreateAndSendCampaign = () => {
    // const productIds = productForCampaign?.map(
    //   (product) => product.productVariantId
    // );
    // const customerIds = fetchCustomersResponse?.data?.customers?.map(
    //   (customer) => customer.id
    // );
    // createCampaignViaTemplate(
    //   {
    //     mediafile: mediafile,
    //     inputs: inputs,
    //     campaignType: 'order',
    //     productIds: productIds as number[],
    //     customerIds: customerIds as string[],
    //     sendNow: sendNow,
    //     imagePreview: imagePreview,
    //   },
    //   (response) => {
    //     if (!isEmpty(response)) {
    //       //@ts-ignore
    //       navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN, {
    //         id: response?.id,
    //       });
    //     }
    //   },
    //   (error) => {
    //     dispatch(
    //       showToast({
    //         type: ErrorVariants.DANGER,
    //         message: Strings.SOMETHING_WENT_WRONG,
    //         canDisplay: true,
    //         responseStatus: 'error',
    //       })
    //     );
    //   }
    // );
  };

  const haveRequiredData =
    !isEmpty(inputs.title) && !isEmpty(inputs.description) && mediafile;

  return (
    <View
      style={[
        globalStyles.flex1,
        haveRequiredData && globalStyles.pB70,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <HeaderWithSteps
        headerText={isNewCampaign ? Strings.CAMPAIGN : Strings.REVIEW_CAMPAIGN}
        subHeaderText={Strings.CREATE_CAMPAIGN}
        currentStep={isNewCampaign ? 3 : 5}
        onGoBack={handleGoBack}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={100}
        enableAutomaticScroll={true}
      >
        <View style={[globalStyles.p16]}>
          <CreateCampaignDetails
            userName={firstName}
            inputs={inputs}
            setInputs={setInputs}
            onUploadImage={onUploadImagePress}
            mediafile={mediafile}
            onRemoveFile={() => setMediafile(null)}
            isNewCampaign={isNewCampaign}
            needCross={isNewCampaign}
            canEdit={isNewCampaign}
          />

          {!isNewCampaign &&
            campaignExtraDetails.map((item, index) => {
              return (
                <View key={index}>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold10,
                      globalStyles.letterSpaceOneAndtwoTenth,
                      globalStyles.mT24,
                      globalStyles.mB12,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {item.title}
                  </Text>

                  <View
                    style={[
                      globalStyles.pV20,
                      globalStyles.pH16,
                      globalStyles.borderRd12,
                      { backgroundColor: colors['lightTheme'].white },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].black },
                      ]}
                    >
                      {item.value}
                    </Text>
                  </View>
                </View>
              );
            })}
        </View>
      </KeyboardAwareScrollView>
      {haveRequiredData && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft16,
            globalStyles.posRight16,
            globalStyles.posBottom12,
          ]}
        >
          <GradientButton
            onPress={
              isNewCampaign ? onSelectProductPress : onCreateAndSendCampaign
            }
            text={
              isNewCampaign
                ? Strings.SELECT_PRODUCTS
                : Strings.CREATE_SEND_CAMPAIGN
            }
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={isNewCampaign ? false : isLoading}
          />
        </View>
      )}
    </View>
  );
};

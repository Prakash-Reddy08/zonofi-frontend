import { useRef, useState } from 'react';
import { View } from 'react-native';
import {
  CreateCampaignDetails,
  ErrorVariants,
  GradientButton,
  HeaderWithSteps,
  MediaFile,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  dispatch,
  getUserData,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BuyerToSellerStackNavProps } from '../../navigation';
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
  const { isNewCampaign } = route?.params;
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const useDetails = useAppSelector(getUserData);
  const { firstName } = useDetails || {};

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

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
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.SELECT_PRODUCT_SCREEN,
    });
  };

  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].background },
        ]}
      >
        <HeaderWithSteps
          headerText={Strings.CAMPAIGN}
          subHeaderText={Strings.CREATE_CAMPAIGN}
          currentStep={3}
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
            />
          </View>
        </KeyboardAwareScrollView>
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={onSelectProductPress}
          text={Strings.SELECT_PRODUCTS}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </>
  );
};

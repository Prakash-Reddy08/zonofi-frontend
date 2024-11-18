import { ScrollView, View } from 'react-native';
import {
  CreateCampaignDetails,
  Divider,
  ErrorVariants,
  GradientButton,
  MediaFile,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BuyerToSellerStackNavProps } from '../../navigation';
import {
  dispatch,
  getUserData,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { useState } from 'react';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const CreateCampaignScreen: React.FC<
  BuyerToSellerStackNavProps<'CreateCampaignScreen'>
> = ({ navigation }) => {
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pB80]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <TopHeader
            headerText={Strings.CAMPAIGN}
            onGoBack={handleGoBack}
            subHeaderText={Strings.CREATE_CAMPAIGN}
          />
          <Divider
            style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
          />
          <View style={[globalStyles.p16]}>
            <CreateCampaignDetails
              userName={firstName}
              inputs={inputs}
              setInputs={setInputs}
              onUploadImage={onUploadImagePress}
              mediafile={mediafile}
              onRemoveFile={() => setMediafile(null)}
            />
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          globalStyles.p16,
          globalStyles.flex1,
          globalStyles.justifyContentFlexEnd,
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

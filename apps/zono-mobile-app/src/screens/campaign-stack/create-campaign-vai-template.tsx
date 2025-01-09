import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  useAppSelector,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import {
  Text,
  colors,
  Strings,
  MediaFile,
  globalStyles,
  GradientButton,
  HeaderWithSteps,
  InputKeyboardType,
  CreateCampaignType,
  CampaignTrackingCTWA,
  CampaignStackNavProps,
  CampaignTemplateBuilder,
  TemplateComponentTypeEnum,
} from '@zonofi/zono-app';
import { valueRequired } from '@zonofi/common';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { template, templateType } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const onGoBack = () => {
    navigation.goBack();
  };

  const [bodyPartData, setBodyPartData] = useState<{
    type: string;
    text: string;
    format: string;
  }>({ type: '', text: '', format: '' });

  useEffect(() => {
    const bodyPart = template.components.find(
      (item) => item.type === TemplateComponentTypeEnum.body
    );

    if (bodyPart) {
      setBodyPartData({
        type: bodyPart?.type,
        text: bodyPart?.text,
        format: bodyPart?.format,
      });
    }
  }, [template]);

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);

  const [isEnabled, setIsEnabled] = useState(false);
  const [ctwaInfo, setCtwaInfo] = useState<{
    [key: string]: string;
  }>({
    facebookAd: '',
    postId: '',
  });
  const [errors, setErrors] = useState<{
    [key: string]: boolean;
  }>({
    facebookAd: true,
    postId: true,
  });

  const ctwaInputs = useMemo(
    () => [
      {
        key: 'facebookAd',
        label: `${Strings.FACEBOOK_AD_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
      {
        key: 'postId',
        label: `${Strings.POST_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
    ],
    []
  );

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

  const onUploadImagePress = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        if (media.size > 5000) {
          dispatch(
            showToast({
              type: ErrorVariants.DANGER,
              message: Strings.IMAGE_SIZE_ERROR,
              canDisplay: true,
              responseStatus: 'Error',
            })
          );
        } else {
          setMediafile({
            path: media.path,
            type: media.mime,
          });
        }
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

  const onCTWASwitch = () => setIsEnabled((prev) => !prev);

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  };

  const onHighlightedMessagePress = (key: string) => {
    console.log('key=--==--==-<>>>',key)
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={2}
        onGoBack={onGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={200}
        enableAutomaticScroll={true}
      >
        <View
          style={[globalStyles.pH16, globalStyles.pT14, globalStyles.pB100]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.letterSpaceOneAndtwoTenth,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.CAMPAIGN_DETAILS}
          </Text>

          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.lineHeight14,
              globalStyles.mT8,
              globalStyles.mB12,
              { color: colors['lightTheme'].darkGrey },
            ]}
          >
            {`${Strings.ACCEPTED_FILE} ${Strings.ADD_TEXT_IN_PLACEHOLDER}`}
          </Text>

          {/* Campaign details */}
          <CampaignTemplateBuilder
            mediafile={mediafile}
            onCrossPress={() => setMediafile(null)}
            onUploadImagePress={onUploadImagePress}
            bodyPart={bodyPartData}
            onMessagePartPress={onHighlightedMessagePress}
            templateType={templateType}
          />

          {/* Campaign ctwa */}
          <CampaignTrackingCTWA
            onCTWASwitch={onCTWASwitch}
            isEnabled={isEnabled}
            ctwaInputs={ctwaInputs}
            ctwaInfo={ctwaInfo}
            onCtwaInfoChangeText={(key, text) =>
              setCtwaInfo((prev) => ({
                ...prev,
                [key]: text,
              }))
            }
            onValidate={(key, isValid) => {
              if (isValid === errors[key]) {
                setErrors((prev) => ({
                  ...prev,
                  [key]: !isValid,
                }));
              }
            }}
          />

          {/* Campaign Type */}
          <CreateCampaignType
            campaignTypeData={campaignTypeData}
            onCampaignTypePress={onCampaignTypePress}
          />
        </View>
      </KeyboardAwareScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};

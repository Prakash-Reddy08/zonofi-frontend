import React, { useMemo, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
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
  Switch,
  Strings,
  MediaFile,
  globalStyles,
  DocumentView,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  UploadFileView,
  GradientButton,
  HeaderWithSteps,
  AnimatedTextInput,
  InputKeyboardType,
  CreateCampaignType,
  AnimatedTextInputRef,
  CampaignStackNavProps,
  CampaignCarouselSection,
  TemplateComponentTypeEnum,
  CampaignTemplateMessageBody,
} from '@zonofi/zono-app';
import { isEmpty, isNull } from 'lodash';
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
  const { template } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const [isEnabled, setIsEnabled] = useState(false);
  const onGoBack = () => {
    navigation.goBack();
  };

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);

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

  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const carouselPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.carousel
  );

  const onSwitchChange = () => setIsEnabled((prev) => !prev);
  const inputRef = useRef<AnimatedTextInputRef | null>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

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

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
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
          <View style={[globalStyles.borderRd12]}>
            <View
              style={[
                globalStyles.borderRd12,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View style={[globalStyles.p16]}>
                {!isNull(mediafile) && !isEmpty(mediafile) ? (
                  <View>
                    <DocumentView
                      item={mediafile}
                      onCrossPress={() => setMediafile(null)}
                      needViewComponent={false}
                      imageWidth={ACTUAL_WIDTH * 0.84}
                      imageHeight={ACTUAL_HEIGHT * 0.196}
                      resizeMode="cover"
                      needBorder={false}
                    />
                  </View>
                ) : (
                  <UploadFileView
                    onUploadFilePress={onUploadImagePress}
                    title={Strings.UPLOAD_IMAGE}
                  />
                )}
                <View style={[globalStyles.mT16]}>
                  {!!bodyPart && (
                    <CampaignTemplateMessageBody
                      text={bodyPart.text}
                      customStyles={{
                        regular: { ...globalStyles.ttHovesRegular16 },
                        highlight: { ...globalStyles.ttHovesRegular16 },
                      }}
                      needInstruction
                      onMessagePartPress={(key) => {
                        console.log('key pressed---<>>', key);
                      }}
                    />
                  )}
                  {!!carouselPart?.cards?.length && (
                    <CampaignCarouselSection cards={carouselPart.cards} />
                  )}
                </View>
              </View>
            </View>
          </View>

          {/* Campaign ctwa */}
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mT24,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.CTWA}
            </Text>

            <View
              style={[
                globalStyles.p16,
                globalStyles.borderRd12,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onSwitchChange}>
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {Strings.TRACK_CTWA}
                  </Text>
                  <Switch
                    value={isEnabled}
                    onValueChange={onSwitchChange}
                    defaultStyles={{
                      bgColor: colors['lightTheme'].snowColor,
                      headColor: colors['lightTheme'].dimGray,
                    }}
                    activeStyles={{
                      bgColor: colors['lightTheme'].limeGreen,
                      headColor: colors['lightTheme'].white,
                    }}
                    containerWidth={32}
                  />
                </View>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mT2,
                    isEnabled && globalStyles.mB20,
                    {
                      color: colors['lightTheme'].darkGrey,
                      maxWidth: ACTUAL_WIDTH * 0.7,
                    },
                  ]}
                >
                  {Strings.DISPLAY_PRODUCTS_PRICE}
                </Text>
              </TouchableOpacity>
              {isEnabled &&
                ctwaInputs.map((item, index) => (
                  <AnimatedTextInput
                    key={item.key}
                    ref={inputRef}
                    value={ctwaInfo[item.key]}
                    label={` ${item.label} `}
                    onChangeText={(text) => {
                      setCtwaInfo((prev) => ({
                        ...prev,
                        [item.key]: text,
                      }));
                    }}
                    onValidate={(isValid) => {
                      if (isValid === errors[item.key]) {
                        setErrors((prev) => ({
                          ...prev,
                          [item.key]: !isValid,
                        }));
                      }
                    }}
                    textInputheight={47}
                    containerStyle={[
                      globalStyles.width100,
                      globalStyles.alignSelfCenter,
                      globalStyles.height47,
                      index !== ctwaInputs.length - 1 && globalStyles.mB20,
                    ]}
                    keyboardType={item.keyboardType}
                    displayError={true}
                    validationRules={item.validationRules}
                    labelText={globalStyles.ttHovesMedium14.fontFamily}
                    bordercolor={colors['lightTheme'].textSecondary}
                    labeltextColor={colors['lightTheme'].textSecondary}
                    textFontStyle={globalStyles.ttHovesMedium16}
                    displayErrorTop={globalStyles.mT2}
                    errorTextStyle={[
                      globalStyles.ttHovesMedium12,
                      globalStyles.textAlignLeft,
                      { color: colors['lightTheme'].danger },
                    ]}
                  />
                ))}
            </View>
          </View>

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

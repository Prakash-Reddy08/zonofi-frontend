import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  useAppSelector,
  getCurrentChannel,
  getBodyPartKeysData,
  updateTemplateCampaignData,
} from '@zonofi/seller-rtk-store';
import {
  Text,
  colors,
  Strings,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  GradientButton,
  HeaderWithSteps,
  useGetHeaderText,
  AnimatedTextInput,
  InputKeyboardType,
  CreateCampaignType,
  AnimatedTextInputRef,
  CampaignTrackingCTWA,
  CampaignStackNavProps,
  CampaignTemplateBuilder,
  TemplateComponentTypeEnum,
  CampaignHighlightOptionModal,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import { valueRequired } from '@zonofi/common';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

const highlightedMessageOptions = [
  {
    id: 0,
    value: 'customer_contact_name',
    label: 'Customer Contact Name',
  },
  {
    id: 1,
    value: 'customer_firm_name',
    label: 'Customer Firm Name',
  },
  {
    id: 2,
    value: 'seller_firm_name',
    label: 'Seller Firm Name',
  },
  {
    id: 3,
    value: 'seller_waba_number',
    label: 'Seller Waba Number',
  },
  {
    id: 4,
    value: 'seller_waba_number_wa.me_link',
    label: 'Seller Waba Number Wa.me Link',
  },
  {
    id: 5,
    value: 'custom_message',
    label: 'Custom Message',
  },
];

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { template, templateType } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const bodyPartKeysData = useAppSelector(getBodyPartKeysData);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const inputRef = useRef<AnimatedTextInputRef>(null);

  const subHeaderText = useGetHeaderText().subHeaderText;

  const onGoBack = () => {
    navigation.goBack();
  };
  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const [states, setStates] = useState<{
    highlightedOptionsModal: boolean;
    selectedHighlightedKey: string;
    mediafile: { path: string; type: string } | null;
    isEnabled: boolean;
    customMessageModal: boolean;
  }>({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    mediafile: null,
    isEnabled: false,
    customMessageModal: false,
  });

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (e) => {}
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () =>
        setStates((prevState) => ({
          ...prevState,
          customMessageModal: false,
        }))
    );

    // Cleanup listeners on unmount
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      dispatch(updateTemplateCampaignData({}));
    };
  }, []);

  useEffect(() => {
    if (bodyPart?.text) {
      const regex = /\*\{\{(\d+)\}\}\*/g;
      let match;
      const placeholdersArray = [];

      while ((match = regex.exec(bodyPart.text)) !== null) {
        placeholdersArray.push({
          key: `{{${match[1]}}}`,
          label: '',
          value: '',
        });
      }
      dispatch(
        updateTemplateCampaignData({
          bodyPartKeysData: placeholdersArray,
        })
      );
    }
  }, [bodyPart]);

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

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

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
        setStates((prevState) => ({
          ...prevState,
          mediafile: {
            path: media.path,
            type: media.mime,
          },
        }));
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

  const onCTWASwitch = () =>
    setStates((prevState) => ({
      ...prevState,
      isEnabled: !states.isEnabled,
    }));

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  };

  const onHighlightedMessagePress = (key: string) => {
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: true,
      selectedHighlightedKey: key,
    }));
  };

  const closeModal = () => {
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: false,
    }));
  };

  const onHighlightedDataUpdate = (item: {
    id: number;
    value: string;
    label: string;
  }) => {
    const updatedBodyPartKeysData = bodyPartKeysData?.map((bodyPart) =>
      bodyPart.key === states.selectedHighlightedKey
        ? { ...bodyPart, label: item.value, value: item.label }
        : bodyPart
    );
    dispatch(
      updateTemplateCampaignData({
        bodyPartKeysData: updatedBodyPartKeysData,
      })
    );

    const updatedHighlightedMessageData = highlightedMessageOptions.filter(
      (data) =>
        !updatedBodyPartKeysData.some(
          (bodyPart) => bodyPart.label === data.value
        )
    );
    setHighlightedMessageData(updatedHighlightedMessageData);
    closeModal();
    if (item.value === 'custom_message') {
      setStates((prevState) => ({
        ...prevState,
        highlightedOptionsModal: false,
        customMessageModal: true,
      }));
    }
  };

  const onCustomMessageChange = (text: string) => {
    if (text) {
      const updatedData = bodyPartKeysData?.map((item) => {
        if (item.label === 'custom_message') {
          return { ...item, value: text };
        }
        return item;
      });
      dispatch(
        updateTemplateCampaignData({
          bodyPartKeysData: updatedData,
        })
      );
    }
  };

  const onContinuePress = () => {
    const selectedCampaignType = campaignTypeData.find(
      (item) => item.selected
    )?.value;

    dispatch(
      updateTemplateCampaignData({
        bodyPartKeysData,
        ctwaInfo,
        mediafile: states.mediafile,
        campaignType: selectedCampaignType,
      })
    );
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN);
  };

  const isContinueButtonDisabled = useMemo(() => {
    const hasEmptyBodyPartValues = bodyPartKeysData?.some((part) =>
      isEmpty(part.value)
    );
    const hasEmptyCtwaInfo = states.isEnabled
      ? isEmpty(ctwaInfo.facebookAd) || isEmpty(ctwaInfo.postId)
      : false;
    return !states.mediafile || hasEmptyBodyPartValues || hasEmptyCtwaInfo;
  }, [states.mediafile, bodyPartKeysData, states.isEnabled, ctwaInfo]);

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
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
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
            mediafile={states.mediafile}
            onCrossPress={() =>
              setStates((prevState) => ({
                ...prevState,
                mediafile: null,
              }))
            }
            onUploadImagePress={onUploadImagePress}
            bodyPart={bodyPart}
            onMessagePartPress={onHighlightedMessagePress}
            templateType={templateType}
          />

          {/* Campaign ctwa */}
          <CampaignTrackingCTWA
            onCTWASwitch={onCTWASwitch}
            isEnabled={states.isEnabled}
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
      {states.customMessageModal && (
        <View style={[globalStyles.posAbsolute, globalStyles.posBottom0]}>
          <View
            style={[
              globalStyles.p20,
              {
                backgroundColor: colors['lightTheme'].white,
                width: ACTUAL_WIDTH,
              },
            ]}
          >
            <AnimatedTextInput
              ref={inputRef}
              value={''}
              label={` Custom Message * `}
              onChangeText={onCustomMessageChange}
              prefix={states.selectedHighlightedKey}
              textInputheight={50}
              containerStyle={[
                globalStyles.width100,
                globalStyles.alignSelfCenter,
                globalStyles.height50,
              ]}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              onSubmitEditing={() =>
                setStates((prevState) => ({
                  ...prevState,
                  customMessageModal: true,
                }))
              }
              autofocus={true}
            />
          </View>
        </View>
      )}
      {!states.customMessageModal && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft16,
            globalStyles.posRight16,
            globalStyles.posBottom12,
          ]}
        >
          <GradientButton
            onPress={onContinuePress}
            text={Strings.CONTINUE}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={isContinueButtonDisabled}
            isLoading={false}
          />
        </View>
      )}

      <CampaignHighlightOptionModal
        highlightedMessageOptionData={highlightedMessageData}
        onHighlightedOptionUpdate={onHighlightedDataUpdate}
        modalVisible={states.highlightedOptionsModal}
        onRequestClose={closeModal}
      />
    </View>
  );
};

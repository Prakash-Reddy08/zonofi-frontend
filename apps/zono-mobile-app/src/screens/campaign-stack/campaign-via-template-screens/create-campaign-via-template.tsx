import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  useAppSelector,
  getTemplateData,
  getCurrentChannel,
  getBodyPartKeysData,
  getTemplateCampaignType,
  updateTemplateCampaignData,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  GradientButton,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignNameCard,
  TemplateTypeEnum,
  InputKeyboardType,
  CustomMessageCard,
  CreateCampaignType,
  AnimatedTextInputRef,
  CampaignTrackingCTWA,
  CampaignStackNavProps,
  CampaignTemplateBuilder,
  TemplateComponentTypeEnum,
  CampaignHighlightOptionModal,
} from '@zonofi/zono-app';
import { isEmpty, upperCase } from 'lodash';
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
    value: 'custom_message',
    label: 'Custom Message',
  },
  {
    id: 1,
    value: 'customer_contact_name',
    label: 'Customer Contact Name',
  },
  {
    id: 2,
    value: 'customer_firm_name',
    label: 'Customer Firm Name',
  },
  {
    id: 3,
    value: 'seller_firm_name',
    label: 'Seller Firm Name',
  },
  {
    id: 4,
    value: 'seller_waba_number',
    label: 'Seller Waba Number',
  },
  {
    id: 5,
    value: 'seller_waba_number_wa.me_link',
    label: 'Seller Waba Number Wa.me Link',
  },
];

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const template = useAppSelector(getTemplateData);
  const bodyPartKeysData = useAppSelector(getBodyPartKeysData);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const customInputRef = useRef<AnimatedTextInputRef>(null);
  const textInputRef = useRef<TextInput>(null);
  const templateType = useAppSelector(getTemplateCampaignType);

  const subHeaderText = useGetHeaderText().subHeaderText;

  const onGoBack = () => {
    navigation.goBack();
  };
  const bodyPart =
    template?.components.find(
      (item) => item.type === TemplateComponentTypeEnum.body
    ) || undefined;

  const [states, setStates] = useState<{
    highlightedOptionsModal: boolean;
    selectedHighlightedKey: string;
    mediafile: { path: string; type: string } | null;
    isEnabled: boolean;
    customMessageModal: boolean;
    campaignName: string;
    isKeyboardShow: boolean;
  }>({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    mediafile: null,
    isEnabled: false,
    customMessageModal: false,
    campaignName: '',
    isKeyboardShow: false,
  });

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (e) => {
        setStates((prevState) => ({
          ...prevState,
          isKeyboardShow: true,
        }));
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () =>
        setStates((prevState) => ({
          ...prevState,
          customMessageModal: false,
          isKeyboardShow: false,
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
      const regex = /\*?\{\{(\d+)\}\}\*?/g;
      let match;
      const placeholdersArray = [];

      while ((match = regex.exec(bodyPart.text)) !== null) {
        const placeholder = match[0].replace(/\*/g, '');
        placeholdersArray.push({
          key: placeholder,
          label: '',
          value: '',
        });
      }

      placeholdersArray.sort((a, b) => {
        const matchA = a.key.match(/\d+/);
        const matchB = b.key.match(/\d+/);

        const numA = matchA ? parseInt(matchA[0], 10) : 0;
        const numB = matchB ? parseInt(matchB[0], 10) : 0;
        return numA - numB;
      });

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
        campaignName: states.campaignName,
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

    const shouldCheckMediafile = templateType === TemplateTypeEnum.ONE_FORM;

    return (
      !states.campaignName ||
      (shouldCheckMediafile && !states.mediafile) ||
      hasEmptyBodyPartValues ||
      hasEmptyCtwaInfo ||
      states.campaignName.length < 3
    );
  }, [
    states.campaignName,
    states.mediafile,
    bodyPartKeysData,
    states.isEnabled,
    ctwaInfo,
    templateType,
  ]);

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
        extraScrollHeight={states.isEnabled ? 200 : 5}
        enableAutomaticScroll={true}
      >
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pT14,
            !states.isKeyboardShow && globalStyles.pB80,
          ]}
        >
          {/* Campaign Name */}
          <CampaignNameCard
            title={`${upperCase(Strings.CAMPAIGN_NAME)}*`}
            inputRef={textInputRef}
            value={states.campaignName}
            placeholderName={Strings.CAMPAIGN_NAME}
            onChangeText={(text) =>
              setStates((prevState) => ({
                ...prevState,
                campaignName: text,
              }))
            }
            showError={
              states.campaignName.length >= 1 && states.campaignName.length < 3
            }
            errorMessage={Strings.CAMPAIGN_NAME_ERROR}
          />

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
          <CustomMessageCard
            inputRef={customInputRef}
            value={''}
            label={` Custom Message * `}
            onChangeText={onCustomMessageChange}
            prefix={states.selectedHighlightedKey}
            onSubmitEditing={() =>
              setStates((prevState) => ({
                ...prevState,
                customMessageModal: true,
              }))
            }
          />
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

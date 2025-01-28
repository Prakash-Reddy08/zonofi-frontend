import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  useAppSelector,
  getCurrentChannel,
  getTemplateCampaignType,
  updateTemplateCampaignData,
  updateTemplateCampaignType,
  TemplateComponent,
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
  highlightedMessageOptions,
  CampaignHighlightOptionModal,
  useFetchCampaignDetails,
  useBodyPartKeys,
  useTemplateBody,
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

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.campaignId ?? '';
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const customInputRef = useRef<AnimatedTextInputRef>(null);
  const textInputRef = useRef<TextInput>(null);
  const templateType = useAppSelector(getTemplateCampaignType);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const onGoBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    return () => {
      dispatch(updateTemplateCampaignData({}));
    };
  });

  const { campaignDetails } = useFetchCampaignDetails(campaignId);
  const { templateBodyPart } = useTemplateBody(campaignDetails);
  const bodyPartKeysData = useBodyPartKeys({
    bodyPartText: templateBodyPart as TemplateComponent,
    isEdit: !!campaignId,
  });

  const [uiStates, setUiStates] = useState<{
    highlightedOptionsModal: boolean;
    selectedHighlightedKey: string;
    isEnabled: boolean;
    customMessageModal: boolean;
    isKeyboardShow: boolean;
  }>({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    isEnabled: false,
    customMessageModal: false,
    isKeyboardShow: false,
  });

  const [campaignStates, setCampaignStates] = useState<{
    campaignName: string;
    mediafile: { path: string; type: string } | null;
  }>({
    campaignName: '',
    mediafile: null,
  });

  const [ctwaInfo, setCtwaInfo] = useState<{
    [key: string]: string;
  }>({
    adId: '',
    postId: '',
  });

  const [errors, setErrors] = useState<{
    [key: string]: boolean;
  }>({
    adId: true,
    postId: true,
  });

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

  const ctwaInputs = useMemo(
    () => [
      {
        key: 'adId',
        label: `${Strings.AD_ID} *`,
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

  useEffect(() => {
    if (campaignDetails) {
      const {
        campaignName = '',
        productView = '',
        type = '',
        adId = '',
        postId = '',
        source = '',
      } = campaignDetails;

      setCampaignStates((prevState) => ({
        ...prevState,
        campaignName: campaignName,
        mediafile: source ? { path: source, type: 'image' } : null,
      }));

      // Update the ctwa info states
      setCtwaInfo((prevState) => ({
        ...prevState,
        adId: adId,
        postId: postId,
      }));

      setCampaignTypeData((prevState) =>
        prevState.map((item) =>
          item.value === type.toLowerCase()
            ? { ...item, selected: true }
            : { ...item, selected: false }
        )
      );

      const templateType =
        productView === 'GALLERY'
          ? TemplateTypeEnum.CAROUSAL
          : TemplateTypeEnum.ONE_FORM;

      dispatch(updateTemplateCampaignType(templateType));
      const updatedHighlightedMessageData = highlightedMessageOptions.filter(
        (data) =>
          !bodyPartKeysData.some((bodyPart) => bodyPart.label === data.value)
      );
      setHighlightedMessageData(updatedHighlightedMessageData);
    }
  }, [campaignDetails]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (e) => {
        setUiStates((prevState) => ({
          ...prevState,
          isKeyboardShow: true,
        }));
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () =>
        setUiStates((prevState) => ({
          ...prevState,
          customMessageModal: false,
          isKeyboardShow: false,
        }))
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      dispatch(updateTemplateCampaignData({}));
    };
  }, []);

  const onUploadImagePress = () => {
    Keyboard.dismiss();
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        setCampaignStates((prevState) => ({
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
    setUiStates((prevState) => ({
      ...prevState,
      isEnabled: !uiStates.isEnabled,
    }));

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  };

  const onHighlightedMessagePress = (key: string) => {
    Keyboard.dismiss();
    setUiStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: true,
      selectedHighlightedKey: key,
      customMessageModal: false,
    }));
  };

  const closeModal = () => {
    setUiStates((prevState) => ({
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
      bodyPart.key === uiStates.selectedHighlightedKey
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
      setUiStates((prevState) => ({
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
        mediafile: campaignStates.mediafile,
        campaignType: selectedCampaignType,
        campaignName: campaignStates.campaignName,
      })
    );
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN);
  };

  const isContinueButtonDisabled = useMemo(() => {
    const hasEmptyBodyPartValues = bodyPartKeysData?.some((part) =>
      isEmpty(part.value)
    );
    const hasEmptyCtwaInfo = uiStates.isEnabled
      ? isEmpty(ctwaInfo.adId) || isEmpty(ctwaInfo.postId)
      : false;

    const shouldCheckMediafile = templateType === TemplateTypeEnum.ONE_FORM;

    return (
      !campaignStates.campaignName ||
      (shouldCheckMediafile && !campaignStates.mediafile) ||
      hasEmptyBodyPartValues ||
      hasEmptyCtwaInfo ||
      campaignStates.campaignName.length < 3
    );
  }, [
    campaignStates.campaignName,
    campaignStates.mediafile,
    bodyPartKeysData,
    uiStates.isEnabled,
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
        extraScrollHeight={uiStates.isEnabled ? 200 : 5}
        enableAutomaticScroll={true}
      >
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pT14,
            !uiStates.isKeyboardShow && globalStyles.pB80,
          ]}
        >
          {/* Campaign Name */}
          <CampaignNameCard
            title={`${upperCase(Strings.CAMPAIGN_NAME)}*`}
            inputRef={textInputRef}
            value={campaignStates.campaignName}
            placeholderName={Strings.CAMPAIGN_NAME}
            onChangeText={(text) =>
              setCampaignStates((prevState) => ({
                ...prevState,
                campaignName: text,
              }))
            }
            showError={
              campaignStates.campaignName.length >= 1 &&
              campaignStates.campaignName.length < 3
            }
            errorMessage={Strings.CAMPAIGN_NAME_ERROR}
          />

          {/* Campaign details */}
          <CampaignTemplateBuilder
            mediafile={campaignStates.mediafile}
            onCrossPress={() =>
              setCampaignStates((prevState) => ({
                ...prevState,
                mediafile: null,
              }))
            }
            onUploadImagePress={onUploadImagePress}
            bodyPart={templateBodyPart}
            onMessagePartPress={onHighlightedMessagePress}
          />

          {/* Campaign ctwa */}
          <CampaignTrackingCTWA
            onCTWASwitch={onCTWASwitch}
            isEnabled={uiStates.isEnabled}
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
      {uiStates.customMessageModal && (
        <View style={[globalStyles.posAbsolute, globalStyles.posBottom0]}>
          <CustomMessageCard
            inputRef={customInputRef}
            value={''}
            label={` Custom Message * `}
            onChangeText={onCustomMessageChange}
            prefix={uiStates.selectedHighlightedKey}
            onSubmitEditing={() =>
              setUiStates((prevState) => ({
                ...prevState,
                customMessageModal: true,
              }))
            }
          />
        </View>
      )}
      {!uiStates.customMessageModal && (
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
        modalVisible={uiStates.highlightedOptionsModal}
        onRequestClose={closeModal}
      />
    </View>
  );
};

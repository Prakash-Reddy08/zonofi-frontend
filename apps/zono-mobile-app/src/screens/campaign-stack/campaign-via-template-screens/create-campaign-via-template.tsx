import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  TextInput,
  View,
  KeyboardAvoidingView,
} from 'react-native';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  TemplateComponent,
  updateTemplateCampaignData,
  updateTemplateData,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  globalStyles,
  useCTWAState,
  ZONOAPPROUTES,
  GradientButton,
  HeaderWithSteps,
  useBodyPartKeys,
  useCampaignType,
  useTemplateBody,
  CampaignNameCard,
  useGetHeaderText,
  CustomMessageCard,
  useCampaignStates,
  CreateCampaignType,
  AnimatedTextInputRef,
  CampaignTrackingCTWA,
  CampaignStackNavProps,
  useUploadCampaignImage,
  useContinueButtonState,
  CampaignTemplateBuilder,
  useFetchCampaignDetails,
  highlightedMessageOptions,
  CampaignHighlightOptionModal,
  ScreenWrapper,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { isIos } from '@zonofi/common';

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const customInputRef = useRef<AnimatedTextInputRef>(null);
  const textInputRef = useRef<TextInput>(null);
  const subHeaderText = useGetHeaderText().subHeaderText;

  const [showLoader, setShowLoader] = useState(isEdit);

  const onGoBack = useCallback(() => {
    dispatch(updateTemplateCampaignData({}));
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
    return true;
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onGoBack,
      );

      return () => backHandler.remove();
    }, [onGoBack]),
  );

  const { campaignDetails } = useFetchCampaignDetails(campaignId);
  const { template, templateBodyPart } = useTemplateBody(campaignDetails);

  const bodyPartKeysData = useBodyPartKeys({
    bodyPartText: templateBodyPart as TemplateComponent,
    isEdit: !!campaignId,
  });

  const {
    ctwaInfo,
    setCtwaInfo,
    errors,
    setErrors,
    ctwaInputs,
    isEnabled,
    onCTWASwitch,
  } = useCTWAState(campaignDetails);

  const { campaignTypeData, onCampaignTypePress } =
    useCampaignType(campaignDetails);

  const { mediaFile, setMediaFile, onUploadImagePress } =
    useUploadCampaignImage(campaignDetails);

  const {
    states,
    setStates,
    campaignName,
    setCampaignName,
    closeModal,
    highlightedMessageData,
    setHighlightedMessageData,
    onHighlightedMessagePress,
  } = useCampaignStates(campaignDetails);

  const isContinueButtonDisabled = useContinueButtonState({
    campaignName,
    mediaFile,
    bodyPartKeysData,
    ctwaInfo,
    isCTWAEnabled: isEnabled,
  });

  useEffect(() => {
    const updatedHighlightedMessageData = highlightedMessageOptions.filter(
      (data) =>
        !bodyPartKeysData.some((templateBodyPart) => {
          const ignoreEmptyCustom =
            templateBodyPart.value === 'custom_message' &&
            templateBodyPart.label === '';
          return !ignoreEmptyCustom && templateBodyPart.value === data.label;
        }),
    );

    setHighlightedMessageData(updatedHighlightedMessageData);
  }, [bodyPartKeysData]);

  const onHighlightedDataUpdate = (item: {
    id: number;
    value: string;
    label: string;
  }) => {
    const updatedBodyPartKeysData = bodyPartKeysData?.map((templateBodyPart) =>
      templateBodyPart.key === states.selectedHighlightedKey
        ? { ...templateBodyPart, label: item.value, value: item.label }
        : templateBodyPart,
    );
    dispatch(
      updateTemplateCampaignData({
        bodyPartKeysData: updatedBodyPartKeysData,
      }),
    );
    closeModal();

    if (item.label === 'custom_message') {
      setTimeout(
        () => {
          setStates((prevState) => ({
            ...prevState,
            highlightedOptionsModal: false,
            customMessageModal: true,
          }));
        },
        isIos() ? 500 : 0,
      );
    }
  };

  const onCustomMessageChange = (text: string) => {
    if (text) {
      const updatedData = bodyPartKeysData?.map((item) => {
        if (item.value === 'custom_message') {
          return { ...item, label: text };
        }
        return item;
      });
      dispatch(
        updateTemplateCampaignData({
          bodyPartKeysData: updatedData,
        }),
      );
    }
  };

  const onContinuePress = () => {
    const selectedCampaignType = campaignTypeData.find(
      (item) => item.selected,
    )?.value;

    dispatch(
      updateTemplateCampaignData({
        bodyPartKeysData,
        ctwaInfo,
        mediafile: mediaFile,
        campaignType: selectedCampaignType,
        campaignName,
      }),
    );
    if (isEdit) {
      dispatch(updateTemplateData(JSON.parse(template as string)));
    }

    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN,
      params: { campaignId, isEdit },
    });
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowLoader(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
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
        extraScrollHeight={isEnabled ? 200 : 5}
        enableAutomaticScroll={true}
      >
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pV14,
            !states.isKeyboardShow && globalStyles.pB100,
          ]}
        >
          {/* Campaign Name */}
          <CampaignNameCard
            title={`${upperCase(Strings.CAMPAIGN_NAME)}*`}
            inputRef={textInputRef}
            value={campaignName}
            placeholderName={Strings.CAMPAIGN_NAME}
            onChangeText={(text) => setCampaignName(text)}
            showError={campaignName.length >= 1 && campaignName.length < 3}
            errorMessage={Strings.CAMPAIGN_NAME_ERROR}
            showLoader={showLoader}
          />

          {/* Campaign details */}
          <CampaignTemplateBuilder
            mediafile={mediaFile}
            onCrossPress={() => setMediaFile(null)}
            onUploadImagePress={onUploadImagePress}
            bodyPart={templateBodyPart}
            onMessagePartPress={onHighlightedMessagePress}
            showLoader={showLoader}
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
            showLoader={showLoader}
          />

          {/* Campaign Type */}
          <CreateCampaignType
            campaignTypeData={campaignTypeData}
            onCampaignTypePress={onCampaignTypePress}
          />
        </View>
      </KeyboardAwareScrollView>

      {states.customMessageModal && (
        <KeyboardAvoidingView
          style={{ justifyContent: 'flex-end' }}
          behavior={isIos() ? 'padding' : 'height'}
          keyboardVerticalOffset={60}
        >
          <CustomMessageCard
            inputRef={customInputRef}
            value={''}
            label={` Custom Message * `}
            onChangeText={onCustomMessageChange}
            prefix={states.selectedHighlightedKey}
            onSubmitEditing={() => {
              setStates((prevState) => ({
                ...prevState,
                customMessageModal: false,
              }));
            }}
          />
        </KeyboardAvoidingView>
      )}

      {!states.customMessageModal && !states.isKeyboardShow && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft16,
            globalStyles.posRight16,
            isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          ]}
        >
          <GradientButton
            onPress={onContinuePress}
            text={Strings.CONTINUE}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={isContinueButtonDisabled || showLoader}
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
    </ScreenWrapper>
  );
};

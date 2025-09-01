import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BackHandler, View, KeyboardAvoidingView } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  TemplateComponent,
  updateTemplateCampaignData,
  updateTemplateData,
  getTemplateData,
  getTemplateCampaignType,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  globalStyles,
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
  AnimatedTextInputRef,
  CampaignStackNavProps,
  useUploadCampaignImage,
  useContinueButtonState,
  CampaignTemplateBuilder,
  useFetchCampaignDetails,
  highlightedMessageOptions,
  CampaignHighlightOptionModal,
  ScreenWrapper,
  CampaignMediaHeader,
  TemplateTypeEnum,
  TemplateComponentTypeEnum,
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
  const textInputRef = useRef<AnimatedTextInputRef>(null);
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
  const templateData = useAppSelector(getTemplateData);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);

  const bodyPartKeysData = useBodyPartKeys({
    bodyPartText: templateBodyPart as TemplateComponent,
    isEdit: !!campaignId,
  });

  const showImageForTemplate = useMemo(() => {
    return (
      templateData?.components?.some(
        (item) =>
          upperCase(item.type) === TemplateComponentTypeEnum.header &&
          upperCase(item.format) === TemplateComponentTypeEnum.image,
      ) ?? false
    );
  }, [templateData]);

  const { campaignTypeData } = useCampaignType(campaignDetails);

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
        isIos() ? 300 : 0,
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

    // dispatch(
    //   updateTemplateCampaignData({
    //     bodyPartKeysData,
    //     mediafile: mediaFile,
    //     campaignType: selectedCampaignType,
    //     campaignName,
    //   }),
    // );
    // if (isEdit) {
    //   dispatch(updateTemplateData(JSON.parse(template)));
    // }

    // //@ts-ignore
    // navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
    //   screen: ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN,
    //   params: { campaignId, isEdit },
    // });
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
        enableAutomaticScroll={true}
      >
        <View style={[globalStyles.pH16, globalStyles.pT14]}>
          {/* Campaign Name */}
          <CampaignNameCard
            title={`${upperCase(Strings.CAMPAIGN_NAME)}*`}
            inputRef={textInputRef}
            value={campaignName}
            placeholderName={`${Strings.CAMPAIGN_NAME}*`}
            onChangeText={(text) => setCampaignName(text)}
            showError={campaignName.length >= 1 && campaignName.length < 3}
            errorMessage={Strings.CAMPAIGN_NAME_ERROR}
            showLoader={showLoader}
          />

          {showImageForTemplate &&
            templateCampaignType === TemplateTypeEnum.ONE_FORM && (
              <CampaignMediaHeader
                mediaFile={mediaFile}
                onCrossPress={() => setMediaFile(null)}
                onUploadImagePress={onUploadImagePress}
              />
            )}
        </View>
        <View
          style={[
            globalStyles.pH16,
            !states.isKeyboardShow && globalStyles.pB100,
          ]}
        >
          {/* Campaign details */}
          <CampaignTemplateBuilder
            bodyPart={templateBodyPart}
            onMessagePartPress={onHighlightedMessagePress}
            showLoader={showLoader}
          />
        </View>
      </KeyboardAwareScrollView>

      {states.customMessageModal && (
        <KeyboardAvoidingView
          style={[globalStyles.justifyContentFlexEnd]}
          behavior={isIos() ? 'padding' : 'height'}
          keyboardVerticalOffset={60}
        >
          <CustomMessageCard
            inputRef={customInputRef}
            value={''}
            label={` ${Strings.CUSTOM_MESSAGE}* `}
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

      {!states.customMessageModal &&
        !states.isKeyboardShow &&
        !isContinueButtonDisabled && (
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
              disabled={showLoader}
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

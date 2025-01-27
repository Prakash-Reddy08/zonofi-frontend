import React, { useRef } from 'react';
import { TextInput, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getTemplateData,
  getCurrentChannel,
  getTemplateCampaignType,
  updateTemplateCampaignData,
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
  TemplateComponentTypeEnum,
  CampaignHighlightOptionModal,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.campaignId ?? '';
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const template = useAppSelector(getTemplateData);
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

  const { campaignDetails } = useFetchCampaignDetails(campaignId);
  const bodyPartKeysData = useBodyPartKeys(bodyPart?.text ?? '');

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
    closeModal,
    highlightedMessageData,
    setHighlightedMessageData,
    onHighlightedMessagePress,
  } = useCampaignStates(campaignDetails);

  const isContinueButtonDisabled = useContinueButtonState({
    campaignName: states.campaignName,
    mediaFile,
    bodyPartKeysData,
    ctwaInfo,
    isCTWAEnabled: isEnabled,
    templateType,
  });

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
        mediafile: mediaFile,
        campaignType: selectedCampaignType,
        campaignName: states.campaignName,
      })
    );
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN);
  };

  console.log('campaignDetails-=-=-=-=--<>>>', campaignDetails);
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
        extraScrollHeight={isEnabled ? 200 : 5}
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
            mediafile={mediaFile}
            onCrossPress={() => setMediaFile(null)}
            onUploadImagePress={onUploadImagePress}
            bodyPart={bodyPart}
            onMessagePartPress={onHighlightedMessagePress}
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

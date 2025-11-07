import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BackHandler, View, Keyboard, Platform } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  TemplateComponent,
  updateTemplateCampaignData,
  getTemplateData,
  getTemplateCampaignType,
  updateCampaignScheduleDetails,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  globalStyles,
  GradientButton,
  HeaderWithSteps,
  useBodyPartKeys,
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
  useCreateCampaignApi,
  CampaignAllScheduleSection,
  useCampaignReviewAndPublish,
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

  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [skeletonLoader, setSkeletonLoader] = useState(isEdit);

  const onGoBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
    return true;
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onGoBack
      );

      return () => backHandler.remove();
    }, [onGoBack])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateTemplateCampaignData({}));
        dispatch(updateCampaignScheduleDetails(undefined));
      };
    }, [onGoBack])
  );

  const { campaignDetails } = useFetchCampaignDetails(campaignId);
  const { templateBodyPart } = useTemplateBody(campaignDetails);
  const templateData = useAppSelector(getTemplateData);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);

  const bodyPartKeysData = useBodyPartKeys({
    bodyPartText: templateBodyPart as TemplateComponent,
    isEdit: !!campaignId,
  });

  const showImageForTemplate = useMemo(() => {
    if (templateData?.components) {
      return (
        templateData?.components?.some(
          (item) =>
            upperCase(item.type) === TemplateComponentTypeEnum.header &&
            upperCase(item.format) === TemplateComponentTypeEnum.image
        ) ?? false
      );
    } else if (campaignDetails?.template) {
      return (
        campaignDetails?.template?.components?.some(
          (item) =>
            upperCase(item.type) === TemplateComponentTypeEnum.header &&
            upperCase(item.format) === TemplateComponentTypeEnum.image
        ) ?? false
      );
    }
  }, [templateData, campaignDetails?.template]);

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
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    const updatedHighlightedMessageData = highlightedMessageOptions.filter(
      (data) => {
        if (data.label === 'custom_message') {
          return true;
        }

        return !bodyPartKeysData.some((templateBodyPart) => {
          return templateBodyPart.value === data.label;
        });
      }
    );
    setHighlightedMessageData(updatedHighlightedMessageData);
  }, [bodyPartKeysData, highlightedMessageOptions]);

  const onHighlightedDataUpdate = (item: {
    id: number;
    value: string;
    label: string;
  }) => {
    const updatedBodyPartKeysData = bodyPartKeysData?.map((templateBodyPart) =>
      templateBodyPart.key === states.selectedHighlightedKey
        ? { ...templateBodyPart, label: item.value, value: item.label }
        : templateBodyPart
    );
    dispatch(
      updateTemplateCampaignData({
        bodyPartKeysData: updatedBodyPartKeysData,
      })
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
        isIos() ? 300 : 0
      );
    }
  };

  const onCustomMessageChange = (text: string) => {
    if (text) {
      const updatedData = bodyPartKeysData?.map((item) => {
        if (
          item.value === 'custom_message' &&
          item.key === states.selectedHighlightedKey
        ) {
          return { ...item, label: text };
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

  const { createLoadingState, onCreateCampaignPress } = useCreateCampaignApi({
    campaignName,
    mediaFile,
    isEdit,
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSkeletonLoader(false);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (isEdit && campaignDetails?.schedule) {
      dispatch(updateCampaignScheduleDetails(campaignDetails?.schedule));
    }
  }, [isEdit, campaignDetails]);

  const {
    campaignScheduleType,
    startDate,
    endDate,
    scheduleTime,
    repeatCount,
    recurrenceType,
    recurrenceDaysByWeek,
    monthlyRecurrenceDayType,
    monthlyRecurrenceState,
    monthlyRecurrenceInput,
    isPublishEnabled,
  } = useCampaignReviewAndPublish({ campaignId, isEdit });

  const onSaveCampaignPress = () => {};

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
        currentStep={2}
        hideSteps={isEdit}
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
            showLoader={skeletonLoader}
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
            !states.isKeyboardShow && !isEdit && globalStyles.pB100,
          ]}
        >
          {/* Campaign details */}
          <CampaignTemplateBuilder
            bodyPart={templateBodyPart}
            onMessagePartPress={onHighlightedMessagePress}
            showLoader={skeletonLoader}
          />
        </View>

        {isEdit && (
          <View
            style={[globalStyles.pH16, globalStyles.pT16, globalStyles.pB100]}
          >
            <CampaignAllScheduleSection
              campaignId={campaignId}
              isEdit={isEdit}
            />
          </View>
        )}
      </KeyboardAwareScrollView>

      {states.customMessageModal &&
        (Platform.OS === 'android' && Platform.Version > 34 ? (
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posLeft0,
              globalStyles.posRight0,
              {
                bottom: keyboardHeight,
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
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
          </View>
        ) : (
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
        ))}

      {!states.customMessageModal &&
        !isContinueButtonDisabled &&
        (!isEdit || (isEdit && isPublishEnabled)) && (
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posLeft16,
              globalStyles.posRight16,
              isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
            ]}
          >
            <GradientButton
              onPress={isEdit ? onSaveCampaignPress : onCreateCampaignPress}
              text={isEdit ? Strings.SAVE : Strings.CONTINUE}
              gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
              isLoading={createLoadingState}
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

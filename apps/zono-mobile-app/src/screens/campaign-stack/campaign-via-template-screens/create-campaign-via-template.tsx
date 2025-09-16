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
  useCreateCampaignMutation,
  getWorkspaceId,
  WhatsappTemplateData,
  getBodyPartKeysData,
  useUploadWorkspaceDocumentsMutation,
  showToast,
  ErrorVariants,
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
  updateTemplateWithHighlightedKeys,
  ZONOAPPROUTES,
  getBase64FileData,
} from '@zonofi/zono-app';
import { isNull, upperCase } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { isIos, UploadToS3 } from '@zonofi/common';

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName, sellerWorkspaceId } = channel || {};
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const customInputRef = useRef<AnimatedTextInputRef>(null);
  const textInputRef = useRef<AnimatedTextInputRef>(null);
  const subHeaderText = useGetHeaderText().subHeaderText;

  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [skeletonLoader, setSkeletonLoader] = useState(isEdit);
  const [isMediaUploaded, setIsMediaUploaded] = useState(false);
  const [createLoadingState, setCreateLoadingState] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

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
        onGoBack
      );

      return () => backHandler.remove();
    }, [onGoBack])
  );

  const { campaignDetails } = useFetchCampaignDetails(campaignId);
  const { templateBodyPart } = useTemplateBody(campaignDetails);
  const templateData = useAppSelector(getTemplateData);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);
  const highlightedKeysData = useAppSelector(getBodyPartKeysData);

  const bodyPartKeysData = useBodyPartKeys({
    bodyPartText: templateBodyPart as TemplateComponent,
    isEdit: !!campaignId,
  });

  const showImageForTemplate = useMemo(() => {
    return (
      templateData?.components?.some(
        (item) =>
          upperCase(item.type) === TemplateComponentTypeEnum.header &&
          upperCase(item.format) === TemplateComponentTypeEnum.image
      ) ?? false
    );
  }, [templateData]);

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

  const onCreateCampaignPress = (campaignId?: string, url?: string) => {
    setCreateLoadingState(true);
    const formData = new FormData();
    const updatedTemplate = updateTemplateWithHighlightedKeys(
      templateData as WhatsappTemplateData,
      highlightedKeysData
    );

    formData.append('name', campaignName);
    formData.append('template', JSON.stringify(updatedTemplate));
    formData.append(
      'imagePreview',
      templateCampaignType === TemplateTypeEnum.CAROUSAL ? 'GALLERY' : 'LIST'
    );
    // @ts-ignore
    formData.append('sendNow', false);

    if (campaignId && url) {
      formData.append('id', campaignId);
      formData.append('urls[]', url);
    }

    createCampaign({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  const uploadMediaToS3 = async (
    presignedUrl: string,
    file: typeof mediaFile
  ): Promise<void> => {
    if (!file?.path) return;

    const fileData = await getBase64FileData({
      uri: file.path,
      type: file.type,
    });

    if (presignedUrl && fileData) {
      await UploadToS3(presignedUrl, {
        uri: fileData,
        type: file.type,
      });
    }
  };

  useEffect(() => {
    const handleMediaUpload = async () => {
      try {
        const response = await uploadDocument({
          workspaceId,
          documentType: 'campaigns',
          entityId: createCampaignResponse.data?.id,
          mimeType: 'image/jpeg',
        }).unwrap();

        if (response.presignedUrl) {
          await uploadMediaToS3(response.presignedUrl, mediaFile);
          const url = response.presignedUrl.split('?')[0];
          onCreateCampaignPress(createCampaignResponse.data?.id, url);
          setIsMediaUploaded(true);
        }
      } catch (err) {
        console.error('Media upload failed:', err);
      }
    };

    const handleNavigation = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
        screen: ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN,
        params: { campaignId: createCampaignResponse.data?.id, isEdit },
      });
      setCreateLoadingState(false);
    };

    if (
      createCampaignResponse.isSuccess &&
      createCampaignResponse.data &&
      !isNull(mediaFile) &&
      !isMediaUploaded
    ) {
      handleMediaUpload();
    } else if (
      createCampaignResponse.isSuccess &&
      createCampaignResponse.data &&
      isMediaUploaded
    ) {
      handleNavigation();
    } else if (createCampaignResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      setCreateLoadingState(false);
    }
  }, [createCampaignResponse, mediaFile, isMediaUploaded]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSkeletonLoader(false);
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
            !states.isKeyboardShow && globalStyles.pB100,
          ]}
        >
          {/* Campaign details */}
          <CampaignTemplateBuilder
            bodyPart={templateBodyPart}
            onMessagePartPress={onHighlightedMessagePress}
            showLoader={skeletonLoader}
          />
        </View>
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
              onPress={onCreateCampaignPress}
              text={Strings.CONTINUE}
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

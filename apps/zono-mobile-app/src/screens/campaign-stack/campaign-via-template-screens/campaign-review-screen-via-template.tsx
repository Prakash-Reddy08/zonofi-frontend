import { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  Text,
  colors,
  Strings,
  globalStyles,
  AddItemsView,
  ACTUAL_WIDTH,
  DualButtonRow,
  ZONOAPPROUTES,
  getMetricValue,
  formatDateTime,
  HeaderWithSteps,
  TemplateTypeEnum,
  useGetHeaderText,
  CampaignReviewCard,
  CampaignMoreDataCard,
  ScheduleCampaignModal,
  CampaignStackNavProps,
  useNewCreateCampaignApi,
  TemplateComponentTypeEnum,
  updateTemplateWithHighlightedKeys,
  useScheduleDateTime,
  DateTimeModal,
  CampaignEditScheduleCard,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  dispatch,
  showToast,
  getCtwaInfo,
  getMediafile,
  ErrorVariants,
  getSelectedIds,
  useAppSelector,
  getScreenRoute,
  getTemplateData,
  getCampaignName,
  getCampaignType,
  getCurrentChannel,
  updateTemplateData,
  getBodyPartKeysData,
  getBuyerSelectedIds,
  WhatsappTemplateData,
  getTemplateCampaignType,
  updateTemplateCampaignData,
  removeSelectedIds,
  updatedBuyerSelectedIds,
  CreateCampaignResponse,
} from '@zonofi/seller-rtk-store';
import { isEmpty, lowerCase, upperCase } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isIos } from '@zonofi/common';

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName, customerId } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const campaignName = useAppSelector(getCampaignName);
  const mediafile = useAppSelector(getMediafile);
  const template = useAppSelector(getTemplateData);
  const ctwaInfo = useAppSelector(getCtwaInfo);
  const { adId, postId } = ctwaInfo;
  const campaignType = useAppSelector(getCampaignType);
  const selectedProductIds = useAppSelector(getSelectedIds);
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);
  const highlightedKeysData = useAppSelector(getBodyPartKeysData);
  const screenRoute = useAppSelector(getScreenRoute);
  const publishLaterModalRef = useRef<BottomSheetModal>(null);
  const { createCampaignViaTemplate } = useNewCreateCampaignApi();
  const {
    schedule,
    modalState,
    toggleDateModal,
    toggleTimeModal,
    onConfirmDate,
    onConfirmTime,
    errorMessage,
  } = useScheduleDateTime();

  const [loader, setLoader] = useState({
    scheduleLoader: false,
    publishLoader: false,
  });
  const [isEnabled, setIsEnabled] = useState(false);

  const onGoBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  const bodyPart =
    template &&
    template.components.find(
      (item) => item.type === TemplateComponentTypeEnum.body
    );

  const CTWAData = [
    {
      id: 0,
      title: Strings.CAMPAIGN_AD_ID,
      value: adId ?? '',
    },
    {
      id: 1,
      title: Strings.POST_ID,
      value: postId ?? '',
    },
  ];

  const extraInfoSections = [
    {
      key: 'customers',
      title: upperCase(Strings.CUSTOMERS),
      count: allSelectedCustomerIds.length,
      description: Strings.X_CUSTOMERS_SELECTED,
    },
    {
      key: 'products',
      title: upperCase(Strings.PRODUCTS),
      count: selectedProductIds.length,
      description: Strings.X_PRODUCTS_SELECTED,
    },
  ];

  const onPublishLater = () => publishLaterModalRef.current?.present();

  const clearAllCampaignStates = () => {
    dispatch(updateTemplateCampaignData({}));
    dispatch(removeSelectedIds());
    dispatch(updateTemplateData(null));
    dispatch(updatedBuyerSelectedIds(null));
    return;
  };

  const createCampaignPayload = (sendNow: boolean) => {
    const shouldUpdateTemplate = highlightedKeysData.some(
      (item) => !isEmpty(item.label.trim()) && !isEmpty(item.value.trim())
    );
    const updatedTemplate = shouldUpdateTemplate
      ? updateTemplateWithHighlightedKeys(
          template as WhatsappTemplateData,
          highlightedKeysData
        )
      : template;

    const customerIds =
      screenRoute === ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN
        ? [String(customerId)]
        : allSelectedCustomerIds.filter((id) => id !== undefined).map(String);

    return {
      mediafile: mediafile?.path?.startsWith('http') ? null : mediafile,
      campaignName,
      campaignType: upperCase(campaignType),
      productIds: selectedProductIds,
      customerIds: customerIds,
      sendNow,
      imagePreview:
        templateCampaignType === TemplateTypeEnum.CAROUSAL ? 'GALLERY' : 'LIST',
      template: updatedTemplate as WhatsappTemplateData,
      ctwaInfo: { adId, postId },
      campaignId,
    };
  };

  const onSuccess = (response: CreateCampaignResponse) => {
    publishLaterModalRef.current?.close();
    setLoader((prev) => ({
      ...prev,
      scheduleLoader: false,
      publishLoader: false,
    }));
    dispatch(
      showToast({
        type: ErrorVariants.SUCCESS,
        message: response?.message?.toString(),
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
    timeoutRef.current = setTimeout(() => {
      clearAllCampaignStates();
      if (screenRoute === ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN) {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
        });
      }
    }, 200);
  };

  const onError = () => {
    publishLaterModalRef.current?.close();
    setLoader((prev) => ({
      ...prev,
      scheduleLoader: false,
      publishLoader: false,
    }));
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'WARNING',
        type: ErrorVariants.WARNING,
      })
    );
  };

  const onSchedulePress = (schedule: {
    startDate: string | undefined;
    endDate: string | undefined;
    startTime: string;
    endTime: string;
  }) => {
    setLoader((prev) => ({
      ...prev,
      scheduleLoader: true,
    }));

    const startDate_Time = formatDateTime(
      schedule.startDate,
      schedule.startTime
    );
    const endDate_Time = formatDateTime(schedule.endDate, schedule.endTime);

    const payload = {
      ...createCampaignPayload(false),
      startDateTime: startDate_Time,
      endDateTime: endDate_Time,
    };

    createCampaignViaTemplate(
      payload,
      (response) => onSuccess(response),
      (error) => onError()
    );
  };

  const onPublishNow = () => {
    setLoader((prev) => ({
      ...prev,
      publishLoader: true,
    }));
    const payload = createCampaignPayload(true);
    createCampaignViaTemplate(
      payload,
      (response) => onSuccess(response),
      (error) => onError()
    );
  };

  const onCancel = () => {
    clearAllCampaignStates();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: campaignId,
      },
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
        currentStep={channelName ? 4 : 5}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.pH16,
          globalStyles.pT14,
          globalStyles.pB100,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_DETAILS}
        </Text>
        <CampaignReviewCard mediafile={mediafile} bodyPart={bodyPart} />

        {adId && postId && (
          <>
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
            <CampaignMoreDataCard
              campaignMoreData={CTWAData}
              rowContainerStyle={globalStyles.mB8}
            />
          </>
        )}

        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT24,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_TYPE}
        </Text>
        <AddItemsView
          containerStyle={{
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            ...globalStyles.borderRd12,
            ...globalStyles.shadowEffect,
          }}
          title={
            campaignType === lowerCase(Strings.ORDER)
              ? Strings.BOOK_ORDERS
              : Strings.BOOK_ENQUIRIES
          }
          subHeading={Strings.DISPLAY_PRODUCTS_PRICE}
          titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
          subHeadingStyle={{
            ...globalStyles.mT2,
            maxWidth: ACTUAL_WIDTH * 0.9,
          }}
          isDisable
          needLeftIcon={false}
        />

        {extraInfoSections.map(
          (section) =>
            section.count > 0 && (
              <View key={section.key}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold10,
                    globalStyles.letterSpaceOneAndtwoTenth,
                    globalStyles.mT24,
                    globalStyles.mB12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {section.title}
                </Text>
                <AddItemsView
                  containerStyle={{
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    ...globalStyles.borderRd12,
                    ...globalStyles.pV20,
                    ...globalStyles.shadowEffect,
                  }}
                  title={`${section.description.replace(
                    'X',
                    String(getMetricValue(section.count))
                  )}`}
                  titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
                  isDisable
                  needLeftIcon={false}
                />
              </View>
            )
        )}

        {isEdit && (
          <CampaignEditScheduleCard
            onScheduleToggle={() => setIsEnabled((prev) => !prev)}
            isEnabled={isEnabled}
            schedule={schedule}
            toggleDateModal={toggleDateModal}
            toggleTimeModal={toggleTimeModal}
            errorMessage={errorMessage}
          />
        )}
      </ScrollView>

      <View
        style={[
          globalStyles.pH16,
          isIos() ? globalStyles.mB2 : globalStyles.mB14,
        ]}
      >
        <DualButtonRow
          leftButtonText={isEdit ? Strings.CANCEL : Strings.PUBLISH_LATER}
          leftOnPress={isEdit ? onCancel : onPublishLater}
          leftButtonLoader={loader.scheduleLoader}
          rightButtonText={
            isEnabled ? Strings.PUBLISH_LATER : Strings.PUBLISH_NOW
          }
          rightOnPress={
            isEnabled ? () => onSchedulePress(schedule) : onPublishNow
          }
          rightButtonLoader={loader.publishLoader}
        />
      </View>

      <ScheduleCampaignModal
        ref={publishLaterModalRef}
        onClose={() => publishLaterModalRef.current?.close()}
        onSchedulePress={onSchedulePress}
        showLoader={loader.scheduleLoader}
      />

      <DateTimeModal
        modalState={modalState}
        schedule={schedule}
        toggleDateModal={toggleDateModal}
        toggleTimeModal={toggleTimeModal}
        onConfirmDate={onConfirmDate}
        onConfirmTime={onConfirmTime}
      />
    </ScreenWrapper>
  );
};

import { useCallback, useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  Text,
  colors,
  Switch,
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
  DateTimePickerComp,
  SVGS,
  formatTo12Hour,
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
} from '@zonofi/seller-rtk-store';
import { isEmpty, lowerCase, upperCase } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import moment from 'moment';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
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

  const [loader, setLoader] = useState({
    scheduleLoader: false,
    publishLoader: false,
  });

  const onGoBack = () => {
    navigation.goBack();
  };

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
      mediafile,
      campaignName,
      campaignType: upperCase(campaignType),
      productIds: selectedProductIds,
      customerIds: customerIds,
      sendNow,
      imagePreview:
        templateCampaignType === TemplateTypeEnum.CAROUSAL ? 'GALLERY' : 'LIST',
      template: updatedTemplate as WhatsappTemplateData,
      ctwaInfo: { adId, postId },
    };
  };

  const onSuccess = () => {
    publishLaterModalRef.current?.close();
    setLoader((prev) => ({
      ...prev,
      scheduleLoader: false,
      publishLoader: false,
    }));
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
      (response) => onSuccess(),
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
      (response) => onSuccess(),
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

  const [isEnabled, setIsEnabled] = useState(false);
  const [schedule, setSchedule] = useState({
    startDate: undefined,
    endDate: undefined,
    startTime: '',
    endTime: '',
  });

  const [modalState, setModalState] = useState({
    isDateModalVisible: false,
    isTimeModalVisible: false,
    isStart: true,
  });

  const toggleDateModal = useCallback((isStart: boolean) => {
    setModalState((prev) => ({
      ...prev,
      isDateModalVisible: !prev.isDateModalVisible,
      isStart,
    }));
  }, []);

  const toggleTimeModal = useCallback((isStart: boolean) => {
    setModalState((prev) => ({
      ...prev,
      isTimeModalVisible: !prev.isTimeModalVisible,
      isStart,
    }));
  }, []);

  const onConfirmDate = useCallback(
    ({ date }) => {
      setModalState((prev) => ({ ...prev, isDateModalVisible: false }));
      setSchedule((prev) => ({
        ...prev,
        [modalState.isStart ? 'startDate' : 'endDate']: date,
      }));
    },
    [modalState.isStart]
  );

  const onConfirmTime = useCallback(
    ({ hours, minutes }: { hours: number; minutes: number }) => {
      setModalState((prev) => ({ ...prev, isTimeModalVisible: false }));
      const timeIn24Hour = `${hours}:${minutes < 10 ? `0${minutes}` : minutes}`;
      const formattedTime = formatTo12Hour(timeIn24Hour);
      setSchedule((prev) => ({
        ...prev,
        [modalState.isStart ? 'startTime' : 'endTime']: formattedTime,
      }));
    },
    [modalState.isStart]
  );

  const validateSchedule = () => {
    const startDate_Time = formatDateTime(
      schedule.startDate,
      schedule.startTime
    );
    const endDate_Time = formatDateTime(schedule.endDate, schedule.endTime);
    const currentTime = moment();

    if (moment(startDate_Time).isBefore(currentTime, 'minute')) {
      return 'Schedule start time cannot be earlier than current time';
    }

    if (moment(endDate_Time).isBefore(moment(startDate_Time))) {
      return Strings.END_START_DATE_ERROR;
    }

    return '';
  };

  const errorMessage = validateSchedule();

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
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
            elevation: 2,
          }}
          title={
            campaignType === lowerCase(Strings.ORDER)
              ? Strings.BOOK_ORDERS
              : Strings.BOOK_ENQUIRES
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
                    elevation: 2,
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
          <View>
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
                {upperCase(Strings.SCHEDULE)}
              </Text>

              <View
                style={[
                  globalStyles.p16,
                  globalStyles.borderRd12,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <TouchableOpacity>
                  <View
                    style={[
                      globalStyles.flexRowAlCenterJcSpaceBetn,
                      isEnabled && globalStyles.mB24,
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].secondaryBlack },
                      ]}
                    >
                      {Strings.SCHEDULE_CAMPAIGN}
                    </Text>
                    <Switch
                      value={isEnabled}
                      onValueChange={() => setIsEnabled((prev) => !prev)}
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

                  {isEnabled &&
                    ['Start', 'End'].map((type) => (
                      <View key={type}>
                        <Text
                          style={[
                            globalStyles.ttHovesMedium14,
                            globalStyles.mB4,
                            { color: colors['lightTheme'].textSecondary },
                          ]}
                        >
                          {`${type} ${Strings.DATE_TIME}`}
                        </Text>
                        <View
                          style={[
                            globalStyles.flexRowAlCenterJcSpaceBetn,
                            type === 'Start' && globalStyles.mB16,
                          ]}
                        >
                          <DateTimePickerComp
                            label={`${type} Date`}
                            value={
                              schedule[`${type.toLowerCase()}Date`]
                                ? moment(
                                    schedule[`${type.toLowerCase()}Date`]
                                  ).format('DD MMM YYYY')
                                : undefined
                            }
                            icon={<SVGS.CalendarIcon />}
                            onPress={() => toggleDateModal(type === 'Start')}
                            width={ACTUAL_WIDTH * 0.51}
                          />
                          <DateTimePickerComp
                            label={`${type} Time`}
                            value={schedule[`${type.toLowerCase()}Time`]}
                            icon={<SVGS.ClockBlack />}
                            onPress={() => toggleTimeModal(type === 'Start')}
                            width={ACTUAL_WIDTH * 0.31}
                          />
                        </View>
                      </View>
                    ))}
                </TouchableOpacity>
              </View>
            </View>

            {errorMessage && (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.pT5]}>
                <SVGS.Warning />
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.mL4,
                    { color: colors['lightTheme'].red70Opacity },
                  ]}
                >
                  {errorMessage}
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <View style={[globalStyles.pH16, globalStyles.posBottom10]}>
        <DualButtonRow
          leftButtonText={isEdit ? Strings.CANCEL : Strings.PUBLISH_LATER}
          leftOnPress={isEdit ? onCancel : onPublishLater}
          leftButtonLoader={loader.scheduleLoader}
          rightButtonText={Strings.PUBLISH_NOW}
          rightOnPress={onPublishNow}
          rightButtonLoader={loader.publishLoader}
        />
      </View>

      <ScheduleCampaignModal
        ref={publishLaterModalRef}
        onClose={() => publishLaterModalRef.current?.close()}
        onSchedulePress={onSchedulePress}
        showLoader={loader.scheduleLoader}
      />

      <DatePickerModal
        locale="en"
        mode="single"
        visible={modalState.isDateModalVisible}
        onDismiss={() => toggleDateModal(false)}
        date={schedule[modalState.isStart ? 'startDate' : 'endDate']}
        onConfirm={onConfirmDate}
        saveLabel="apply"
        animationType="slide"
        validRange={{
          startDate: new Date(),
        }}
      />
      <TimePickerModal
        visible={modalState.isTimeModalVisible}
        onDismiss={() => toggleTimeModal(false)}
        onConfirm={onConfirmTime}
        hours={
          new Date().getMinutes() > 30
            ? new Date().getHours() + 1
            : new Date().getHours()
        }
        minutes={new Date().getMinutes() > 30 ? 0 : 30}
        confirmLabel="apply"
        animationType="slide"
        minutesInterval={30}
      />
    </View>
  );
};

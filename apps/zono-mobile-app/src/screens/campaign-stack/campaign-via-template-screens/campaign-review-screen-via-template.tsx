import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import moment from 'moment';
import { TimePickerModal } from 'react-native-paper-dates';

import {
  Text,
  colors,
  Strings,
  globalStyles,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
  ScreenWrapper,
  CampaignReviewSwitchCard,
  SVGS,
  CampaignReviewOptionPicker,
  DatePickerModal,
  CampaignReviewReccurenceCard,
  Divider,
  CampaignWeeklyRecurrenceCard,
  CampaignMonthlyRecurrenceCard,
  ACTUAL_WIDTH,
  GradientButton,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';

import {
  useAppSelector,
  getCurrentChannel,
  CampaignScheduleTimingEnum,
  ActiveDateFieldEnum,
  RecurrenceTypeEnum,
  useCreateCampaignMutation,
  getWorkspaceId,
  dispatch,
  showToast,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { upperCase } from 'lodash';

// ---------------------------------------------------
// 🔹 Constants
// ---------------------------------------------------
const recurrenceTypesData = [
  { label: 'Day', value: RecurrenceTypeEnum.DAY },
  { label: 'Week', value: RecurrenceTypeEnum.WEEK },
  { label: 'Month', value: RecurrenceTypeEnum.MONTH },
];

const recurrenceDaysByWeekOptions = [
  { label: 'S', value: 'Sunday' },
  { label: 'M', value: 'Monday' },
  { label: 'T', value: 'Tuesday' },
  { label: 'W', value: 'Wednesday' },
  { label: 'T', value: 'Thursday' },
  { label: 'F', value: 'Friday' },
  { label: 'S', value: 'Saturday' },
];

export const monthlyWeeklyScheduleFinders = {
  FIRST: '1',
  SECOND: '2',
  THIRD: '3',
  FOURTH: '4',
  LAST: '5',
  Sunday: '0',
  Monday: '1',
  Tuesday: '2',
  Wednesday: '3',
  Thursday: '4',
  Friday: '5',
  Saturday: '6',
};

// ---------------------------------------------------
// 🔹 Main Component
// ---------------------------------------------------
export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName, sellerWorkspaceId } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);

  // ---------------------------------------------------
  // 🔹 States
  // ---------------------------------------------------
  const [campaignScheduleType, setCampaignScheduleType] =
    useState<CampaignScheduleTimingEnum | null>(null);

  // Dates
  const [openDate, setOpenDate] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [activeDateField, setActiveDateField] =
    useState<ActiveDateFieldEnum | null>(null);

  // Time
  const [openTime, setOpenTime] = useState(false);
  const [scheduleTime, setScheduleTime] = useState<Date | null>(null);

  // Recurrence
  const [repeatCount, setRepeatCount] = useState<string>('1');
  const [recurrenceType, setRecurrenceType] = useState<string>(
    RecurrenceTypeEnum.DAY
  );
  const [recurrenceDaysByWeek, setRecurrenceDaysByWeek] = useState<string[]>(
    []
  );
  const [monthlyRecurrenceDayType, setMonthlyRecurrenceDayType] =
    useState<string>('');
  const [monthlyRecurrenceState, setMonthlyRecurrenceState] = useState({
    weekNumber: '',
    dayOfWeek: '',
  });
  const [monthlyRecurrenceInput, setMonthlyRecurrenceInput] =
    useState<string>('1');

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  // ---------------------------------------------------
  // 🔹 Handlers
  // ---------------------------------------------------
  const onGoBack = () => navigation.goBack();

  const resetAllStates = () => {
    // Date & time
    setStartDate(null);
    setEndDate(null);
    setOpenTime(false);
    setScheduleTime(null);

    // Repeat & recurrence type
    setRepeatCount('1');
    setRecurrenceType(RecurrenceTypeEnum.DAY);
    setRecurrenceDaysByWeek([]);

    // Monthly recurrence
    setMonthlyRecurrenceDayType('');
    setMonthlyRecurrenceState({ weekNumber: '', dayOfWeek: '' });
    setMonthlyRecurrenceInput('1');
  };

  const onConfirmDate = useCallback(
    (params: any) => {
      setOpenDate(false);
      if (activeDateField === ActiveDateFieldEnum.START) {
        setStartDate(params.date);
        if (endDate && params.date > endDate) setEndDate(null);
      } else if (activeDateField === ActiveDateFieldEnum.END) {
        setEndDate(params.date);
      }
      setActiveDateField(null);
    },
    [activeDateField, endDate]
  );

  const onConfirmTime = useCallback(({ hours }: any) => {
    setOpenTime(false);
    const selected = new Date();
    selected.setHours(hours);
    selected.setMinutes(0);
    setScheduleTime(selected);
  }, []);

  const getRecurrenceText = () => {
    switch (recurrenceType) {
      case RecurrenceTypeEnum.DAY:
        return Strings.DAY;
      case RecurrenceTypeEnum.WEEK:
        return recurrenceDaysByWeek.join(', ');
      case RecurrenceTypeEnum.MONTH:
        return `${Strings.MONTH} ${
          monthlyRecurrenceDayType === 'on_day'
            ? `${Strings.ON_DAY} ${monthlyRecurrenceInput}`
            : `${Strings.ON} ${monthlyRecurrenceState.weekNumber} ${monthlyRecurrenceState.dayOfWeek}`
        }`;
      default:
        return '';
    }
  };

  // Reset states whenever timing changes (optional behaviour)
  useEffect(() => {
    resetAllStates();
  }, [campaignScheduleType]);

  const isScheduleValid = useMemo(
    () =>
      campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE &&
      startDate &&
      scheduleTime,
    [campaignScheduleType, startDate, scheduleTime]
  );

  const isRecurrenceValid = useMemo(
    () =>
      campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE &&
      startDate &&
      scheduleTime &&
      endDate,
    [campaignScheduleType, startDate, scheduleTime, endDate]
  );

  const isPublishEnabled = useMemo(() => {
    if (!campaignScheduleType) return true;

    return isScheduleValid || isRecurrenceValid;
  }, [campaignScheduleType, isScheduleValid, isRecurrenceValid]);

  const onPublishCampaignPress = () => {
    const formData = new FormData();

    formData.append('id', campaignId);
    formData.append('audienceType', 'static');

    if (!campaignScheduleType) {
      //@ts-ignore
      formData.append('sendNow', true);
      //@ts-ignore
      formData.append('isRecurring', false);
    }

    if (campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE) {
      //@ts-ignore
      formData.append('sendNow', false);
      //@ts-ignore
      formData.append('isRecurring', true);
      formData.append(
        'startDate',
        `${moment(startDate).format('YYYY-MM-DD')} ${moment(scheduleTime).format('HH:mm:ss')}`
      );
    }

    if (campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE) {
      //@ts-ignore
      formData.append('sendNow', true);
      //@ts-ignore
      formData.append('isRecurring', true);
      formData.append(
        'startDate',
        `${moment(startDate).format('YYYY-MM-DD')} ${moment(scheduleTime).format('HH:mm:ss')}`
      );

      formData.append(
        'endDate',
        `${moment(endDate).format('YYYY-MM-DD')} 00:00:00`
      );

      formData.append('repeatFrequency', repeatCount);
      formData.append('repeatType', upperCase(recurrenceType));

      if (recurrenceType === RecurrenceTypeEnum.WEEK) {
        const weekDays = recurrenceDaysByWeek
          .map(
            (day) =>
              monthlyWeeklyScheduleFinders[
                day as keyof typeof monthlyWeeklyScheduleFinders
              ]
          )
          .join('');
        formData.append('weekDays', weekDays);
      }

      if (recurrenceType === RecurrenceTypeEnum.MONTH) {
        if (monthlyRecurrenceDayType === 'on_day') {
          formData.append('triggerOnDay', monthlyRecurrenceInput);
        } else {
          formData.append(
            'triggerOnDay',
            monthlyWeeklyScheduleFinders[
              monthlyRecurrenceState?.weekNumber as keyof typeof monthlyWeeklyScheduleFinders
            ]
          );

          formData.append(
            'weekDays',
            monthlyWeeklyScheduleFinders[
              monthlyRecurrenceState?.dayOfWeek as keyof typeof monthlyWeeklyScheduleFinders
            ]
          );
        }
      }
    }

    createCampaign({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess && createCampaignResponse.data) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
      });

      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CAMPAIGN_SENT,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
    } else if (createCampaignResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message:
            createCampaignResponse?.error?.data?.message ??
            Strings.CAMPAIGN_FAILED,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [createCampaignResponse]);

  // ---------------------------------------------------
  // 🔹 Render
  // ---------------------------------------------------
  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
    >
      {/* Header */}
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
        currentStep={channelName ? 4 : 5}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.p16,
          globalStyles.gap12,
          globalStyles.pB80,
        ]}
      >
        {/* ---------------------- Schedule Campaign ---------------------- */}
        <CampaignReviewSwitchCard
          title={Strings.SCHEDULE_CAMPAIGN}
          description={Strings.CAMPAIGN_PUBLISH_INFO}
          enabled={campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE}
          onToggle={() =>
            setCampaignScheduleType((prev) =>
              prev === CampaignScheduleTimingEnum.SCHEDULE
                ? null
                : CampaignScheduleTimingEnum.SCHEDULE
            )
          }
        >
          {/* Show inner options only when selected */}
          {campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE && (
            <CampaignReviewOptionPicker
              title={Strings.ACTIVATING_ON}
              leftText={
                startDate
                  ? moment(startDate).format('DD MMM YYYY')
                  : Strings.SELECT_DATE
              }
              rightText={
                scheduleTime
                  ? moment(scheduleTime).format('hh:mm A')
                  : Strings.SELECT_TIME
              }
              leftIcon={<SVGS.CalendarIcon />}
              rightIcon={<SVGS.ClockBlack width={16} height={16} />}
              onLeftPress={() => {
                setActiveDateField(ActiveDateFieldEnum.START);
                setOpenDate(true);
              }}
              onRightPress={() => setOpenTime(true)}
              leftTextStyle={{ opacity: startDate ? 1 : 0.4 }}
              rightTextStyle={{ opacity: scheduleTime ? 1 : 0.4 }}
            />
          )}

          {/* Tip */}
          <View
            style={[
              globalStyles.p8,
              globalStyles.borderRd8,
              globalStyles.flexRow,
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            <SVGS.InfoIcon width={18} height={18} />
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.mL4,
                {
                  color: colors['lightTheme'].black,
                  maxWidth: ACTUAL_WIDTH * 0.7,
                  fontStyle: 'italic',
                },
              ]}
            >
              {Strings.TIP}
              <Text
                style={[globalStyles.ttHovesRegular12, { fontStyle: 'italic' }]}
              >
                {Strings.CAMPAIGN_SCHEDULE_TIP}
              </Text>
            </Text>
          </View>
        </CampaignReviewSwitchCard>

        {/* ---------------------- Campaign Recurrence ---------------------- */}
        <CampaignReviewSwitchCard
          title={Strings.CAMPAIGN_RECURRENCE}
          description={Strings.ENABLE_RECURRENCE_INFO}
          enabled={
            campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE
          }
          onToggle={() =>
            setCampaignScheduleType((prev) =>
              prev === CampaignScheduleTimingEnum.RECURRENCE
                ? null
                : CampaignScheduleTimingEnum.RECURRENCE
            )
          }
        >
          {campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE && (
            <>
              {/* Start Date & Time */}
              <CampaignReviewOptionPicker
                title={Strings.START_DATE_TIME}
                leftText={
                  startDate
                    ? moment(startDate).format('DD MMM YYYY')
                    : Strings.SELECT_DATE
                }
                rightText={
                  scheduleTime
                    ? moment(scheduleTime).format('hh:mm A')
                    : Strings.SELECT_TIME
                }
                leftIcon={<SVGS.CalendarIcon />}
                rightIcon={<SVGS.ClockBlack width={16} height={16} />}
                onLeftPress={() => {
                  setActiveDateField(ActiveDateFieldEnum.START);
                  setOpenDate(true);
                }}
                onRightPress={() => setOpenTime(true)}
                leftTextStyle={{ opacity: startDate ? 1 : 0.4 }}
                rightTextStyle={{ opacity: scheduleTime ? 1 : 0.4 }}
                containerStyle={{ marginTop: 20 }}
              />

              <Divider
                style={[
                  globalStyles.mB20,
                  { backgroundColor: colors['lightTheme'].mistGray },
                ]}
              />

              {/* Recurrence Settings */}
              <CampaignReviewReccurenceCard
                title={Strings.REPEAT_EVERY}
                repeatCount={repeatCount}
                onChangeCount={(text) => setRepeatCount(text)}
                recurrenceType={recurrenceType}
                onChangeRecurrence={(text) => setRecurrenceType(text)}
                recurrenceTypesData={recurrenceTypesData}
              />

              {/* Weekly Recurrence */}
              {recurrenceType === RecurrenceTypeEnum.WEEK && (
                <CampaignWeeklyRecurrenceCard
                  data={recurrenceDaysByWeekOptions}
                  selectedItems={recurrenceDaysByWeek}
                  onPress={(day) => {
                    setRecurrenceDaysByWeek((prev) =>
                      prev.includes(day.value)
                        ? prev.filter((d) => d !== day.value)
                        : [...prev, day.value]
                    );
                  }}
                />
              )}

              {/* Monthly Recurrence */}
              {recurrenceType === RecurrenceTypeEnum.MONTH && (
                <CampaignMonthlyRecurrenceCard
                  monthlyRecurrenceDayType={monthlyRecurrenceDayType}
                  onMonthlyRecurrenceType={(option) =>
                    setMonthlyRecurrenceDayType(option)
                  }
                  onMonthlyRecurrenceDropDown={(key, item) =>
                    setMonthlyRecurrenceState((prev) => ({
                      ...prev,
                      [key]: item.value,
                    }))
                  }
                  dropDownvalue={monthlyRecurrenceState}
                  onChangeMonthInput={(item) => setMonthlyRecurrenceInput(item)}
                  monthlyInput={monthlyRecurrenceInput}
                />
              )}

              <Divider
                style={[
                  globalStyles.mT20,
                  { backgroundColor: colors['lightTheme'].mistGray },
                ]}
              />

              {/* End Date */}
              <CampaignReviewOptionPicker
                title={Strings.END_DATE}
                leftText={
                  endDate
                    ? moment(endDate).format('DD MMM YYYY')
                    : Strings.SELECT_DATE
                }
                leftIcon={<SVGS.CalendarIcon />}
                onLeftPress={() => {
                  setActiveDateField(ActiveDateFieldEnum.END);
                  setOpenDate(true);
                }}
                leftTextStyle={{ opacity: startDate ? 1 : 0.4 }}
                containerStyle={{ marginBottom: 0 }}
              />

              {/* Occurs Summary */}
              {startDate && (
                <View
                  style={[
                    globalStyles.p8,
                    globalStyles.borderRd4,
                    globalStyles.flexRow,
                    globalStyles.mT16,
                    { backgroundColor: colors['lightTheme'].lightIceBlue },
                  ]}
                >
                  <SVGS.InfoIcon width={18} height={18} />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mL4,
                      {
                        color: colors['lightTheme'].black,
                        maxWidth: ACTUAL_WIDTH * 0.7,
                      },
                    ]}
                  >
                    {`${Strings.OCCURS} ${repeatCount === '1' ? Strings.EVERY : repeatCount} ${getRecurrenceText()} ${Strings.STARTING} ${moment(
                      startDate
                    ).format('DD/MM/YYYY')}${
                      scheduleTime
                        ? ` ${Strings.AT} ${moment(scheduleTime).format('hh:mm A')}`
                        : ''
                    }`}
                  </Text>
                </View>
              )}
            </>
          )}
        </CampaignReviewSwitchCard>
      </ScrollView>

      {/* Publish Button (shows when valid OR when none selected) */}
      {isPublishEnabled && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft16,
            globalStyles.posRight16,
            globalStyles.posBottom12,
          ]}
        >
          <GradientButton
            onPress={onPublishCampaignPress}
            text={Strings.PUBLISH_NOW}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            isLoading={createCampaignResponse?.isLoading}
          />
        </View>
      )}

      {/* ---------------------- DatePicker ---------------------- */}
      <DatePickerModal
        locale="en"
        mode="single"
        visible={openDate}
        onDismiss={() => {
          setOpenDate(false);
          setActiveDateField(null);
        }}
        date={
          activeDateField === ActiveDateFieldEnum.START
            ? (startDate ?? new Date())
            : (endDate ?? new Date())
        }
        onConfirm={onConfirmDate}
        validRange={{
          startDate:
            activeDateField === ActiveDateFieldEnum.START
              ? moment().subtract(1, 'day').toDate()
              : (startDate ?? moment().subtract(1, 'day').toDate()),
        }}
      />

      {/* ---------------------- TimePicker ---------------------- */}
      <TimePickerModal
        visible={openTime}
        onDismiss={() => setOpenTime(false)}
        onConfirm={onConfirmTime}
        hours={new Date().getHours()}
        minutes={0}
      />
    </ScreenWrapper>
  );
};

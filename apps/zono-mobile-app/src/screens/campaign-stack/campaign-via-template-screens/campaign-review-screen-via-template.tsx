import React from 'react';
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
  useCampaignReviewAndPublish,
} from '@zonofi/zono-app';

import {
  useAppSelector,
  getCurrentChannel,
  CampaignScheduleTimingEnum,
  ActiveDateFieldEnum,
  RecurrenceTypeEnum,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const onGoBack = () => navigation.goBack();

  const {
    campaignScheduleType,
    setCampaignScheduleType,
    startDate,
    endDate,
    scheduleTime,
    repeatCount,
    setRepeatCount,
    recurrenceType,
    setRecurrenceType,
    recurrenceDaysByWeek,
    setRecurrenceDaysByWeek,
    monthlyRecurrenceDayType,
    setMonthlyRecurrenceDayType,
    monthlyRecurrenceState,
    setMonthlyRecurrenceState,
    monthlyRecurrenceInput,
    setMonthlyRecurrenceInput,
    openDate,
    setOpenDate,
    openTime,
    setOpenTime,
    activeDateField,
    setActiveDateField,
    onConfirmDate,
    onConfirmTime,
    getRecurrenceText,
    isPublishEnabled,
    createCampaignResponse,
    onPublishCampaignPress,
  } = useCampaignReviewAndPublish({ campaignId, navigation });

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
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.p16,
          globalStyles.gap12,
          globalStyles.pB80,
        ]}
        scrollEnabled
        keyboardShouldPersistTaps={'handled'}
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
            <Icon
              type={'feather'}
              name={'info'}
              size={14}
              color={colors['lightTheme'].black}
            />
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
                  <Icon
                    type={'feather'}
                    name={'info'}
                    size={14}
                    color={colors['lightTheme'].black}
                  />{' '}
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
      </KeyboardAwareScrollView>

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
        autoFocusMinutes={false}
        enableSubmitFocus={false}
        disabled={true}
      />
    </ScreenWrapper>
  );
};

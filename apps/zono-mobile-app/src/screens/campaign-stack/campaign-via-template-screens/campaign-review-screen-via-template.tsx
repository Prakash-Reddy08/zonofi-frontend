import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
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
} from '@zonofi/zono-app';
import {
  useAppSelector,
  getCurrentChannel,
  CampaignTimingEnum,
  ActiveDateFieldEnum,
  RecurrenceTypeEnum,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { TimePickerModal } from 'react-native-paper-dates';

const recurrenceTypesData = [
  { label: 'Day', value: RecurrenceTypeEnum.DAY },
  { label: 'Week', value: RecurrenceTypeEnum.WEEK },
  { label: 'Month', value: RecurrenceTypeEnum.MONTH },
];

const recurrenceDaysBy_Week = [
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
  const { isEdit = false } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;

  const onGoBack = () => {
    navigation.goBack();
  };

  const [campaignTiming, setCampaignTiming] = useState<CampaignTimingEnum>(
    CampaignTimingEnum.SCHEDULE,
  );

  // 🔹 Start & End Dates
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  // 🔹 Active date type (start or end)
  const [openDate, setOpenDate] = useState(false);
  const [activeDateField, setActiveDateField] =
    useState<ActiveDateFieldEnum | null>(null);

  // 🔹 Time Picker
  const [openTime, setOpenTime] = useState(false);
  const [time, setTime] = useState<Date | null>(null);

  // 🔹 Repeat Count
  const [repeatCount, setRepeatCount] = useState<string>('1');

  // 🔹 Add state for recurrence type
  const [recurrenceType, setRecurrenceType] = useState<string>(
    RecurrenceTypeEnum.DAY,
  );

  const [recurrenceDaysByWeek, setRecurrenceDaysByWeek] = useState<string[]>(
    [],
  );

  const [monthlyRecurrenceDayType, setMonthlyRecurrenceDayType] =
    useState<string>('');

  const [monthlyRecurrenceState, setMonthlyRecurrenceState] = useState({
    weekNumber: '',
    dayOfWeek: '',
  });

  const [monthlyRecurrenceInput, setMonthlyRecurrenceInput] =
    useState<string>('1');

  const resetAllStates = () => {
    // Date & time
    setStartDate(null);
    setEndDate(null);
    setOpenTime(false);
    setTime(null);

    // Repeat & recurrence type
    setRepeatCount('1');
    setRecurrenceType(RecurrenceTypeEnum.DAY);
    setRecurrenceDaysByWeek([]);

    // Monthly recurrence
    setMonthlyRecurrenceDayType('');
    setMonthlyRecurrenceState({ weekNumber: '', dayOfWeek: '' });
    setMonthlyRecurrenceInput('1');
  };

  useEffect(() => {
    resetAllStates();
  }, [campaignTiming]);

  // 🔹 Date confirm
  const onConfirmDate = React.useCallback(
    (params: any) => {
      setOpenDate(false);
      if (activeDateField === ActiveDateFieldEnum.START) {
        setStartDate(params.date);
        if (endDate && params.date > endDate) {
          setEndDate(null);
        }
      } else if (activeDateField === ActiveDateFieldEnum.END) {
        setEndDate(params.date);
      }
      setActiveDateField(null);
    },
    [activeDateField, endDate],
  );

  // 🔹 Time confirm
  const onConfirmTime = React.useCallback(
    ({ hours }: any) => {
      setOpenTime(false);
      const selected = new Date();
      selected.setHours(hours);
      selected.setMinutes(0);
      setTime(selected);
    },
    [setOpenTime],
  );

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

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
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
        contentContainerStyle={[globalStyles.p16, globalStyles.gap12]}
      >
        {/* Schedule Campaign */}
        <CampaignReviewSwitchCard
          title={Strings.SCHEDULE_CAMPAIGN}
          description={Strings.CAMPAIGN_PUBLISH_INFO}
          enabled={campaignTiming === CampaignTimingEnum.SCHEDULE}
          onToggle={() => setCampaignTiming(CampaignTimingEnum.SCHEDULE)}
        >
          <CampaignReviewOptionPicker
            title={Strings.ACTIVATING_ON}
            leftText={
              startDate
                ? moment(startDate).format('DD MMM YYYY')
                : Strings.SELECT_DATE
            }
            rightText={
              time ? moment(time).format('hh:mm A') : Strings.SELECT_TIME
            }
            leftIcon={<SVGS.CalendarIcon />}
            rightIcon={<SVGS.ClockBlack width={16} height={16} />}
            onLeftPress={() => {
              setActiveDateField(ActiveDateFieldEnum.START);
              setOpenDate(true);
            }}
            onRightPress={() => setOpenTime(true)}
            leftTextStyle={{ opacity: startDate ? 1 : 0.4 }}
            rightTextStyle={{ opacity: time ? 1 : 0.4 }}
          />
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

        {/* Campaign Recurrence */}
        <CampaignReviewSwitchCard
          title={Strings.CAMPAIGN_RECURRENCE}
          description={Strings.ENABLE_RECURRENCE_INFO}
          enabled={campaignTiming === CampaignTimingEnum.RECURRENCE}
          onToggle={() => setCampaignTiming(CampaignTimingEnum.RECURRENCE)}
        >
          <CampaignReviewOptionPicker
            title={Strings.START_DATE_TIME}
            leftText={
              startDate
                ? moment(startDate).format('DD MMM YYYY')
                : Strings.SELECT_DATE
            }
            rightText={
              time ? moment(time).format('hh:mm A') : Strings.SELECT_TIME
            }
            leftIcon={<SVGS.CalendarIcon />}
            rightIcon={<SVGS.ClockBlack width={16} height={16} />}
            onLeftPress={() => {
              setActiveDateField(ActiveDateFieldEnum.START);
              setOpenDate(true);
            }}
            onRightPress={() => setOpenTime(true)}
            leftTextStyle={{ opacity: startDate ? 1 : 0.4 }}
            rightTextStyle={{ opacity: time ? 1 : 0.4 }}
            containerStyle={{ marginVertical: 0, marginTop: 20 }}
          />

          <Divider
            style={[
              globalStyles.mV20,
              { backgroundColor: colors['lightTheme'].mistGray },
            ]}
          />

          <CampaignReviewReccurenceCard
            title={Strings.REPEAT_EVERY}
            repeatCount={repeatCount}
            onChangeCount={(text) => setRepeatCount(text)}
            recurrenceType={recurrenceType}
            onChangeRecurrence={(text) => setRecurrenceType(text)}
            recurrenceTypesData={recurrenceTypesData}
          />
          {recurrenceType === RecurrenceTypeEnum.WEEK && (
            <CampaignWeeklyRecurrenceCard
              data={recurrenceDaysBy_Week}
              onPress={(day) => {
                setRecurrenceDaysByWeek((prev) => {
                  if (prev.includes(day.value)) {
                    return prev.filter((d) => d !== day.value);
                  }
                  return [...prev, day.value];
                });
              }}
              selectedItems={recurrenceDaysByWeek}
            />
          )}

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
              globalStyles.mV20,
              { backgroundColor: colors['lightTheme'].mistGray },
            ]}
          />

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
            rightTextStyle={{ opacity: time ? 1 : 0.4 }}
            containerStyle={{ marginVertical: 0, marginBottom: 20 }}
          />

          {startDate && (
            <View
              style={[
                globalStyles.p8,
                globalStyles.borderRd4,
                globalStyles.flexRow,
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
                {`${Strings.OCCURS} ${
                  repeatCount === '1' ? Strings.EVERY : repeatCount
                } ${getRecurrenceText()} ${Strings.STARTING} ${moment(
                  startDate,
                ).format('DD/MM/YYYY')}${
                  time ? ` ${Strings.AT} ${moment(time).format('hh:mm A')}` : ''
                }`}
              </Text>
            </View>
          )}
        </CampaignReviewSwitchCard>
      </ScrollView>

      {/* 🔹 Single DatePickerModal for both Start/End */}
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

      {/* 🔹 TimePickerModal */}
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

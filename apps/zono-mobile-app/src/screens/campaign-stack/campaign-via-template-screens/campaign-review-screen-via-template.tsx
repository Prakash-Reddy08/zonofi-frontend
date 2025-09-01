import React, { useEffect, useRef, useState } from 'react';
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
  CampaignAssignMemberModal,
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
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const recurrenceTypesData = [
  { label: 'Day', value: RecurrenceTypeEnum.DAY },
  { label: 'Week', value: RecurrenceTypeEnum.WEEK },
  { label: 'Month', value: RecurrenceTypeEnum.MONTH },
];

const recurrenceDaysBy_Week = [
  { label: 'S', value: 'sunday' },
  { label: 'M', value: 'monday' },
  { label: 'T', value: 'tuesday' },
  { label: 'W', value: 'wednesday' },
  { label: 'T', value: 'thursday' },
  { label: 'F', value: 'friday' },
  { label: 'S', value: 'saturday' },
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

  const assignTeamMemberModal = useRef<BottomSheetModal>(null);

  const [campaignTiming, setCampaignTiming] = useState<CampaignTimingEnum>(
    CampaignTimingEnum.SCHEDULE,
  );
  const [assignMember, setAssignMember] = useState<boolean>(false);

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
          title="Schedule Campaign"
          description="If the campaign is not scheduled, it will be published immediately, and customers will receive the campaign message to place their orders right away."
          enabled={campaignTiming === CampaignTimingEnum.SCHEDULE}
          onToggle={() => setCampaignTiming(CampaignTimingEnum.SCHEDULE)}
        >
          <CampaignReviewOptionPicker
            title={'Activating on'}
            leftText={
              startDate
                ? moment(startDate).format('DD MMM YYYY')
                : 'Select date'
            }
            rightText={time ? moment(time).format('hh:mm A') : 'Select time'}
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
              {'Tip: '}
              <Text
                style={[globalStyles.ttHovesRegular12, { fontStyle: 'italic' }]}
              >
                {
                  'Always schedule campaign for 10:00 AM to reach early morning buyers and boost visibility.'
                }
              </Text>
            </Text>
          </View>
        </CampaignReviewSwitchCard>

        {/* Campaign Recurrence */}
        <CampaignReviewSwitchCard
          title="Campaign Recurrence"
          description="Enable recurrence to auto-publish this campaign on selected dates."
          enabled={campaignTiming === CampaignTimingEnum.RECURRENCE}
          onToggle={() => setCampaignTiming(CampaignTimingEnum.RECURRENCE)}
        >
          <CampaignReviewOptionPicker
            title={'Start Date & Time'}
            leftText={
              startDate
                ? moment(startDate).format('DD MMM YYYY')
                : 'Select date'
            }
            rightText={time ? moment(time).format('hh:mm A') : 'Select time'}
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
            title={'Repeat Every'}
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
            title={'End Date'}
            leftText={
              endDate ? moment(endDate).format('DD MMM YYYY') : 'Select date'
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
                {`Occurs ${repeatCount === '1' ? 'every' : repeatCount} ${
                  recurrenceType === RecurrenceTypeEnum.DAY
                    ? 'day'
                    : recurrenceType === RecurrenceTypeEnum.WEEK
                      ? recurrenceDaysByWeek.join(' , ')
                      : `month ${
                          monthlyRecurrenceDayType === 'on_day'
                            ? `on day ${monthlyRecurrenceInput}`
                            : `on ${monthlyRecurrenceState.weekNumber} ${monthlyRecurrenceState.dayOfWeek}`
                        }`
                } starting ${moment(startDate).format('DD/MM/YYYY')} ${
                  time ? ` at ${moment(time).format('hh:mm A')}` : ''
                }`}
              </Text>
            </View>
          )}
        </CampaignReviewSwitchCard>

        {/* Assign Team Member */}
        {/* <CampaignReviewSwitchCard
          title="Assign Team Member"
          description="Enable this to automatically assign a team member to new customers in this campaign."
          enabled={assignMember}
          onToggle={() => setAssignMember(!assignMember)}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              globalStyles.mT20,
              globalStyles.pV8,
              globalStyles.pH12,
              globalStyles.borderRd8,
              globalStyles.alignSelfFlexStart,
              globalStyles.flexRowAlCenter,
              globalStyles.gap10,
              { backgroundColor: colors['lightTheme'].black },
            ]}
            onPress={() => {
              assignTeamMemberModal.current?.present();
            }}
          >
            <Icon
              type={'ionicon'}
              name={'add-circle'}
              color={colors['lightTheme'].white}
              size={20}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].white },
              ]}
            >
              {'Assign Members'}
            </Text>
          </TouchableOpacity>
        </CampaignReviewSwitchCard> */}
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

      <CampaignAssignMemberModal ref={assignTeamMemberModal} />
    </ScreenWrapper>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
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
import Icon from 'react-native-easy-icon';
import { Dropdown } from 'react-native-element-dropdown';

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

const recurrenceDays_Monthly = [
  { label: 'First', value: 'FIRST' },
  { label: 'Second', value: 'SECOND' },
  { label: 'Third', value: 'THIRD' },
  { label: 'Fourth', value: 'FOURTH' },
  { label: 'Last', value: 'LAST' },
];

const recurrenceDaysBy_Week_Monthly = [
  { label: 'Sunday', value: '1' },
  { label: 'Monday', value: '2' },
  { label: 'Tuesday', value: '3' },
  { label: 'Wednesday', value: '4' },
  { label: 'Thursday', value: '5' },
  { label: 'Friday', value: '6' },
  { label: 'Saturday', value: '7' },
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

  useEffect(() => {
    setStartDate(null);
    setEndDate(null);
    setTime(null);
    setRecurrenceType(RecurrenceTypeEnum.DAY);
    setRepeatCount('1');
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

  const monthlyRecurrence_DayOptions = [
    {
      key: 'on_day',
      title: 'On Day',
      description: 'Repeat on specific day of the month (e.g., 1st)',
    },
    {
      key: 'on_the',
      title: 'On The',
      description:
        'Repeat on a specific week and day of the month (e.g., first Monday).',
    },
  ];

  const monthlyRecurrence_DropdownOptions = [
    {
      key: 'weekNumber',
      data: recurrenceDays_Monthly,
    },
    {
      key: 'dayOfWeek',
      data: recurrenceDaysBy_Week_Monthly,
    },
  ];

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
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMediumItalic12,
                { color: colors['lightTheme'].black },
              ]}
            >
              {'Tip: '}
              <Text style={[globalStyles.ttHovesRegular12]}>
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
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.gap6,
                globalStyles.mT10,
              ]}
            >
              {recurrenceDaysBy_Week.map((day) => (
                <TouchableOpacity
                  activeOpacity={0.7}
                  key={day.value}
                  style={[
                    globalStyles.borderRd50,
                    globalStyles.borderWidth1,
                    globalStyles.alCentJcCenter,
                    {
                      borderColor: colors['lightTheme'].dimGray,
                      width: 28,
                      height: 28,
                      backgroundColor: recurrenceDaysByWeek.includes(day.value)
                        ? colors['lightTheme'].black
                        : 'transparent',
                    },
                  ]}
                  onPress={() => {
                    setRecurrenceDaysByWeek((prev) => {
                      if (prev.includes(day.value)) {
                        return prev.filter((d) => d !== day.value);
                      }
                      return [...prev, day.value];
                    });
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: recurrenceDaysByWeek.includes(day.value)
                          ? colors['lightTheme'].white
                          : colors['lightTheme'].black,
                      },
                    ]}
                  >
                    {day.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={[globalStyles.gap16, globalStyles.mT16]}>
            {monthlyRecurrence_DayOptions.map((option) => {
              const isSelected = monthlyRecurrenceDayType === option.key;

              return (
                <TouchableOpacity
                  activeOpacity={0.7}
                  key={option.key}
                  style={[
                    globalStyles.p12,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd8,
                    { borderColor: colors['lightTheme'].textSecondary },
                  ]}
                  onPress={() => setMonthlyRecurrenceDayType(option.key)}
                >
                  <View style={[globalStyles.flexRow]}>
                    <Icon
                      type={'material'}
                      name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                      color={
                        isSelected
                          ? colors['lightTheme'].black
                          : colors['lightTheme'].dimGray
                      }
                      size={22}
                    />
                    <View style={[globalStyles.mL8]}>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {option.title}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesRegular12,
                          {
                            color: colors['lightTheme'].dimGray,
                            maxWidth: ACTUAL_WIDTH * 0.65,
                          },
                        ]}
                      >
                        {option.description}
                      </Text>
                    </View>
                  </View>
                  {isSelected && option.key === 'on_day' && (
                    <TextInput
                      style={[
                        globalStyles.height50,
                        globalStyles.borderWidth1,
                        globalStyles.borderRd8,
                        globalStyles.pH12,
                        globalStyles.ttHovesMedium16,
                        globalStyles.mL32,
                        globalStyles.mT16,
                        {
                          borderColor: colors['lightTheme'].textSecondary,
                          color: colors['lightTheme'].black,
                        },
                      ]}
                      placeholder="Enter count"
                      placeholderTextColor={'#00000066'}
                      value={''}
                      onChangeText={() => {}}
                      keyboardType="numeric"
                    />
                  )}

                  {isSelected && option.key === 'on_the' && (
                    <View style={[globalStyles.mL32]}>
                      {monthlyRecurrence_DropdownOptions.map((opt) => (
                        <View
                          key={opt.key}
                          style={[
                            globalStyles.borderRd8,
                            globalStyles.borderWidth1,
                            globalStyles.flex1,
                            globalStyles.mT16,
                            { borderColor: colors['lightTheme'].textSecondary },
                          ]}
                        >
                          <Dropdown
                            data={opt.data}
                            labelField="label"
                            valueField="value"
                            value={monthlyRecurrenceState[opt.key]}
                            onChange={(item) =>
                              setMonthlyRecurrenceState((prev) => ({
                                ...prev,
                                [opt.key]: item.value,
                              }))
                            }
                            style={[globalStyles.height47, globalStyles.pH12]}
                            itemTextStyle={{
                              fontFamily:
                                globalStyles.ttHovesMedium16.fontFamily,
                              color: colors['lightTheme'].black,
                            }}
                            selectedTextStyle={{
                              fontFamily:
                                globalStyles.ttHovesMedium16.fontFamily,
                              color: colors['lightTheme'].black,
                            }}
                            activeColor={colors['lightTheme'].snowColor}
                            containerStyle={{
                              borderRadius: 8,
                              backgroundColor: colors['lightTheme'].white,
                            }}
                            placeholder=""
                          />
                        </View>
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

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

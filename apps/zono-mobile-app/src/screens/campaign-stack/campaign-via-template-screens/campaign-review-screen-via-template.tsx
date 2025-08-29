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
  ACTUAL_WIDTH,
  DatePickerModal,
} from '@zonofi/zono-app';
import {
  useAppSelector,
  getCurrentChannel,
  CampaignTimingEnum,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import moment from 'moment';
import { TimePickerModal } from 'react-native-paper-dates';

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
  const [assignMember, setAssignMember] = useState<boolean>(false);

  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date>(new Date());
  const [visible, setVisible] = React.useState(false);
  const [time, setTime] = React.useState<Date | null>(null);

  const onDismissDate = React.useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const onConfirmDate = React.useCallback(
    (params) => {
      setOpen(false);
      setDate(params.date);
    },
    [setOpen, setDate],
  );

  const onDismissTime = React.useCallback(() => {
    setVisible(false);
  }, [setVisible]);

  const onConfirmTime = React.useCallback(
    ({ hours, minutes }) => {
      setVisible(false);
      const selected = new Date();
      selected.setHours(hours);
      selected.setMinutes(0);
      setTime(selected);
    },
    [setVisible],
  );

  useEffect(() => {
    setDate(new Date());
    setTime(null);
  }, [campaignTiming]);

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
            leftText={format(date ?? new Date(), 'dd MMM yyyy')}
            rightText={
              time
                ? format(time, 'hh:mm a')
                : format(new Date(new Date().setMinutes(0)), 'hh:mm a')
            }
            leftIcon={<SVGS.CalendarIcon />}
            rightIcon={<SVGS.ClockBlack width={16} height={16} />}
            onLeftPress={() => setOpen(true)}
            onRightPress={() => setVisible(true)}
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
            leftText={format(date ?? new Date(), 'dd MMM yyyy')}
            rightText={
              time
                ? format(time, 'hh:mm a')
                : format(new Date(new Date().setMinutes(0)), 'hh:mm a')
            }
            leftIcon={<SVGS.CalendarIcon />}
            rightIcon={<SVGS.ClockBlack width={16} height={16} />}
            onLeftPress={() => setOpen(true)}
            onRightPress={() => setVisible(true)}
          />
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.mB4,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {'Repeat Every'}
            </Text>
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.gap20,
              ]}
            >
              <TextInput
                style={[
                  globalStyles.height50,
                  globalStyles.borderWidth1,
                  globalStyles.borderRd8,
                  globalStyles.pH12,
                  globalStyles.ttHovesMedium16,
                  {
                    borderColor: colors['lightTheme'].textSecondary,
                    color: colors['lightTheme'].black,
                    width: ACTUAL_WIDTH * 0.5,
                  },
                ]}
                placeholder="Enter..."
                placeholderTextColor="#999"
                // value={''}
                onChangeText={() => {}}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.pV14,
                  globalStyles.pH12,
                  globalStyles.borderRd8,
                  globalStyles.borderWidth1,
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.flex1,
                  { borderColor: colors['lightTheme'].textSecondary },
                ]}
                onPress={() => {}}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {'Day'}
                </Text>
                <Icon
                  type={'simple-line-icon'}
                  name={'arrow-down'}
                  color={colors['lightTheme'].black}
                  size={16}
                />
              </TouchableOpacity>
            </View>
          </View>
          <CampaignReviewOptionPicker
            title={'End Date'}
            leftText={'11 Dec 2024'}
            leftIcon={<SVGS.CalendarIcon />}
            onLeftPress={() => {}}
          />
        </CampaignReviewSwitchCard>

        {/* Assign Team Member */}
        <CampaignReviewSwitchCard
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
        </CampaignReviewSwitchCard>
      </ScrollView>

      <DatePickerModal
        locale="en"
        mode="single"
        visible={open}
        onDismiss={onDismissDate}
        date={date}
        onConfirm={onConfirmDate}
        validRange={{ startDate: moment().subtract(1, 'day').toDate() }}
      />

      <TimePickerModal
        visible={visible}
        onDismiss={onDismissTime}
        onConfirm={onConfirmTime}
        hours={new Date().getHours()}
        minutes={0}
      />
    </ScreenWrapper>
  );
};

import React, { forwardRef, useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import {
  Text,
  Divider,
  GradientButton,
  BottomSheetModalWrapper,
} from '../../common';
import {
  BottomSheetView,
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import moment from 'moment';
import { SVGS } from '../../assets';
import { formatDateTime, formatTo12Hour } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { DateTimePickerComp } from './date-time-picker-component';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

interface ScheduleCampaignModalProps {
  onClose: () => void;
  onSchedulePress: (schedule: {
    startDate: string | undefined;
    endDate: string | undefined;
    startTime: string;
    endTime: string;
  }) => void;
  showLoader?: boolean;
}

export const ScheduleCampaignModal = forwardRef(
  (
    { onClose, onSchedulePress, showLoader }: ScheduleCampaignModalProps,
    ref: React.Ref<BottomSheetModal>
  ) => {
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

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
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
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

    const onBackdropPress = () => {
      setSchedule((prev) => ({
        ...prev,
        startDate: undefined,
        endDate: undefined,
        startTime: '',
        endTime: '',
      }));
      onClose();
    };

    const errorMessage = validateSchedule();

    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={{ backgroundColor: colors['lightTheme'].cloudedPearl }}>
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pB20,
                globalStyles.flexRowAlCenter,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onBackdropPress}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem, globalStyles.pB20]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {Strings.SCHEDULE_CAMPAIGN}
                </Text>
              </View>
            </View>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].mistGray }}
            />
            <View style={[globalStyles.pH16, globalStyles.pV20]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium13,
                  globalStyles.mB15,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.SCHEDULE_CAMPAIGN_INTERVAL}
              </Text>

              {['Start', 'End'].map((type) => (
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
                      width={ACTUAL_WIDTH * 0.56}
                    />
                    <DateTimePickerComp
                      label={`${type} Time`}
                      value={schedule[`${type.toLowerCase()}Time`]}
                      icon={<SVGS.ClockBlack />}
                      onPress={() => toggleTimeModal(type === 'Start')}
                      width={ACTUAL_WIDTH * 0.32}
                    />
                  </View>
                </View>
              ))}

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
            <View
              style={[globalStyles.pH16, globalStyles.pT24, globalStyles.pB10]}
            >
              <GradientButton
                onPress={() => onSchedulePress(schedule)}
                text={Strings.SCHEDULE}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
                disabled={!!errorMessage}
                isLoading={showLoader}
              />
            </View>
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
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

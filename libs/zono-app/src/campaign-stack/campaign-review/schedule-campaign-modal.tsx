import React, { forwardRef, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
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
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';
import { useScheduleDateTime } from '../campiagn-hooks';
import { ScheduleDateTimePicker } from './schedule-date-time-picker';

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

    const {
      schedule,
      modalState,
      toggleDateModal,
      toggleTimeModal,
      onConfirmDate,
      onConfirmTime,
      errorMessage,
      setSchedule,
    } = useScheduleDateTime();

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

              <ScheduleDateTimePicker
                schedule={schedule}
                toggleDateModal={toggleDateModal}
                toggleTimeModal={toggleTimeModal}
                errorMessage={errorMessage}
              />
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

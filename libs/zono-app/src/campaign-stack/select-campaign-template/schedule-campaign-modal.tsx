import { Ref, forwardRef, useCallback, useMemo, useState } from 'react';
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
import moment from 'moment';
import { SVGS } from '../../assets';
import { isEmpty, isUndefined } from 'lodash';
import { formatTo12Hour } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

interface ScheduleCampaignModalProps {
  onBackdropPress: () => void;
}

export const ScheduleCampaignModal = forwardRef(
  (props: ScheduleCampaignModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress } = props;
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

    const [startDate, setStartDate] = useState(undefined);
    const [endDate, setEndDate] = useState(undefined);
    const [dateModalVisible, setDateModalVisible] = useState(false);
    const [isSettingStartDate, setIsSettingStartDate] = useState(true);

    const [timeModalVisible, setTimeModalVisible] = useState(false);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [isSettingStartTime, setIsSettingStartTime] = useState(true);

    const onDismissDateModal = useCallback(() => {
      setDateModalVisible(false);
    }, [setDateModalVisible]);

    const onConfirmDate = useCallback(
      (params) => {
        setDateModalVisible(false);
        if (isSettingStartDate) {
          setStartDate(params.date);
        } else {
          setEndDate(params.date);
        }
      },
      [isSettingStartDate]
    );

    const onDismissTimeModal = useCallback(() => {
      setTimeModalVisible(false);
    }, [setTimeModalVisible]);

    const onConfirmTime = useCallback(
      ({ hours, minutes }) => {
        setTimeModalVisible(false);
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
        const paymentTimeFormatted = formatTo12Hour(timeIn24Hour);
        if (isSettingStartTime) {
          setStartTime(paymentTimeFormatted);
        } else {
          setEndTime(paymentTimeFormatted);
        }
      },
      [isSettingStartTime]
    );

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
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
          <View
            style={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
          >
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
                  {'Schedule Campaign'}
                </Text>
              </View>
            </View>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].mistGray }}
            />

            <View style={[globalStyles.pH16, globalStyles.pV31]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mB4,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {'Start Date & Time'}
              </Text>
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.mB16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    globalStyles.pL12,
                    globalStyles.pV14,
                    globalStyles.borderRd8,
                    globalStyles.borderWidth1,
                    globalStyles.flexRowAlCenter,
                    {
                      width: ACTUAL_WIDTH * 0.56,
                      borderColor: colors['lightTheme'].textSecondary,
                    },
                  ]}
                  onPress={() => {
                    setIsSettingStartDate(true);
                    setDateModalVisible(true);
                  }}
                >
                  <SVGS.CalendarIcon width={18} height={18} />
                  <Text
                    style={[
                      globalStyles.pL12,
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {isUndefined(startDate)
                      ? 'Start Date'
                      : moment(startDate).format('DD MMM YYYY')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    globalStyles.pL12,
                    globalStyles.pV14,
                    globalStyles.borderRd8,
                    globalStyles.borderWidth1,
                    globalStyles.flexRowAlCenter,
                    {
                      width: ACTUAL_WIDTH * 0.32,
                      borderColor: colors['lightTheme'].textSecondary,
                    },
                  ]}
                  onPress={() => {
                    setIsSettingStartTime(true);
                    setTimeModalVisible(true);
                  }}
                >
                  <SVGS.ClockBlack width={18} height={18} />
                  <Text
                    style={[
                      globalStyles.pL12,
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {isEmpty(startTime) ? 'Start Time' : startTime}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mB4,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {'End Date & Time'}
              </Text>
              <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    globalStyles.pL12,
                    globalStyles.pV14,
                    globalStyles.borderRd8,
                    globalStyles.borderWidth1,
                    globalStyles.flexRowAlCenter,
                    {
                      width: ACTUAL_WIDTH * 0.56,
                      borderColor: colors['lightTheme'].textSecondary,
                    },
                  ]}
                  onPress={() => {
                    setIsSettingStartDate(false);
                    setDateModalVisible(true);
                  }}
                >
                  <SVGS.CalendarIcon width={18} height={18} />
                  <Text
                    style={[
                      globalStyles.pL12,
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {isUndefined(endDate)
                      ? 'End Date'
                      : moment(endDate).format('DD MMM YYYY')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    globalStyles.pL12,
                    globalStyles.pV14,
                    globalStyles.borderRd8,
                    globalStyles.borderWidth1,
                    globalStyles.flexRowAlCenter,
                    {
                      width: ACTUAL_WIDTH * 0.32,
                      borderColor: colors['lightTheme'].textSecondary,
                    },
                  ]}
                  onPress={() => {
                    setIsSettingStartTime(false);
                    setTimeModalVisible(true);
                  }}
                >
                  <SVGS.ClockBlack width={18} height={18} />
                  <Text
                    style={[
                      globalStyles.pL12,
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {isEmpty(endTime) ? 'End Time' : endTime}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={[globalStyles.pH16, globalStyles.pV24]}>
              <GradientButton
                onPress={() => {}}
                text={'Schedule'}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
              />
            </View>
            <DatePickerModal
              locale="en"
              mode="single"
              visible={dateModalVisible}
              onDismiss={onDismissDateModal}
              date={isSettingStartDate ? startDate : endDate}
              onConfirm={onConfirmDate}
              saveLabel="apply"
              animationType="slide"
            />
            <TimePickerModal
              visible={timeModalVisible}
              onDismiss={onDismissTimeModal}
              onConfirm={onConfirmTime}
              hours={12}
              minutes={0}
              confirmLabel="apply"
              animationType="slide"
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

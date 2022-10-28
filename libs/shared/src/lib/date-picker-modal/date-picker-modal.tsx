import { colors } from '@zonofi/seller-design-system';
import { fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';

import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { DatePickerModalData } from '../date-picker-modal-data/date-picker-modal-data';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';
import { DatePickerModal as RNDatePickerModal } from 'react-native-paper-dates';
/* eslint-disable-next-line */
export interface DatePickerModalProps {
  // text: string;
  visible: boolean;
  size?: number;
  onPress: () => void;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  // text,
  visible,
  size = 25,
  onPress,
}) => {
  const viewOpacity = useSharedValue(0);

  const show = () => {
    viewOpacity.value = withTiming(1, {
      duration: 200,
      easing: Easing.linear,
    });
  };

  const hide = () => {
    viewOpacity.value = withTiming(0, {
      duration: 200,
      easing: Easing.linear,
    });
  };
  const [currIndex, setCurrIndex] = React.useState(0);

  React.useEffect(() => {
    if (visible) {
      show();
    } else {
      hide();
    }
  }, [visible]);

  const [dateSelection, setDateSelection] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);
  const [range, setRange] = useState({
    startDate: dateSelection.startDate,
    endDate: dateSelection.endDate,
  });
  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setRange({ startDate, endDate });
      setDateSelection({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setRange]
  );
  return (
    <View style={styles.container}>
      <DatePickerModalData
        text={'Today'}
        visible={true}
        onPress={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      <DatePickerModalData
        text={'Yesterday'}
        visible={false}
        onPress={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      <DatePickerModalData
        text={'This Month'}
        visible={false}
        onPress={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      <DatePickerModalData
        text={'This Quarter'}
        visible={false}
        onPress={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      <DatePickerModalData
        text={'This Financial Year'}
        visible={false}
        onPress={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
      <DatePickerModalData
        text={'Select Date Range'}
        visible={false}
        onPress={() => setOpenDateRange(true)}
        displayArrow={true}
      />
      <RNDatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={range.startDate}
        endDate={range.endDate}
        // date={range.date}
        onConfirm={onConfirm}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(8),
    marginVertical: hp(3),
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  downArrow: { alignItems: 'flex-end', width: wp(56) },
  iconContainer: {
    borderStyle: 'solid',
    borderColor: colors.darkGunmetal.primary,
    borderWidth: 1,
    backgroundColor: colors.chineseBlack.color,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

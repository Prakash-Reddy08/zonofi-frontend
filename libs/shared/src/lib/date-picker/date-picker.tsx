import { colors } from '@zonofi/seller-design-system';
import { fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DatePickerBottomModalSheet } from '../date-picker-bottom-modal-sheet/date-picker-bottom-modal-sheet';

/* eslint-disable-next-line */
export interface DatePickerProps {}

export const DatePicker: React.FC<DatePickerProps> = ({}) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  return (
    <TouchableOpacity style={styles.container} onPress={() => presentModal()}>
      <View style={styles.subContainer}>
        <Icon
          type={'material-community'}
          name={'calendar-month'}
          size={20}
          color={colors.manatee.color}
          style={{ marginHorizontal: wp(3) }}
        />
        <Text style={styles.text}>{Strings.DATE_RANGE}</Text>
        <View style={styles.downArrow}>
          <Icon
            type={'entypo'}
            name={'triangle-down'}
            color={colors.manatee.color}
            size={20}
          />
        </View>
      </View>
      <DatePickerBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.onyx.color,
    width: wp(90),
    height: hp(6),
    borderRadius: 6,
    marginHorizontal: wp(2.5),
    marginVertical: hp(2),
    justifyContent: 'center',
  },
  subContainer: {
    flexDirection: 'row',
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  downArrow: { alignItems: 'flex-end', width: wp(56) },
});

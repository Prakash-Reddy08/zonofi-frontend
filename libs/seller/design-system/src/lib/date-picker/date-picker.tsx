import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  FilterType,
  getDateFilters,
  SelectedDateFilterType,
} from '@zonofi/seller-rtk-store';
import { getFormattedDate, useAppSelector } from '@zonofi/seller-utilities';
import moment from 'moment';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { DatePickerModal } from '../date-picker-modal/date-picker-modal';

/* eslint-disable-next-line */
export interface DatePickerProps {
  currentSegment: SelectedDateFilterType;
  variant?: 'large' | 'small';
}

export const DatePicker: React.FC<DatePickerProps> = ({
  currentSegment,
  variant = 'large',
}) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const closeModal = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  const selectedDateFilter = useAppSelector(getDateFilters)[currentSegment];

  const getDisplayText = () => {
    if (selectedDateFilter.type === FilterType.SELECT_DATE_RANGE) {
      if (variant === 'small') {
        return `${getFormattedDate(
          moment(
            selectedDateFilter.startDate,
            'YYYY-MM-DD hh:mm:ss'
          ).toString(),
          'short-with-year'
        )} - \n${getFormattedDate(
          moment(selectedDateFilter.endDate, 'YYYY-MM-DD hh:mm:ss').toString(),
          'short-with-year'
        )}`;
      } else {
        return `${getFormattedDate(
          moment(
            selectedDateFilter.startDate,
            'YYYY-MM-DD hh:mm:ss'
          ).toString(),
          'short-with-year'
        )} - ${getFormattedDate(
          moment(selectedDateFilter.endDate, 'YYYY-MM-DD hh:mm:ss').toString(),
          'short-with-year'
        )}`;
      }
    }
    return selectedDateFilter.type;
  };

  switch (variant) {
    case 'large':
      return (
        <TouchableOpacity
          style={styles.container}
          onPress={() => presentModal()}
        >
          <View style={styles.subContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Icon
                type={'material-community'}
                name={'calendar-month'}
                size={20}
                color={colors.manatee.color}
                style={{ marginHorizontal: wp(3) }}
              />
              <Text style={styles.text}>
                {`${Strings.DATE_RANGE}: `}
                <Text style={styles.boldText}>{getDisplayText()}</Text>
              </Text>
            </View>
            <Icon
              type={'entypo'}
              name={'triangle-down'}
              color={colors.manatee.color}
              size={20}
              style={{ marginHorizontal: wp(3) }}
            />
          </View>
          <DatePickerModal
            ref={bottomSheetModalRef}
            closeModal={closeModal}
            currentSegment={currentSegment}
          />
        </TouchableOpacity>
      );
    case 'small':
      return (
        <TouchableOpacity
          style={[
            styles.container,
            {
              width: wp(35),
              height:
                selectedDateFilter.type === FilterType.SELECT_DATE_RANGE
                  ? hp(6)
                  : hp(4),
            },
          ]}
          onPress={() => presentModal()}
        >
          <View
            style={[
              styles.subContainer,
              { paddingHorizontal: wp(3), alignItems: 'center' },
            ]}
          >
            <Text style={[styles.text, { color: colors.white.color }]}>
              {getDisplayText()}
            </Text>
            <Icon
              type={'material-community'}
              name={'calendar-month'}
              size={20}
              color={colors.manatee.color}
            />
          </View>
          <DatePickerModal
            ref={bottomSheetModalRef}
            closeModal={closeModal}
            currentSegment={currentSegment}
          />
        </TouchableOpacity>
      );
    default:
      return (
        <TouchableOpacity
          style={styles.container}
          onPress={() => presentModal()}
        >
          <View style={styles.subContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Icon
                type={'material-community'}
                name={'calendar-month'}
                size={20}
                color={colors.manatee.color}
                style={{ marginHorizontal: wp(3) }}
              />
              <Text style={styles.text}>
                {`${Strings.DATE_RANGE}: `}
                <Text style={styles.boldText}>{getDisplayText()}</Text>
              </Text>
            </View>
            <Icon
              type={'entypo'}
              name={'triangle-down'}
              color={colors.manatee.color}
              size={20}
              style={{ marginHorizontal: wp(3) }}
            />
          </View>
          <DatePickerModal
            ref={bottomSheetModalRef}
            closeModal={closeModal}
            currentSegment={currentSegment}
          />
        </TouchableOpacity>
      );
  }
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
    justifyContent: 'space-between',
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 14,
    color: colors.white.color,
  },
});

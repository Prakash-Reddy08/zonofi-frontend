import _ from 'lodash';
import moment from 'moment';
import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

export enum DateTimePickerVariants {
  SINGLE = 'single',
  RANGE = 'range',
  TIME = 'time',
  DATETIME = 'date-time',
}

/* eslint-disable-next-line */
export interface DateTimePickerProps {
  variant?: DateTimePickerVariants;
  displayFormat: string;
  label?: string;
  setValue?: (value: string) => void;
  valueFormat?: string;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  variant = DateTimePickerVariants.DATETIME,
  displayFormat,
  label,
  setValue,
  valueFormat,
}) => {
  const [focus, setFocus] = useState({ date: false, time: false });
  const [displayValue, setDisplayValue] = useState('');
  const [time, setTime] = useState({ hours: 0, minutes: 0 });
  const [date, setDate] = useState(new Date());
  const [range, setRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const onDismiss = useCallback(() => {
    setFocus({ date: false, time: false });
  }, [setFocus]);

  const onConfirmTime = useCallback(
    ({ hours, minutes }) => {
      setTime({
        hours: hours,
        minutes: minutes,
      });
      setFocus({ date: false, time: false });
    },
    [setTime, setFocus]
  );

  const onConfirmSingle = useCallback(
    ({ date }) => {
      setDate(date);
      if (variant === DateTimePickerVariants.SINGLE) {
        setFocus({ date: false, time: false });
      } else {
        setFocus({ date: false, time: true });
      }
    },
    [setDate, setFocus]
  );

  const onConfirmRange = useCallback(
    ({ startDate, endDate }) => {
      setRange({ startDate: startDate, endDate: endDate });
      setFocus({ date: false, time: false });
    },
    [setRange, setFocus]
  );

  useEffect(() => {
    setDisplayValue(formatValue(displayFormat));
    if (valueFormat && setValue) {
      setValue(formatValue(valueFormat));
    }
  }, [date, time, range]);

  const formatValue = (format: string) => {
    if (variant === DateTimePickerVariants.SINGLE) {
      return moment(date).format(format);
    } else if (variant === DateTimePickerVariants.RANGE) {
      return `${moment(range.startDate).format(format)} to ${moment(
        range.endDate
      ).format(format)}`;
    } else if (variant === DateTimePickerVariants.TIME) {
      return moment(`${time.hours}:${time.minutes}`, 'h:m').format(format);
    } else {
      return moment(
        `${moment(date).format('DD-MM-YY')} ${time.hours}:${time.minutes}`,
        'DD-MM-YYYY h:m'
      ).format(format);
    }
  };

  return (
    <View style={{ marginVertical: hp(1) }}>
      <TouchableOpacity
        style={styles.container}
        onPress={() => {
          setFocus(
            variant === DateTimePickerVariants.TIME
              ? { ...focus, time: true }
              : { ...focus, date: true }
          );
        }}
      >
        <TextInput
          label={<Text style={styles.regularText14Grey}>{label}</Text>}
          theme={{
            colors: {
              primary: colors.transparent.color,
              text: colors.white.color,
              accent: colors.transparent.color,
              background: colors.transparent.color,
            },
            fonts: {
              regular: styles.boldText16,
            },
          }}
          value={displayValue}
          editable={false}
          style={{ width: '80%' }}
          underlineColor={colors.transparent.color}
        />
        <Icon
          name="calendar"
          type="feather"
          size={15}
          color={colors.manatee.color}
        />
      </TouchableOpacity>
      <TimePickerModal
        locale="en"
        visible={focus.time}
        onDismiss={onDismiss}
        onConfirm={onConfirmTime}
      />
      {variant === DateTimePickerVariants.RANGE ? (
        <DatePickerModal
          locale="en"
          mode="range"
          visible={focus.date}
          onDismiss={onDismiss}
          startDate={range.startDate}
          endDate={range.endDate}
          onConfirm={onConfirmRange}
        />
      ) : (
        <DatePickerModal
          locale="en"
          mode="single"
          visible={focus.date}
          onDismiss={onDismiss}
          date={date}
          onConfirm={onConfirmSingle}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 10,
    paddingRight: wp(2),
    paddingLeft: wp(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: colors.onyx.color,
  },
  regularText14Grey: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
  },
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 3,
    marginVertical: 3,
    alignItems: 'center',
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 25,
  },
  list: {
    maxHeight: hp(30),
    position: 'absolute',
    backgroundColor: colors.onyx.color,
    width: '100%',
    borderColor: colors.manatee.color,
    borderRadius: 1,
  },
});

export default DateTimePicker;

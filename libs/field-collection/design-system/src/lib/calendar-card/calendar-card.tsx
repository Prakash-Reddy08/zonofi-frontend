import { fontConfig } from '@zonofi/zono-money-design-system';
import { CalendarCarouselObject } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { CalendarCarousel } from '../calendar-carousel/calendar-carousel';
import { colors } from '../colors/colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import moment from 'moment';

/* eslint-disable-next-line */
export interface CalendarCardProps {
  getCurrentDate: (date: string) => void;
}

export const CalendarCard: React.FC<CalendarCardProps> = ({
  getCurrentDate,
}) => {
  const daysInMonth = moment().daysInMonth();
  const startOfMonth = moment().startOf('month');
  const [days, setDays] = React.useState<CalendarCarouselObject[]>([]);
  const month = moment().format('MMMM, YYYY');
  const selectedMonth = moment().format('MM');
  const selectedYear = moment().format('YYYY');
  const today = moment().format('DD');
  const dayRef = React.useRef(today);
  const [show, setShow] = React.useState({ show: false, currentDay: today });

  const getAllDays = () => {
    let days: string[] = [];
    for (let i = 0; i < daysInMonth; i = i + 1) {
      days.push(startOfMonth.format('DD'));
      startOfMonth.add(1, 'days');
    }
    return days;
  };

  React.useEffect(() => {
    const listOfDays = getAllDays();
    const curretDate = moment().format('DD');
    const list: CalendarCarouselObject[] = listOfDays.map((value) => {
      return {
        date: value.length === 1 ? '0' + value : value,
        day: value === curretDate ? 'Today' : '',
      };
    });
    setDays(list);
  }, []);

  const toggle = () => {
    if (show.show) {
      setShow({ currentDay: dayRef.current, show: false });
    } else {
      setShow({ ...show, show: true });
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.monthContainer, { marginBottom: show.show ? 0 : hp(2) }]}
        onPress={toggle}
      >
        <Text style={styles.month}>{month}</Text>
        <Icon
          name={`chevron-${show.show ? 'up' : 'down'}`}
          type="entypo"
          color="white"
          size={15}
          style={{ paddingLeft: wp(1) }}
        />
      </TouchableOpacity>
      {show.show && (
        <CalendarCarousel
          count={7}
          days={days}
          focusDay={show.currentDay}
          height={hp(12)}
          width={wp(100)}
          getCurrentDay={(currentDay) => {
            dayRef.current = currentDay;
            getCurrentDate(`${selectedYear}-${selectedMonth}-${currentDay}`);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    alignItems: 'center',
    borderRadius: 10,
  },
  monthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(1.5),
  },
  month: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
});

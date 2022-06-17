import { BottomNavigationStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {
  CalendarCarousel,
  colors,
} from '@zonofi/field-collection-design-system';
import { CalendarCarouselObject } from '@zonofi/helpers';
import moment from 'moment';
import { Card } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { fontConfig } from '@zonofi/design-system';

export const CollectionScreen: React.FC<
  BottomNavigationStackNavProps<'CollectionScreen'>
> = () => {
  const [days, setDays] = React.useState<CalendarCarouselObject[]>([]);
  const daysInMonth = moment().daysInMonth();
  const startOfMonth = moment().startOf('month');
  const month = moment().format('MMMM, YYYY');

  const getAllDays = () => {
    let days: string[] = [];
    for (let i = 0; i < daysInMonth; i = i + 1) {
      console.log(startOfMonth.format('DD'));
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
  return (
    <View
      style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center' }}
    >
     
    </View>
  );
};

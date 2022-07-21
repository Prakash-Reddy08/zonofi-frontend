import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { View, StyleSheet } from 'react-native';
import { DayBookSummaryCardType, Strings } from '@zonofi/helpers';
import {
  CalendarCard,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { ScrollView } from 'react-native-gesture-handler';
import moment from 'moment';
import { DayBookSummaryCard } from '@zonofi/field-collection-home-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const DayBookScreen: React.FC<
  BottomNavigationStackNavProps<'DayBookScreen'>
> = () => {
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const daybookList = [
    {
      header: Strings.COLLECTION,
      amount: 12400,
      type: DayBookSummaryCardType.COLLECTION,
    },
    {
      header: Strings.CHECK_INS,
      amount: 12400,
      type: DayBookSummaryCardType.CHECKINS,
    },
    {
      header: Strings.TOTAL_PENDING_INVOICE,
      amount: 12400,
      type: DayBookSummaryCardType.PENDINGINVOICE,
    },
  ];

  return (
    <GradientView style={styles.container}>
      <ScrollView>
        <View style={styles.calendarContainer}>
          <CalendarCard
            getCurrentDate={(date) => {
              setSelectedDate(date);
            }}
          />
        </View>
        {daybookList.map((item, index) => {
          return (
            <DayBookSummaryCard
              type={item.type}
              amount={item.amount}
              header={item.header}
            />
          );
        })}
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  calendarContainer: { marginVertical: wp(4) },
});

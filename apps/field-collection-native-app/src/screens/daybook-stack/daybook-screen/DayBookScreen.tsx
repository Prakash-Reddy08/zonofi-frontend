import React from 'react';
import { DayBookStackNavProps } from '../../../navigation';
import { View, StyleSheet } from 'react-native';
import { DayBookSummaryCardType, FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import {
  CalendarCard,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { ScrollView } from 'react-native-gesture-handler';
import moment from 'moment';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { DayBookSummaryCard } from '@zonofi/field-collection-daybook-stack';

export const DayBookScreen: React.FC<
  DayBookStackNavProps<'DayBookScreen'>
> = ({navigation}) => {
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const navigateToReportScreen=()=>{ 
    navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOK_COLLECTION_REPORT_SCREEN)
  };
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
        <DayBookSummaryCard
          type={DayBookSummaryCardType.COLLECTION}
          amount={12400}
          header={Strings.COLLECTION}
          onPress={navigateToReportScreen}
        />
        <DayBookSummaryCard
          type={DayBookSummaryCardType.CHECKINS}
          amount={12400}
          header={Strings.CHECK_INS}
        />
        <DayBookSummaryCard
          type={DayBookSummaryCardType.PENDINGINVOICE}
          amount={12400}
          header={Strings.TOTAL_PENDING_INVOICE}
        />
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  calendarContainer: { marginVertical: wp(4) },
});

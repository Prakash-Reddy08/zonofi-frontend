import React, { useContext, useState } from 'react';
import moment from 'moment';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker } from 'react-date-range';
import './style.css';
import {
  colors,
  getCurrentFinancialYearDates,
  ThemeContext,
} from '@zonofi/shared';
import { addDays, subDays } from 'date-fns';

export interface DateRangeCalenderProps {
  getRangeDates?: (fromDate: string, toDate: string) => void;
  openDialog?: boolean;
  closeDialog?: () => void;
}

const DateRangeCalendar: React.FC<DateRangeCalenderProps> = ({
  getRangeDates,
  closeDialog,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
    key: 'selection',
  });
  let dateDifference =
    moment(selectionRange.endDate).diff(
      moment(selectionRange.startDate),
      'days'
    ) + 1;
  const onChange = (ranges) => {
    console.log(ranges);
  };

  const convertToDDMMYYYFormat = (date: Date | string) => {
    return moment(date).format('DD/MM/YYYY');
  };
  const handleOnChange = (ranges) => {
    const { selection } = ranges;
    onChange(selection);
    setSelectionRange(selection);
  };
  return (
    <View
      style={[
        {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '5px',
          position: 'relative',
          borderRadius: 8,
        },
      ]}
    >
      <div
        style={{
          position: 'absolute',
          left: -680,
          right: 0,
          bottom: 0,
          top: '20px',
          zIndex: 200,
          borderRadius: '4px',
          flexDirection: 'column',
        }}
      >
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: 705,
            justifyContent: 'space-between',
            marginTop: 30,
            backgroundColor: theme.filter.header,
            paddingVertical: 10,
          }}
        >
          {' '}
          <View>
            <Text
              style={{
                paddingLeft: 10,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
              }}
            >
              {moment(selectionRange.startDate).format('DD MMMM YYYY')} -{' '}
              {moment(selectionRange.endDate).format('DD MMMM YYYY')}
            </Text>
          </View>
          <View
            style={{ display: 'flex', flexDirection: 'row', paddingRight: 10 }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
              }}
            >
              Selected:
            </Text>
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
              }}
            >
              {dateDifference > 1
                ? `${dateDifference} days`
                : `${dateDifference} day`}
            </Text>
          </View>
        </View>
        <DateRangePicker
          onChange={handleOnChange}
          moveRangeOnFirstSelection={false}
          months={2}
          ranges={[selectionRange]}
          showDateDisplay={false}
          fixedHeight={true}
          rangeColors={[colors.blueGray.color]}
          color="white"
          direction="horizontal"
          showMonthAndYearPickers={false}
          showPreview={false}
        />
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: 704,
            justifyContent: 'space-between',
            paddingVertical: 10,
            backgroundColor: theme.filter.header,
          }}
        >
          <Pressable
            style={{
              width: '85px',
              height: '32px',
              alignSelf: 'center',
              borderRadius: 6,
              paddingRight: 20,
            }}
            onPress={() => {
              setSelectionRange({
                startDate: new Date(moment().format('YYYY-MM-DD')),
                endDate: new Date(moment().format('YYYY-MM-DD')),
                key: 'selection',
              });
            }}
          >
            <Text
              style={{
                paddingLeft: 25,
                color: '#4481B4',
                fontFamily: 'Segoe UI, Bold',
                fontSize: 14,
                textAlign: 'center',
              }}
            >
              Today
            </Text>
          </Pressable>
          <Pressable
            style={{
              width: '62px',
              height: '32px',
              alignSelf: 'center',
              borderRadius: 6,
              paddingRight: 20,
            }}
            onPress={() => {
              getRangeDates(
                convertToDDMMYYYFormat(selectionRange.startDate),
                convertToDDMMYYYFormat(selectionRange.endDate)
              );
              closeDialog();
            }}
          >
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                width: '62px',
                height: '32px',
                justifyContent: 'center',
                alignSelf: 'center',
                borderRadius: 3,
              }}
            >
              <TouchableOpacity
                style={{
                  alignSelf: 'center',
                  width: '100%',
                  height: '100%',
                  borderRadius: 6,
                  justifyContent: 'center',
                }}
                onPress={() => {
                  getRangeDates(
                    convertToDDMMYYYFormat(selectionRange.startDate),
                    convertToDDMMYYYFormat(selectionRange.endDate)
                  );
                  closeDialog();
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontFamily: 'Segoe UI, Bold',
                    fontSize: 14,
                    textAlign: 'center',
                  }}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </Pressable>
        </View>
      </div>
    </View>
  );
};

const styles = StyleSheet.create({});

export default DateRangeCalendar;

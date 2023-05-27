import React, { useContext, useState } from 'react';
import moment from 'moment';
import {
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker } from 'react-date-range';
import Icon from 'react-native-easy-icon';
import './style.css';
import {
  colors,
  ThemeContext,
} from '@zonofi/shared';

export interface DateRangeCalenderProps {
  getRangeDates?: (fromDate: string | Date, toDate: string | Date) => void;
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
  const dateDifference =
    moment(selectionRange.endDate).diff(
      moment(selectionRange.startDate),
      'days'
    ) + 1;

  const convertToDDMMYYYFormat = (date: Date | string) => {
    return moment(date).format('DD/MM/YYYY');
  };
  const handleOnChange = (ranges) => {
    const { selection } = ranges;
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
          top: 0,
          zIndex: 42000,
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
            zIndex: 42000,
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
                marginRight: 10,
              }}
            >
              {dateDifference > 1
                ? `${dateDifference} days`
                : `${dateDifference} day`}
            </Text>
            <Icon
              type={'antdesign'}
              name={'close'}
              color={colors.manatee.color}
              size={20}
              onPress={closeDialog}
            />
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
          direction="horizontal"
          showMonthAndYearPickers={false}
          showPreview={false}
          color={theme.primary}
          className={theme.enableEdit ? 'darkModeCalenderWrapper' : 'lightModeCalenderWrapper'}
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
              getRangeDates && getRangeDates(
                convertToDDMMYYYFormat(selectionRange.startDate),
                convertToDDMMYYYFormat(selectionRange.endDate)
              );
              closeDialog && closeDialog();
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
                  getRangeDates && getRangeDates(
                    convertToDDMMYYYFormat(selectionRange.startDate),
                    convertToDDMMYYYFormat(selectionRange.endDate)
                  );
                  closeDialog && closeDialog();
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

export default DateRangeCalendar;

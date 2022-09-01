import React, {memo} from 'react';
import {View, Text} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
// import {Calendar, LocaleConfig} from 'react-native-calendars';
import moment from 'moment';
import {useTheme} from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';

import {isWeb} from '../../Common/Utils/config';

// LocaleConfig.locales[LocaleConfig.defaultLocale].dayNamesShort = [
//   'S',
//   'M',
//   'T',
//   'W',
//   'T',
//   'F',
//   'S',
// ];
const isWebPlatform = isWeb();

const MonthView = props => {
  const theme = useTheme() as any;
  const {
    selectedDate,
    setSelectedDate,
    currentMonth,
    setCurrentMonth,
    monthCount,
  } = props;
  const {fonts} = theme;

  const onDayPress = day => {
    setSelectedDate(day.dateString);
  };

  const renderArrow = direction => {
    const name: any = `keyboard-arrow-${direction}`;
    return (
      <MaterialIcons
        style={styles.iconStyle}
        name={name}
        color={'#b5b5be'}
        size={16}
      />
    );
  };

  const onMonthChange = month => {
    setCurrentMonth(`${month.year}-${month.month}`);
  };

  const getDots = count => {
    const limit = count > 3 ? 3 : count;
    return new Array(limit).fill(0).map(l => ({color: '#64e6ba'}));
  };

  const getMarkedDates = monthCount => {
    const data = {};
    const temp = monthCount?.forEach(event => {
      const key = event.createdDate;
      data[key] = {
        marked: true,
        selected: selectedDate === key,
        dots: getDots(event.count),
      };
    });
    return data;
  };

  const renderCustomHeader = () => {
    const date = moment(currentMonth, 'YYYY-MM');
    const month = date.format('MMMM');
    const year = date.format('YYYY');
    return (
      <View style={styles.customHeaderView}>
        <Text style={[styles.customHeaderMonth, fonts.regular]}>
          {' '}
          {month.toUpperCase()}{' '}
        </Text>
        <Text style={[styles.customHeaderYear, fonts.regular]}> {year} </Text>
      </View>
    );
  };

  const maxDate = moment().format('YYYY-MM-DD');
  const markedDates = getMarkedDates(monthCount);
  return (
    <>
      {renderCustomHeader()}
      {/* <Calendar
        current={selectedDate}
        hideExtraDays={true}
        monthFormat={'MMMM yyyy'}
        renderArrow={renderArrow}
        onMonthChange={onMonthChange}
        enableSwipeMonths={true}
        markedDates={{
          [selectedDate]: {
            selected: true,
          },
          ...markedDates,
        }}
        markingType={'multi-dot'}
        maxDate={maxDate}
        // renderHeader={() => {}}
        onDayPress={onDayPress}
        theme={{
          backgroundColor: 'transparent',
          calendarBackground: 'transparent',
          textSectionTitleColor: '#b6c1cd',
          textSectionTitleDisabledColor: '#d9e1e8',
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#ffffff',
          dayTextColor: '#ffffff',
          textDisabledColor: '#666',
          dotColor: '#00adf5',
          selectedDotColor: '#ffffff',
          arrowColor: 'orange',
          disabledArrowColor: '#d9e1e8',
          monthTextColor: '#64e6ba',
          indicatorColor: 'blue',
          textDayFontFamily: fonts.regular.fontFamily,

          //@ts-ignore
          selectedTextDayFontFamily: fonts.bold.fontFamily,
          textMonthFontFamily: fonts.regular.fontFamily,
          textDayHeaderFontFamily: fonts.semiBold.fontFamily,
          textDayFontWeight: '300',
          selectedTextDayFontWeight: '900',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 15,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 12,
          'stylesheet.calendar.header': {
            header: {
              flexDirection: 'row',
              justifyContent: 'flex-end',
              marginRight: 17,
              marginTop: 20,
              marginBottom: isWebPlatform ? 29 : 57,
              alignItems: 'flex-end',
            },
            arrow: {
              marginLeft: 12,
            },
            week: {
              marginTop: 7,
              marginBottom: isWebPlatform ? 18 : 14,
              flexDirection: 'row',
              justifyContent: 'space-around',
            },
          },
          'stylesheet.day.basic': {
            selected: {
              backgroundColor: '#e85b49',
              borderRadius: 2,
            },
            base: {
              width: 38,
              height: 42,
              alignItems: 'center',
            },
          },
        }}
      /> */}
    </>
  );
};

const styles = EStyleSheet.create({
  iconStyle: {
    borderColor: '#b5b5be',
    borderWidth: 1,
    borderRadius: 4,
    height: 27,
    width: 27,
    justifyContent: 'center',
    textAlign: 'center',
    paddingTop: 5,
  },
  customHeaderView: {
    position: 'absolute',
    top: 64,
    marginLeft: 15,
  },
  customHeaderMonth: {
    color: '#64e6ba',
    fontSize: 24,
    letterSpacing: 4.8,
  },
  customHeaderYear: {
    color: '#64e6ba',
    fontSize: 14,
    letterSpacing: 2.8,
    marginLeft: 5,
  },
});

const preventReRender = (prevProps, nextProps) => {
  const isSameMonth = prevProps.currentMonth === nextProps.currentMonth;
  const isSameMonthCount =
    JSON.stringify(prevProps.monthCount) ===
    JSON.stringify(nextProps.monthCount);
  const isSameSelectedDate = prevProps.selectedDate === nextProps.selectedDate;
  return isSameMonth && isSameMonthCount && isSameSelectedDate;
};

export default memo(MonthView, preventReRender);

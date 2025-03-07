import React, { useContext, useState } from 'react';
import moment from 'moment';
import { Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker, RangeKeyDict } from 'react-date-range';
import './date-range-calendar.scss';
import {
  dispatch,
  updateAppliedFilters,
  updateCalendarInputItem,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { colors } from '../colors/colors';
import { ThemeContext } from '../contexts/ThemeContext';
import { Environment } from '../types';

export interface DateRangeCalenderProps {
  startDate: Date;
  endDate: Date;
  setDateSelectionRange: (value: { startDate: Date; endDate: Date }) => void;
  closeDialog: () => void;
  isGlobal?: boolean;
  defaultDateRange?: {
    startDate: Date;
    endDate: Date;
  };
  maxDate?: Date;
}

export const DateRangeCalendar: React.FC<DateRangeCalenderProps> = ({
  startDate,
  endDate,
  setDateSelectionRange,
  closeDialog,
  isGlobal = true,
  defaultDateRange,
  maxDate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [selectionRange, setSelectionRange] = useState({
    startDate: startDate,
    endDate: endDate,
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
  const handleOnChange = (date: RangeKeyDict) => {
    setSelectionRange({
      startDate: date['selection'].startDate ?? startDate,
      endDate: date['selection'].endDate ?? endDate,
      key: 'selection',
    });
  };

  const onConfirm = () => {
    setDateSelectionRange &&
      setDateSelectionRange({
        startDate: selectionRange.startDate,
        endDate: selectionRange.endDate,
      });

    if (isGlobal) {
      if (
        moment(selectionRange.startDate).format('YYYY-MM-DD') !==
          moment().subtract(30, 'days').format('YYYY-MM-DD') ||
        moment(selectionRange.endDate).format('YYYY-MM-DD') !==
          moment().format('YYYY-MM-DD')
      ) {
        dispatch(
          updateCalendarInputItem({
            key: `${moment(selectionRange.startDate).format(
              'DD MMMM YYYY'
            )} - ${moment(selectionRange.endDate).format('DD MMMM YYYY')}`,
            value: 'Applied Date',
          })
        );
        dispatch(updateAppliedFilters());
      } else {
        dispatch(
          updateCalendarInputItem({
            key: '',
            value: '',
          })
        );
        dispatch(updateAppliedFilters());
      }
    }
    closeDialog && closeDialog();
  };

  return (
    <View
      style={[
        {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 5,
          position: 'relative',
          borderRadius: 8,
          zIndex: 42000,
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
          zIndex: 420,
          boxShadow: '0px 2px 3px #0000000D',
          borderRadius: '4px',
          flexDirection: 'column',
          backgroundColor: theme.filter.header,
          // marginTop: 17.5,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: theme.enableEdit ? 'rgb(41, 41, 51)' : '#C9CCD680',
          height: 467,
          width: 705,
        }}
        className="seller-design-system-date-range-calendar"
      >
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: 705,
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 6,
            height: 48,
            zIndex: 420,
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
                ...theme.fontConfig.semiBold,
              }}
            >
              {moment(selectionRange.startDate).format('DD MMMM YYYY')} -{' '}
              {moment(selectionRange.endDate).format('DD MMMM YYYY')}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                color: '#82807f',
                fontSize: 14,
                marginRight: 6,
                ...theme.fontConfig.semiBold,
              }}
            >
              Selected:
            </Text>
            <Text
              style={{
                color: theme.text.primary,
                ...theme.fontConfig.semiBold,
                fontSize: 14,
                marginRight: 10,
              }}
            >
              {dateDifference > 1
                ? `${dateDifference} days`
                : `${dateDifference} day`}
            </Text>
          </View>
        </View>
        <View
          style={{
            width: '100%',
            height: 1,
            backgroundColor: theme.enableEdit
              ? 'rgb(41, 41, 51)'
              : theme.filter.divider,
          }}
        />
        <DateRangePicker
          onChange={handleOnChange}
          moveRangeOnFirstSelection={false}
          months={2}
          ranges={[selectionRange]}
          showDateDisplay={false}
          fixedHeight={true}
          rangeColors={[
            theme.enableEdit
              ? colors.venetianRed.color
              : colors.steelBlue.color,
          ]}
          direction="horizontal"
          showMonthAndYearPickers={false}
          showPreview={false}
          color={theme.primary}
          className={
            isZonoDigital
              ? 'zonoDigitalCalenderWrapper'
              : 'lightModeCalenderWrapper'
          }
          classNames={{
            monthAndYearPickers: 'drcMonthDateYearPickers',
          }}
          maxDate={maxDate}
        />
        <View
          style={{
            width: '100%',
            height: 1,
            backgroundColor: theme.enableEdit
              ? 'rgb(41, 41, 51)'
              : theme.filter.divider,
          }}
        />
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            maxHeight: 42,
            width: 704,
            marginTop: 18,
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: theme.filter.header,
          }}
        >
          <TouchableOpacity
            style={{
              width: 85,
              height: 32,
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
                color: theme.secondary,
                fontSize: 14,
                textAlign: 'center',
                textDecorationLine: 'underline',
                ...theme.fontConfig.semiBold,
              }}
            >
              Today
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: 85,
              height: 32,
            }}
            onPress={() => {
              setSelectionRange({
                startDate:
                  defaultDateRange?.startDate ??
                  new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
                endDate:
                  defaultDateRange?.endDate ??
                  new Date(moment().format('YYYY-MM-DD')),
                key: 'selection',
              });
            }}
          >
            <Text
              style={{
                paddingLeft: 25,
                color: theme.secondary,
                fontSize: 14,
                textAlign: 'center',
                textDecorationLine: 'underline',
                ...theme.fontConfig.semiBold,
              }}
            >
              Clear
            </Text>
          </TouchableOpacity>
          <View
            style={{
              flexDirection: 'row',
              marginBottom: -15,
              height: 50,
            }}
          >
            <TouchableOpacity
              style={{
                marginRight: 12,
                width: 62,
                height: 32,
                borderRadius: 6,
              }}
              onPress={closeDialog}
            >
              <Text
                style={{
                  color: '#82807f',
                  fontSize: 14,
                  textAlign: 'center',
                  ...theme.fontConfig.semiBold,
                }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ marginTop: -9 }} onPress={onConfirm}>
              <LinearGradient
                colors={Object.values(theme.gradientButton)}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  width: 62,
                  height: 32,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 3,
                  marginRight: 10,
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontSize: 14,
                    textAlign: 'center',
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  Done
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </div>
    </View>
  );
};

export default DateRangeCalendar;

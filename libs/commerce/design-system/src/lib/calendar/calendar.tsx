import React, { useContext, useState } from 'react';
import moment from 'moment';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker, RangeKeyDict } from 'react-date-range';
import {
  colors,
  getCurrentFinancialYearDates,
  ThemeContext,
} from '@zonofi/shared';

import './style.css';

/* eslint-disable-next-line */
export interface CalendarProps {
  startDate: Date;
  endDate: Date;
  setDateSelectionRange: (value: { startDate: Date; endDate: Date }) => void;
  setDateRange: (state: boolean) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  startDate,
  endDate,
  setDateSelectionRange,
  setDateRange,
}) => {
  const [openModal, setOpenModal] = useState(false);
  const fiscalYear = getCurrentFinancialYearDates();
  const fiscalEnd = new Date(
    moment(fiscalYear.fiscalEnd, 'DD/MM/YYYY').toISOString()
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectionRange, setSelectionRange] = useState({
    startDate: startDate,
    endDate: endDate,
    key: 'selection',
  });

  const handleSelect = (date: RangeKeyDict) => {
    setSelectionRange({
      startDate: date['selection'].startDate ?? startDate,
      endDate: date['selection'].endDate ?? endDate,
      key: 'selection',
    });
  };

  const onConfirm = () => {
    setOpenModal(false);
    setDateSelectionRange({
      startDate: selectionRange.startDate,
      endDate: selectionRange.endDate,
    });
    setDateRange(true);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '5px',
        position: 'relative',
      }}
    >
      <div
        className={'dateRangeInput'}
        style={{
          width: '21.5rem',
          flex: 1,
          flexDirection: 'row',
          height: 40,
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: theme.enableEdit ? '#21222b ' : '#4481B41A',
          borderColor: theme.enableEdit ? '#474747' : '#4381B366',
          borderStyle: 'solid',
          borderWidth: 1,
          borderRadius: 6,
          paddingLeft: 6,
          paddingRight: 6,
        }}
        onClick={() => setOpenModal(!openModal)}
      >
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <Icon
            type="antdesign"
            name="calendar"
            size={20}
            color={theme?.enableEdit ? '#9295a5' : theme.secondary}
          />
          <div
            className={'dateRangeInputContent'}
            style={{
              // color: colors.manatee.color,
              color: theme.text.primary,
              fontSize: '14px',
              paddingRight: '5px',
              paddingLeft: '12px',
            }}
          >
            {`${moment(startDate).format('DD MMM YYYY')} • ${moment(
              endDate
            ).format('DD MMM YYYY')}`}
          </div>
        </div>
        <Icon
          type="material"
          name="edit"
          size={24}
          color={colors.manatee.color}
        />
      </div>
      {openModal && (
        <>
          <TouchableOpacity
            onPress={() => {
              setOpenModal(false);
            }}
            style={[
              {
                position: 'absolute',
                height: '180vh',
                width: '100vw',
              },
            ]}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              top: '42px',

              zIndex: 2200,
              backgroundColor: theme.enableEdit
              ? '#21222b'
              : theme.primary,
              border: theme.enableEdit ? 'none' : '1px solid #C9CCD680',
              boxShadow: '0px 0px 20px #0000000A',
              borderRadius: 10,  
              height: 424,
              minWidth: '21.5rem',
              flexDirection: 'column',
              paddingLeft: 6,
              paddingRight: 6,
            }}
          >
            <DateRangePicker
              ranges={[selectionRange]}
              onChange={handleSelect}
              showMonthAndYearPickers={false}
              rangeColors={[
                theme.enableEdit
                  ? colors.venetianRed.color
                  : colors.steelBlue.color,
              ]}
              maxDate={fiscalEnd}
              className={theme.enableEdit
                ? 'darkModeCalenderWrapper'
                : 'lightModeCalenderWrapper'}
            />
            <span
              style={{
                backgroundColor: 'transparent',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={styles.linearGradient}
              >
                <Button
                  uppercase={false}
                  style={[styles.loginButton]}
                  onPress={onConfirm}
                >
                  <Text
                    style={[{ color: colors.white.color, letterSpacing: 0 }]}
                  >
                    Confirm
                  </Text>
                </Button>
              </LinearGradient>
            </span>
          </div>
        </>
      )}
    </div>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: 4,
    marginBottom: 10,
    marginTop: -10,
  },
  loginButton: {
    height: 40,
    borderRadius: 6,
    justifyContent: 'center',
  },
});

export default Calendar;

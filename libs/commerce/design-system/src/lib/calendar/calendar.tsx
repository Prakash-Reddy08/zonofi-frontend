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
        className={theme.enableEdit && "dateRangeInput"}
        style={{
          width: '20.5rem',
          backgroundColor: theme.calendar.background,
          borderWidth: 1,
          borderColor: theme.calendar.border,
          borderRadius: '6px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '5px 10px 15px',
          flexWrap: 'wrap',
        }}
        onClick={() => setOpenModal(!openModal)}
      >
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div>
            <Icon
              type="font-awesome"
              name="calendar"
              size={24}
              color={colors.manatee.color}
            />
          </div>
          <div
            className={theme.enableEdit && "dateRangeInputContent"}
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
                    {console.log(theme, '####')}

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
              top: '40px',
              zIndex: 200,
              borderRadius: '4px',
              flexDirection: 'column',
            }}
          >
            <DateRangePicker
              ranges={[selectionRange]}
              onChange={handleSelect}
              showMonthAndYearPickers={false}
              rangeColors={[colors.venetianRed.color]}
              maxDate={fiscalEnd}
            />
            <span
              style={{
                backgroundColor: colors.darkGunmetal.color,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <LinearGradient
                colors={Object.values(colors.blueGreenLinearGradient)}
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

const styles = StyleSheet.create({
  linearGradient: {
    borderRadius: 5,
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

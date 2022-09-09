import React, { useState, useEffect } from 'react';
// import { Calendar } from 'antd-mobile';
import moment from 'moment';
import { Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
// import { Calendar } from "react-modern-calendar-datepicker";
import { useTheme, Button } from 'react-native-paper';
//todo
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
//todo
import { DateRangePicker } from 'react-date-range';
import './style.css';
import { AnalyticsService } from '@zonofi/seller-helpers';

const Calendar = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  //   const {setIsDateRange} = props;
  const [openModal, setOpenModal] = useState(false);
  const [fiscalYearEnd, setFiscalYearEnd] = useState(
    moment()
      .month(3)
      .startOf('month')
      .add(1, 'year')
      .subtract(1, 'days')
      .toDate()
  );
  const [selectedStartDate, setSelectedStartDate] = useState(props.startDate);
  const [selectionRange, setSelectionRange] = useState({
    startDate: props.startDate,
    endDate: props.endDate,
    key: 'selection',
  });

  useEffect(() => {}, [selectedStartDate]);

  const onConfirm = () => {
    AnalyticsService.logEvent({
      category: 'Ledger',
      action: 'ledger_daterange_selection_confirmed',
    });
    props.setStartDate(selectionRange?.startDate);
    props.setEndDate(selectionRange?.endDate);
    setOpenModal(false);
    // setIsDateRange(true);
  };

  const handleSelect = (date) => {
    let obj = {
      startDate: date?.selection?.startDate,
      endDate: date?.selection?.endDate,
      key: 'selection',
    };
    setSelectedStartDate(date?.selection?.startDate);
    if (date?.selection?.startDate) {
      if (moment(date?.selection?.startDate).month() < 3) {
        setFiscalYearEnd(
          moment(date?.selection?.startDate)
            .month(3)
            .startOf('month')
            .subtract(1, 'days')
            .toDate()
        );
      } else {
        setFiscalYearEnd(
          moment(date?.selection?.startDate)
            .month(3)
            .startOf('month')
            .add(1, 'year')
            .subtract(1, 'days')
            .toDate()
        );
      }
    }
    setSelectionRange(obj);
    AnalyticsService.logEvent({
      category: 'Ledger',
      action: 'ledger_daterange_selected',
    });
  };

  const onPressCalender = () => {
    setOpenModal(true);
    setFiscalYearEnd(
      moment()
        .month(3)
        .startOf('month')
        .add(1, 'year')
        .subtract(1, 'days')
        .toDate()
    );
    AnalyticsService.logEvent({
      category: 'Ledger',
      action: 'ledger_calender_opened',
    });
  };

  console.log('fiscalYearEnd', fiscalYearEnd);
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '5px',
        position: 'relative',
      }}
      onMouseLeave={() => setOpenModal(false)}
    >
      <div
        className="dateRangeInput"
        style={{
          width: '20.5rem',
          backgroundColor: '#21222b',
          border: '1px #34353e solid',
          borderRadius: '6px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '5px 10px 15px',
          flexWrap: 'wrap',
        }}
        onClick={() => onPressCalender()}
      >
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div>
            <FontAwesome name="calendar" size={24} color="#9295a5" />
          </div>
          <div
            className="dateRangeInputContent"
            style={{
              color: '#9295a5',
              fontSize: '14px',
              paddingRight: '5px',
              paddingLeft: '12px',
            }}
          >
            {`${moment(props.startDate).format('DD MMMM YYYY')} • ${moment(
              props.endDate
            ).format('DD MMMM YYYY')}`}
          </div>
        </div>
        <MaterialIcons name="edit" size={24} color="#9295a5" />
      </div>
      {openModal && (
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
            rangeColors={['#e85b49']}
            // minDate={null}
            maxDate={fiscalYearEnd}
          />
          <span
            style={{
              backgroundColor: '#21222b',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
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
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Confirm
                </Text>
              </Button>
            </LinearGradient>
          </span>
        </div>
      )}
    </div>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    marginBottom: 10,
    marginTop: '-10rem',
  },
  loginButton: {
    height: '40rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

export default Calendar;

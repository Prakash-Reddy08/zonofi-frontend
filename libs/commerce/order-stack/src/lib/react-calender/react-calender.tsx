// @ts-nocheck
import React, { useState } from 'react';
import moment from 'moment';
import { StyleSheet, Text } from 'react-native';
import { Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker } from 'react-date-range';
import './style.css';

export const ReactCalendar = (props) => {
  const [openModal, setOpenModal] = useState(false);
  const [fiscalYearEnd, setFiscalYearEnd] = useState(
    moment()
      .month(3)
      .startOf('month')
      .add(1, 'year')
      .subtract(1, 'days')
      .toDate()
  );

  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
    // startDate: props.startDate,
    // endDate: props.endDate,
    key: 'selection',
  });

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
  };

  const handleSelect = (date) => {
    setSelectionRange({
      startDate: date.selection.startDate,
      endDate: date.selection.endDate,
      key: 'selection',
    });
  };

  const onConfirm = () => {
    setOpenModal(false);
    // setIsDateRange(true);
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
            <Icon
              type="font-awesome"
              name="calendar"
              size={24}
              color="#9295a5"
            />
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
            {`${moment(props.startDate).format('DD MMM YYYY')} • ${moment(
              props.endDate
            ).format('DD MMM YYYY')}`}
          </div>
        </div>
        <Icon type="material" name="edit" size={24} color="#9295a5" />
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
                <Text style={[{ color: 'white', letterSpacing: 0 }]}>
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

export default ReactCalendar;

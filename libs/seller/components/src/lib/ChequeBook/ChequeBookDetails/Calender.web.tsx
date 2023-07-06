import React, { useState } from 'react';
import moment from 'moment';
import { Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRangePicker } from 'react-date-range';
import './style.css';
import { AnalyticsService } from '@zonofi/seller-utilities';

const Calendar = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const [openModal, setOpenModal] = useState(false);
  const { startDate, endDate } = props;
  const [selectionRange, setSelectionRange] = useState({
    startDate: startDate,
    endDate: endDate,
    key: 'selection',
  });

  const onConfirm = () => {
    props.setStartDate(selectionRange?.startDate);
    props.setEndDate(selectionRange?.endDate);
    setOpenModal(false);
    // setIsDateRange(true);
    AnalyticsService.logEvent({
      category: 'ChequeBook',
      action: 'cheque_daterange_selection_confirmed',
    });
  };

  const handleSelect = (date) => {
    const obj = {
      startDate: date?.selection?.startDate,
      endDate: date?.selection?.endDate,
      key: 'selection',
    };
    setSelectionRange(obj);
    AnalyticsService.logEvent({
      category: 'ChequeBook',
      action: 'cheque_daterange_selected',
    });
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
        onClick={() => {
          setOpenModal(!openModal);
          AnalyticsService.logEvent({
            category: 'ChequeBook',
            action: 'cheque_calender_opened',
          });
        }}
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
        <>
          <TouchableOpacity
            onPress={() => {
              setOpenModal(false);
            }}
            style={[{ position: 'absolute', height: '180vh', width: '100vw' }]}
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
              rangeColors={['#e85b49']}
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
                      //@ts-ignore
                      fonts.semiBold,
                      fontSize.p2,
                      //@ts-ignore
                      { color: colors.white, letterSpacing: 0 },
                    ]}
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

// @ts-nocheck
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { Text } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Button } from 'react-native-paper';
//todo
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
//todo
import { DateRangePicker } from 'react-date-range';
import './style.css';
import { AnalyticsService, envConfig } from '@zonofi/seller-helpers';

// removed seller store

// import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-store';
import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';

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
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const jnjPrincipalWorkspaceIds: string[] = envConfig
    .getConfigValue('JNJ_PRINCIPAL_IDs')
    ?.split(',');
  const jnjJanCutOffEnabled: boolean = envConfig.getConfigValue(
    'JNJ_CUTOFF_JAN_ENABLED'
  );

  const cutOffDate = envConfig.getConfigValue('JNJ_CUTOFF_DATE');

  const [selectionRange, setSelectionRange] = useState({
    startDate: props.startDate,
    endDate: props.endDate,
    key: 'selection',
  });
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
      // For JNJ accounting Year 2022, we should restrict the end date max by oct 31st
      // If the selected start date is below Nov 1st 2022
      if (
        jnjPrincipalWorkspaceIds?.includes(
          selectedPrincipal?.principalWorkspaceId
        ) &&
        moment(date?.selection?.startDate)?.year() ===
          moment(cutOffDate).year() &&
        moment(date?.selection?.startDate)?.diff(cutOffDate) < 0
      ) {
        if (moment(date?.selection?.endDate).diff(cutOffDate) >= 0) {
          obj = {
            startDate: date?.selection?.startDate,
            endDate: moment().month(9).endOf('month').toDate(),
            key: 'selection',
          };
        }
        setFiscalYearEnd(moment().month(9).endOf('month').toDate());
      } else {
        if (!jnjJanCutOffEnabled) {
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
      }
    }

    if (
      jnjPrincipalWorkspaceIds?.includes(
        selectedPrincipal?.principalWorkspaceId
      ) &&
      jnjJanCutOffEnabled
    ) {
      const selectedMonth = moment(date?.selection?.startDate).month();
      const selectedDay = moment(date?.selection?.startDate).date();
      let nextFiscalJanDate = moment(date?.selection?.startDate)
        .month(0)
        .startOf('month')
        .add(1, 'year')
        .toDate();
      setFiscalYearEnd(nextFiscalJanDate);
      if (selectedMonth === 0 && selectedDay === 1) {
        nextFiscalJanDate = moment(nextFiscalJanDate).add(-1, 'year').toDate();
      }
      if (
        moment(date?.selection?.endDate).diff(
          moment(date?.selection?.startDate)
        ) > 0 &&
        moment(date?.selection?.endDate).diff(nextFiscalJanDate) >= 0
      ) {
        obj = {
          startDate: date?.selection?.startDate,
          endDate: nextFiscalJanDate,
          key: 'selection',
        };
        setFiscalYearEnd(nextFiscalJanDate);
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
    if (!jnjJanCutOffEnabled) {
      setFiscalYearEnd(
        moment()
          .month(3)
          .startOf('month')
          .add(1, 'year')
          .subtract(1, 'days')
          .toDate()
      );
    }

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

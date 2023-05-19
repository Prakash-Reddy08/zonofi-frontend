import React, { useState, useEffect, useContext } from 'react';
import { View } from 'react-native';
import Popup from 'reactjs-popup';
import DateRangePicker from '../Invoices/DateRangePicker/index';
import DateRangePickerModal from '../Invoices/DateRangePickerModal';
import DateFilterPickerModal from '../Invoices/DateFilterPickerModal/index';
import { InvoicesDateFilterOption } from '../Invoices/types/enum';
import moment from 'moment-timezone';
import _ from 'lodash';
import {
  dispatch,
  FilterType,
  getUserPreferencesState,
  SelectedDateFilterType,
  updateDateFilter,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const SalesInvoiceDateFilter = () => {
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.SALES_INVOICE
    ];
  const [currentFY, setCurrentFY] = useState({
    startYear: null,
    endYear: null,
  });
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    let thisFiscalStart = '';
    let thisFiscalEnd = '';
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment().month('April').startOf('month').format('YYYY');
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format('YYYY');
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format('YYYY');
      thisFiscalEnd = moment().month('March').endOf('month').format('YYYY');
    }
    setCurrentFY({
      startYear: thisFiscalStart,
      endYear: thisFiscalEnd,
    });
  }, []);

  const getDateRangeString = () => {
    if (!_.isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };

  const updateSalesInvoiceFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateDateFilter({
        segment: SelectedDateFilterType.SALES_INVOICE,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };

  const getSelectedDate = (selectedDateId: string) => {
    switch (selectedDateId) {
      case InvoicesDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case InvoicesDateFilterOption.This_Month:
        updateSalesInvoiceFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Quarter:
        updateSalesInvoiceFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Year:
        updateSalesInvoiceFilterInfo(
          moment()
            .set({ year: currentFY.startYear, month: 3 })
            .startOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          moment()
            .set({ year: currentFY.endYear, month: 2 })
            .endOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Week:
        updateSalesInvoiceFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.Yesterday:
        updateSalesInvoiceFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.Today:
        updateSalesInvoiceFilterInfo(
          moment().format('DD/MM/YYYY'),
          moment().format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      default:
        break;
    }
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 9999,
        width: date?.type === FilterType.SELECT_DATE_RANGE ? '40%' : '25%',
        marginLeft: 40,
      }}
    >
      <Popup
        trigger={
          <View
            style={{
              height: 40,
              marginRight: 20,
              position: 'relative',
              width: '100%',
            }}
          >
            {date?.type === FilterType.SELECT_DATE_RANGE ? (
              <DateRangePicker
                placeholder={getDateRangeString()}
                selectedId={InvoicesDateFilterOption.Date_Range}
              />
            ) : (
              <DateRangePicker
                placeholder={date?.type}
                selectedId={date?.type}
              />
            )}
          </View>
        }
      >
        <DateFilterPickerModal
          getDateSelectedId={(dateSelectedId) => {
            getSelectedDate(dateSelectedId);
          }}
          selectedId={date?.type}
        />
      </Popup>
      {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={openDateRangePickerModal}
          route="invoices"
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            updateSalesInvoiceFilterInfo(fromDate, toDate, 'Date Range');
          }}
        />
      )}
    </View>
  );
};

export default SalesInvoiceDateFilter;

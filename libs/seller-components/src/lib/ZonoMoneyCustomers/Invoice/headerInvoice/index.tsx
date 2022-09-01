import _ from 'lodash';
import React, { useState } from 'react';
import { View, TouchableOpacity, Text, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import DateRangePicker from '../../../../Features/Invoices/DateRangePicker/DateRangePicker';
import DateFilterPickerModal from '../../../../Features/Payments/PaymentTransactionsList/DateFilter/DateFilterPickerModal';
import Popup from 'reactjs-popup';
import { DateFilterOption } from '../../../../Features/Payments/types/enums';
import DateRangePickerModal from '../../../../Features/Invoices/DateRangePickerModal/DateRangePickerModal';
import { getSelectedDate } from '../../Ledger/DatePicker';
import { dispatch } from 'App';
import {
  getCustomerState,
  invoiceInformation,
} from '../../../../State/Ducks/Customers/customersSlice';
import { useAppSelector } from '../../../../Hooks/useReduxHook';
import moment from 'moment-timezone';
import leftArrowCircleIcon from '../../../../Assets/leftArrowCircleIcon.svg';
import leftArrowCircleIconActive from '../../../../Assets/leftArrowCircleIconActive.svg';
import rightArrowCircleIconActive from '../../../../Assets/rightArrowCircleIconActive.svg';
import rightArrowCircleIcon from '../../../../Assets/rightArrowCircleIcon.svg';
import searchIcon from '../../../../Assets/searchIcon.svg';
import closeIcon from '../../../../Assets/closeIcon.svg';
import { Colors } from '../../colors';

const InvoiceHeader = (props) => {
  const {
    onNextPage,
    onPreviousPage,
    lastPage,
    pageNo,
    isSearchOpen,
    setIsSearchOpen,
    searchDocNumber,
    setSearchDocNumber,
    setPageNo,
    totalCount,
    endRecord,
    startRecord,
  } = props;
  const [date, setDate] = useState({});
  const [selectedId, setSelectedId] = useState('');
  const [openDateRangePickerModal, setOpenDateRangePickerModal] = useState(
    false,
  );
  const data = useAppSelector(getCustomerState);

  const getDateSelectedId = (dateSelectedId) => {
    setSelectedId(dateSelectedId);
    setPageNo(1);
    getSelectedDate(
      dateSelectedId,
      setOpenDateRangePickerModal,
      setDate,
      openDateRangePickerModal,
      invoiceInformation,
    );
    setSelectedId(dateSelectedId);
  };

  const getDateRangeString = () => {
    if (data?.invoiceFilterInputs) {
      return `${data?.invoiceFilterInputs?.startDate} - ${data?.invoiceFilterInputs?.endDate}`;
    } else {
      return '';
    }
  };

  const handleKeyDown = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      setSearchDocNumber(searchDocNumber);
    }
  };

  const headerSearchForWeb = () => {
    setPageNo(1);
    return (
      <View style={{ flexDirection: 'row' }}>
        <View style={styles.inputView}>
          <TextInput
            style={styles.textInputWithCustomer}
            onChangeText={setSearchDocNumber}
            value={searchDocNumber}
            placeholder={'Search Invoice Number'}
            placeholderTextColor="#9295a5"
            onKeyPress={handleKeyDown}
          />
          <TouchableOpacity
            onPress={() => {
              setSearchDocNumber('');
            }}
            style={styles.closeButton}>
            <img src={closeIcon} />
          </TouchableOpacity>
        </View>
        <Text
          style={{
            fontSize: 12,
            color: '#a1a3b4',
            letterSpacing: 1.2,
            opacity: 1,
            alignSelf: 'center',
          }}
          onPress={() => {
            setSearchDocNumber('');
            setIsSearchOpen(false);
          }}>
          CANCEL{` `}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={{
        height:
          data?.invoiceFilterInputs?.type === DateFilterOption.Date_Range
            ? 40
            : 30,
        width:
          data?.invoiceFilterInputs?.type === DateFilterOption.Date_Range
            ? '50%'
            : '40%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
      }}>
      {!isSearchOpen ? (
        <TouchableOpacity
          style={styles.searchIconTouchable}
          onPress={() => {
            setSearchDocNumber('');
            setIsSearchOpen(true);
          }}>
          <img src={searchIcon} />
        </TouchableOpacity>
      ) : (
        <View
          style={{
            alignItems: 'center',
            marginRight: '1%',
            width: '20rem',
          }}>
          {headerSearchForWeb()}
        </View>
      )}
      {!isSearchOpen && (
        <Popup
          trigger={
            <View
              style={{
                height: '94%',
                width:
                  data?.invoiceFilterInputs?.type ===
                  DateFilterOption.Date_Range
                    ? '48%'
                    : '29%',
                marginRight: '5%',
              }}>
              {data?.invoiceFilterInputs?.type ===
              DateFilterOption.Date_Range ? (
                <DateRangePicker
                  placeholder={getDateRangeString()}
                  selectedId={DateFilterOption.Date_Range}
                />
              ) : (
                <DateRangePicker
                  placeholder={data?.invoiceFilterInputs?.type}
                  selectedId={data?.invoiceFilterInputs?.type}
                />
              )}
            </View>
          }>
          <DateFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
            selectedId={data?.invoiceFilterInputs?.type}
          />
        </Popup>
      )}
      {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={true}
          route="customerLedger"
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            if (fromDate && toDate) {
              let obj = {
                startDate: fromDate,
                endDate: toDate,
                type: 'Date Range',
              };
              setSelectedId('Date Range');
              dispatch(invoiceInformation(obj));
            }
            setDate({
              startDate: moment(fromDate).format('YYYY-MM-DD'),
              endDate: moment(toDate).format('YYYY-MM-DD'),
            });
          }}
        />
      )}
      <View style={styles.pagination}>
        <Text style={styles.totalRecordText}>
          {`${startRecord}-${endRecord} of ${totalCount}`}
        </Text>
        <TouchableOpacity
          disabled={pageNo === 1 ? true : false}
          onPress={() => {
            onPreviousPage();
          }}
          style={styles.leftArrowStyle}>
          <img
            src={pageNo === 1 ? leftArrowCircleIcon : leftArrowCircleIconActive}
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={endRecord === totalCount ? true : false}
          onPress={() => {
            onNextPage();
          }}
          style={styles.rightArrowStyle}>
          <img
            src={
              endRecord === totalCount
                ? rightArrowCircleIcon
                : rightArrowCircleIconActive
            }
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = EStyleSheet.create({
  pagination: {
    height: '94%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'end',
  },
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
    height: 16,
    width: 16,
  },
  rightArrowStyle: {
    marginRight: 5,
    height: 16,
    width: 16,
  },
  closeButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '3%',
  },
  inputView: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    // top: 20,
    borderWidth: 2,
    borderColor: '#34353E',
    borderRadius: 6,
    width: 211,
    height: 34,
    marginRight: '8%',
  },
  textInputWithCustomer: {
    fontSize: '12rem',
    color: 'white',
    justifyContent: 'center',
    height: 34,
    width: '100%',
    padding: 10,
  },
});
export default InvoiceHeader;

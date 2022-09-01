import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import DateRangePicker from '../../../../Features/Invoices/DateRangePicker/DateRangePicker';
import DateFilterPickerModal from '../../../../Features/Payments/PaymentTransactionsList/DateFilter/DateFilterPickerModal';
import Popup from 'reactjs-popup';
import { DateFilterOption } from '../../../../Features/Payments/types/enums';
import DateRangePickerModal from '../../../../Features/Invoices/DateRangePickerModal/DateRangePickerModal';
import { getSelectedDate } from '../DatePicker';
import { dispatch } from 'App';
import {
  getCustomerState,
  ledgerInformation,
} from '../../../../State/Ducks/Customers/customersSlice';
import { useAppSelector } from '../../../../Hooks/useReduxHook';
import moment from 'moment-timezone';
import searchIcon from '../../../../Assets/searchIcon.svg';
import closeIcon from '../../../../Assets/closeIcon.svg';
import { userOperations } from 'State/Ducks/User';
import leftArrowCircleIcon from '../../../../Assets/leftArrowCircleIcon.svg';
import leftArrowCircleIconActive from '../../../../Assets/leftArrowCircleIconActive.svg';
import rightArrowCircleIconActive from '../../../../Assets/rightArrowCircleIconActive.svg';
import rightArrowCircleIcon from '../../../../Assets/rightArrowCircleIcon.svg';
import { PopUp } from '../popUp';
import FileDownload from 'Common/Components/Icons/FileDownload';
import { ActivityIndicator } from 'react-native-paper';

const LedgerHeader = (props) => {
  const {
    onNextPage,
    onPreviousPage,
    lastPage,
    pagination,
    downloadLedgerPdf,
    pdfDownloading,
    setSelectedFilter,
    setPagination,
  } = props;

  const [date, setDate] = useState({});
  const [selectedId, setSelectedId] = useState('');
  const [openDateRangePickerModal, setOpenDateRangePickerModal] = useState(
    false,
  );
  const [customerSearch, setCustomerSearch] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('All');

  const data = useAppSelector(getCustomerState);

  useEffect(() => {
    let obj = {
      startDate: `${data?.ledgerSearchFilterInputs?.startDate}`,
      endDate: `${data?.ledgerSearchFilterInputs?.endDate}`,
      type: `${data?.ledgerSearchFilterInputs?.type}`,
      searchKey: customerSearch,
      filter: undefined,
    };
    setPagination({
      ...pagination,
      pageNo: 1,
    });
    customerSearch?.length > 2 && dispatch(ledgerInformation(obj));
  }, [customerSearch]);

  const cancelSearch = () => {
    setIsSearchOpen(false);

    let obj = {
      startDate: `${data?.ledgerSearchFilterInputs?.startDate}`,
      endDate: `${data?.ledgerSearchFilterInputs?.endDate}`,
      type: `${data?.ledgerSearchFilterInputs?.type}`,
      searchKey: '',
      filter: undefined,
    };
    dispatch(ledgerInformation(obj));
  };
  const getDateSelectedId = (dateSelectedId) => {
    dateSelectedId !== 'Date Range' &&
      setPagination({ ...pagination, pageNo: 1 });
    setSelectedId(dateSelectedId);
    getSelectedDate(
      dateSelectedId,
      setOpenDateRangePickerModal,
      setDate,
      openDateRangePickerModal,
      ledgerInformation,
    );
    setSelectedId(dateSelectedId);
  };

  const getDateRangeString = () => {
    if (data?.ledgerSearchFilterInputs) {
      return `${data?.ledgerSearchFilterInputs?.startDate} - ${data?.ledgerSearchFilterInputs?.endDate}`;
    } else {
      return '';
    }
  };
  const handleKeyDown = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      setCustomerSearch(customerSearch);
    }
  };

  const headerSearchForWeb = () => {
    return (
      <View style={{ flexDirection: 'row' }}>
        <View style={styles.inputView}>
          <TextInput
            style={styles.textINputWithCustomer}
            onChangeText={setCustomerSearch}
            value={customerSearch}
            placeholder={'Search with document no'}
            placeholderTextColor="#9295a5"
            onKeyPress={handleKeyDown}
          />

          <TouchableOpacity
            onPress={() => {
              setCustomerSearch('');
            }}
            style={styles.searchButton}>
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
          onPress={() => cancelSearch()}>
          CANCEL{` `}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={{
        height:
          data?.ledgerSearchFilterInputs?.type === DateFilterOption.Date_Range
            ? 40
            : 30,
        width:
          data?.ledgerSearchFilterInputs?.type === DateFilterOption.Date_Range
            ? '50%'
            : '40%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
      }}>
      {!isSearchOpen && (
        <TouchableOpacity
          style={[
            styles.downloadIconTouchable,
            {
              marginTop:
                data.ledgerSearchFilterInputs.type === 'Date Range'
                  ? '0.5%'
                  : '-0.5%',
            },
          ]}
          onPress={downloadLedgerPdf}>
          {!pdfDownloading ? (
            <FileDownload color="#9295A5" height="20px" width="20px" />
          ) : (
            <ActivityIndicator size="small" color="#fff" {...props} />
          )}
        </TouchableOpacity>
      )}
      {!isSearchOpen && (
        <TouchableOpacity
          style={[
            styles.searchIconTouchable,
            {
              marginTop:
                data.ledgerSearchFilterInputs.type === 'Date Range'
                  ? '0.5%'
                  : '-0.5%',
            },
          ]}
          onPress={() => {
            setCustomerSearch('');
            setIsSearchOpen(true);
          }}>
          <img src={searchIcon} />
        </TouchableOpacity>
      )}
      {!isSearchOpen && (
        <PopUp
          setSelectedFilter={setSelectedFilter}
          setPagination={setPagination}
          pagination={pagination}
        />
      )}
      {isSearchOpen && (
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
                height: 35,
                width:
                  data?.ledgerSearchFilterInputs?.type ===
                  DateFilterOption.Date_Range
                    ? '48%'
                    : '33%',
                borderWidth: 1,
                borderColor: '#25262E',
                borderRadius: 6,
                opacity: 1,
                marginTop:
                  data?.ledgerSearchFilterInputs?.type ===
                  DateFilterOption.Date_Range
                    ? '0.5%'
                    : '-0.6%',
              }}>
              {data?.ledgerSearchFilterInputs?.type ===
              DateFilterOption.Date_Range ? (
                <DateRangePicker
                  placeholder={getDateRangeString()}
                  selectedId={DateFilterOption.Date_Range}
                />
              ) : (
                <DateRangePicker
                  placeholder={data?.ledgerSearchFilterInputs?.type}
                  selectedId={data?.ledgerSearchFilterInputs?.type}
                />
              )}
            </View>
          }>
          <DateFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
            selectedId={data?.ledgerSearchFilterInputs?.type}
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
              setPagination({ ...pagination, pageNo: 1 });
              setSelectedId('Date Range');
              dispatch(ledgerInformation(obj));
            }
            setDate({
              startDate: moment(fromDate).format('YYYY-MM-DD'),
              endDate: moment(toDate).format('YYYY-MM-DD'),
            });
          }}
        />
      )}
      (
      <View
        style={{
          height: 30,
          justifyContent: 'center',
          alignItems: 'flex-end',
          padding: 15,
          marginTop:
            data.ledgerSearchFilterInputs.type === 'Date Range' ? '0.8%' : '0%',
        }}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={[styles.totalRecordText]}>
            {`${pagination.startRecord ?? 0}-${pagination.endRecord ?? 0} of ${
              pagination.totalCount ?? 0
            }`}
          </Text>
          <TouchableOpacity
            disabled={pagination.pageNo === 1 ? true : false}
            onPress={() => {
              onPreviousPage();
            }}
            style={styles.leftArrowStyle}>
            <img
              style={{ height: '20px', width: '20px' }}
              src={
                pagination.pageNo === 1
                  ? leftArrowCircleIcon
                  : leftArrowCircleIconActive
              }
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={
              pagination.endRecord === pagination.totalCount ? true : false
            }
            onPress={() => {
              onNextPage();
            }}
            style={styles.rightArrowStyle}>
            <img
              style={{ height: '20px', width: '20px' }}
              src={
                pagination.endRecord === pagination.totalCount
                  ? rightArrowCircleIcon
                  : rightArrowCircleIconActive
              }
            />
          </TouchableOpacity>
        </View>
      </View>
      )
    </View>
  );
};
const styles = EStyleSheet.create({
  downloadIconTouchable: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '6rem',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIconTouchable: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '6rem',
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
  textINputWithCustomer: {
    fontSize: '12rem',
    color: 'white',
    justifyContent: 'center',
    height: '35px',
    width: '100%',
    padding: 10,
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
    height: 5,
  },
  rightArrowStyle: {
    marginRight: 5,
    height: 5,
  },
});
export default LedgerHeader;

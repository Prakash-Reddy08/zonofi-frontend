import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { DateRangePicker } from '../../../Invoices';
import { DateFilterPickerModal } from '../../../Payments/PaymentTransactionsList/DateFilter';
//todo
import Popup from 'reactjs-popup';
import { PaymentsDateFilterOption } from '../../../Payments';
import { DateRangePickerModal } from '../../../Invoices';
import { getSelectedDate } from '../DatePicker';
import {
  getCustomerState,
  ledgerInformation,
  dispatch,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
//todo
import moment from 'moment-timezone';
import { SVGS } from '../../../Assets';
import { PopUp } from '../popUp';
import { FileDownload } from '../../../Icons';
import { ActivityIndicator } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';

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

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [date, setDate] = useState({});
  const [selectedId, setSelectedId] = useState('');
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('All');

  const data = useAppSelector(getCustomerState);

  useEffect(() => {
    const obj = {
      startDate: `${data?.ledgerSearchFilterInputs?.startDate}`,
      endDate: `${data?.ledgerSearchFilterInputs?.endDate}`,
      type: `${data?.ledgerSearchFilterInputs?.type}`,
      searchKey: customerSearch,
      filter: undefined,
    };
    if (!_.isUndefined(setPagination)) {
      setPagination({
        ...pagination,
        pageNo: 1,
      });
    }
    customerSearch?.length > 2 && dispatch(ledgerInformation(obj));
  }, [customerSearch]);

  const cancelSearch = () => {
    setIsSearchOpen(false);

    const obj = {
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
      ledgerInformation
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
        <View style={[styles.inputView, {borderColor: theme.header.secondary}]}>
          <TextInput
            style={[styles.textInputWithCustomer, {color: theme.text.primary}]}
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
            style={styles.searchButton}
          >
            <img src={SVGS.CloseIconSVG} alt="" />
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
          onPress={() => cancelSearch()}
        >
          CANCEL{` `}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={{
        height:
          data?.ledgerSearchFilterInputs?.type ===
          PaymentsDateFilterOption.Date_Range
            ? 40
            : 30,
        width:
          data?.ledgerSearchFilterInputs?.type ===
          PaymentsDateFilterOption.Date_Range
            ? '50%'
            : '40%',
        flexDirection: 'row',
        justifyContent: 'flex-end',
      }}
    >
      {!isSearchOpen && (
        <TouchableOpacity
          style={[
            styles.downloadIconTouchable,
            {
              backgroundColor: theme.table.secondRow,
              marginTop:
                data.ledgerSearchFilterInputs.type === 'Date Range'
                  ? '0.5%'
                  : '-0.5%',
            },
          ]}
          onPress={downloadLedgerPdf}
        >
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
              backgroundColor: theme.table.secondRow,
              marginTop:
                data.ledgerSearchFilterInputs.type === 'Date Range'
                  ? '0.5%'
                  : '-0.5%',
            },
          ]}
          onPress={() => {
            setCustomerSearch('');
            setIsSearchOpen(true);
          }}
        >
          <img src={SVGS.SearchIcon} alt="" />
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
          }}
        >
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
                  data?.ledgerSearchFilterInputs?.type ===
                  PaymentsDateFilterOption.Date_Range
                    ? '48%'
                    : '29%',
                marginRight: '5%',
                marginTop:
                  data?.ledgerSearchFilterInputs?.type ===
                  PaymentsDateFilterOption.Date_Range
                    ? '0.5%'
                    : '-0.6%',
              }}
            >
              {data?.ledgerSearchFilterInputs?.type ===
              PaymentsDateFilterOption.Date_Range ? (
                <DateRangePicker
                  placeholder={getDateRangeString()}
                  selectedId={PaymentsDateFilterOption.Date_Range}
                />
              ) : (
                <DateRangePicker
                  placeholder={data?.ledgerSearchFilterInputs?.type}
                  selectedId={data?.ledgerSearchFilterInputs?.type}
                />
              )}
            </View>
          }
        >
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
              const obj = {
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
      <View
        style={{
          height: 30,
          justifyContent: 'center',
          alignItems: 'flex-end',
          marginTop:
            data.ledgerSearchFilterInputs.type === 'Date Range' ? '0.8%' : '0%',
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          <Text style={[styles.totalRecordText, {color: theme.text.primary}]}>
            {`${pagination?.startRecord ?? 0}-${pagination?.endRecord ?? 0} of ${
              pagination?.totalCount ?? 0
            }`}
          </Text>
          <TouchableOpacity
            disabled={pagination?.pageNo === 1 ? true : false}
            onPress={() => {
              onPreviousPage();
            }}
            style={styles.leftArrowStyle}
          >
            <img
              src={
                pagination?.pageNo === 1
                  ? SVGS.LeftArrowCircleIcon
                  : SVGS.LeftArrowCircleIconActive
              }
              alt=""
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={
              pagination?.endRecord === pagination?.totalCount ? true : false
            }
            onPress={() => {
              onNextPage();
            }}
            style={styles.rightArrowStyle}
          >
            <img
              src={
                pagination?.endRecord === pagination?.totalCount
                  ? SVGS.RightArrowCircleIcon
                  : SVGS.RightArrowCircleIconActive
              }
              alt=""
            />
          </TouchableOpacity>
        </View>
      </View>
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
    // background: '#34353E 0% 0% no-repeat padding-box',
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
    borderWidth: 1,
    borderRadius: 6,
    width: 211,
    height: 34,
    marginRight: '8%',
  },
  textInputWithCustomer: {
    fontSize: '12rem',
    justifyContent: 'center',
    height: 34,
    width: '100%',
    padding: 10,
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  totalRecordText: {
    textAlign: 'right',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
    height: 16,
    width: 16,
  },
  rightArrowStyle: {
    height: 16,
    width: 16,
  },
});
export default LedgerHeader;

import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import leftArrowCircleIconActive from '../../../../Assets/leftArrowCircleIconActive.svg';
import rightArrowCircleIconActive from '../../../../Assets/rightArrowCircleIconActive.svg';
import leftArrowCircleIcon from '../../../../Assets/leftArrowCircleIcon.svg';
import rightArrowCircleIcon from '../../../../Assets/rightArrowCircleIcon.svg';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CollectionColumns, DueColumns, DepositedColumns } from './Data';
import moment from 'moment-timezone';
import Header from './Header';
import { useRoute } from '@react-navigation/native';
import TableData from './TableData';
import { userOperations } from '../../../../State/Ducks/User';
import { paymentsOperations } from '../../../../State/Ducks/Payments';
import { paymentInvoiceOperations } from '../../../../State/Ducks/Invoices';
import { connect } from 'react-redux';
import DateRangePickerModal from '../DateRangePickerModal/DateRangePickerModal';
import useDaybookPage from '../custom-hooks/getDaybookScreen';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import _isUndefined from 'lodash/isUndefined';
import { FilterInputs } from 'Common/Components/InvoiceFilter/InvoiceFilter';
import { AppliedFiltersView } from 'Common/Components/InvoiceFilter/AppliedFiltersView';
import _ from 'lodash';

interface SelectState {
  value: string;
  selected: boolean;
}
const ViewAllTableData = ({
  workspaceId,
  getPaymentsDaybookData,
  getInvoicesDaybookData,
  getAllIdsFromServer,
  triggerSMS,
  smartFilter,
}) => {
  const route = useRoute();
  const [smsState, setSMSState] = useState({
    loading: false,
    disabled: true,
  });
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(
    route.params['selectedId'] === 'Select Date'
      ? 'Date Range'
      : route.params['selectedId'],
  );
  const [date, setDate] = useState({
    endDate: route.params['endDate'],
    startDate: route.params['startDate'],
  });

  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [openDateRangePickerModal, setOpenDateRangePickerModal] = useState(
    false,
  );
  const [selectAllCheckBoxState, SetSelectAllCheckBoxState] = useState(false);

  const Columns =
    route.name === 'collection'
      ? CollectionColumns
      : route.name === 'due'
      ? DueColumns
      : DepositedColumns;
  const [title, setTitle] = useState('');
  const [data, setData] = useState([]);
  const { getSelectedDate } = useDaybookPage(date);
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [isLoading, setIsLoading] = useState(false);

  const getDateRange = () => {
    if (!_isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };

  const previosPage = () => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  const nextPage = () => {
    if (pageNo < recordRanges.totalRecords / pageLimit) {
      setPageNo(pageNo + 1);
    }
  };

  useEffect(() => {
    setTitle(getHeaderTitle(route.name));
    route.name === 'collection'
      ? getPaymentsData()
      : route.name === 'due'
      ? getInvoicesData()
      : getChequeDepositedData();
  }, [route, date, pageNo]);

  const getPaymentsData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 00:00:00`,
    };
    const response = await getPaymentsDaybookData(payloadObj);
    if (response?.status === 200) {
      setData(response?.data?.payments);
      setRecordRanges({
        startRecord: response?.data?.startRecord,
        endRecord: response?.data?.endRecord,
        totalRecords: response?.data?.total,
      });
      setIsLoading(false);
    } else {
      setIsLoading(false);
      AlertMessage(
        'Warning',
        response?.data?.message,
        false,
        8000,
        false,
        '',
        true,
      );
    }
  };

  const getChequeDepositedData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 00:00:00`,
      paymentMode: 'CHQ',
    };
    const response = await getPaymentsDaybookData(payloadObj);
    if (response?.status === 200) {
      setRecordRanges({
        startRecord: response?.data?.startRecord,
        endRecord: response?.data?.endRecord,
        totalRecords: response?.data?.total,
      });
      setIsLoading(false);
    } else {
      setIsLoading(false);
      AlertMessage(
        'Warning',
        response?.data?.message,
        false,
        8000,
        false,
        '',
        true,
      );
    }
  };

  const getInvoicesData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDueDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 23:59:59`,
      startDueDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 00:00:00`,
    };
    const response = await getInvoicesDaybookData(payloadObj);
    if (response?.status === 200) {
      setRecordRanges({
        startRecord: response?.data?.startRecord,
        endRecord: response?.data?.endRecord,
        totalRecords: response?.data?.totalInvoices,
      });
      updateSelectedState(response?.data?.invoices);

      setIsLoading(false);
    } else {
      setIsLoading(false);
      AlertMessage(
        'Warning',
        response?.data?.message,
        false,
        8000,
        false,
        '',
        true,
      );
    }
  };

  const getHeaderTitle = (name) => {
    switch (name) {
      case 'collection':
        return 'Collection Details';
      case 'due':
        return 'Due Details';
      case 'deposited':
        return 'Cheques Deposited';
      default:
        break;
    }
  };

  const goBack = () => {
    window.history.back();
  };

  const [allSelected, setAllSelected] = useState(false);

  const getAllIds = async (selected) => {
    let payload = {
      endDueDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 23:59:59`,
      startDueDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 00:00:00`,
    };
    let ids = await getAllIdsFromServer(payload);
    if (ids.data.invoices) {
      setSelectState(
        ids.data.invoices.map((item) => ({
          value: item,
          selected: selected,
        })),
      );
    }
  };
  const sendSMS = async () => {
    setSMSState({
      ...smsState,
      loading: true,
      disabled: true,
    });
    const invoiceIds = selectState
      .filter((x) => x.selected)
      .map((y) => {
        return y.value;
      });
    const payLoad = {
      invoices: invoiceIds,
      communicationType: 'SMS',
      communicationEvent: 'REMINDER',
    };
    const response = await triggerSMS(payLoad);
    setSMSState({
      ...smsState,
      loading: false,
      disabled: false,
    });
    if (response && response.status === 200 && response.data.success) {
      AlertMessage('SMS sent', 'SMS has been sent!!', true);
      setSelectState(
        selectState.map((x) => ({
          value: x.value,
          selected: false,
        })),
      );
    } else {
      AlertMessage('SMS Failed', 'Something Went wrong...');
    }
    // setSmsLoading(false);
  };

  useEffect(() => {
    const newTableData = [...data];
    if (selectState?.filter((x) => x.selected)?.length > 0) {
      setSMSState({
        ...smsState,
        disabled: false,
      });
    } else {
      setSMSState({
        ...smsState,
        disabled: true,
      });
    }
    selectState.map((x) => {
      const updatedRow = newTableData.find((y) => y.id === x.value);
      if (!_isUndefined(updatedRow)) {
        updatedRow.isSelected = x?.selected;
        newTableData[
          newTableData.findIndex((y) => y.id === x.value)
        ] = updatedRow;
      }
    });

    SetSelectAllCheckBoxState(
      newTableData
        .map((x) => {
          const filteredValue = selectState.find((y) => y.value === x.id);
          if (filteredValue && filteredValue.selected) {
            return true;
          } else {
            return false;
          }
        })
        .every((x) => x),
    );
    setData(newTableData);
  }, [selectState]);

  const [selectedFilters, setSelectedFilters] = useState<FilterInputs>();
  const [appliedFilters, setAppliedFilters] = useState<FilterInputs>();

  const filterInvoices = async (filters: FilterInputs) => {
    setLoading(true);
    let payload = {
      endDueDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 23:59:59`,
      startDueDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      )} 00:00:00`,
      customerCode: !_.isEmpty(filters.customerCode)
        ? [filters.customerCode]
        : [],
      customerIds: filters.customers.map((x) => {
        return x.id;
      }),
      customerGroupId: filters.routes.map((x) => {
        return x.id;
      }),
      pendingAmount:
        filters.pendingAmount.value === '0' &&
        filters.pendingAmount.key === 'lt'
          ? ''
          : filters.pendingAmount.value,
      pendingAmountOperation:
        filters.pendingAmount.value === '0' &&
        filters.pendingAmount.key === 'lt'
          ? ''
          : filters.pendingAmount.key,
    };
    const response = await smartFilter(payload);
    setLoading(false);
    updateSelectedState(response?.data?.formatedInvoices);
    if (response?.status === 200) {
      setRecordRanges({
        startRecord: response?.data?.startRecord,
        endRecord: response?.data?.endRecord,
        totalRecords: response?.data?.total,
      });
    } else {
      setData([]);
      setRecordRanges({
        startRecord: 0,
        endRecord: 0,
        totalRecords: 0,
      });
    }
  };

  const updateSelectedState = (invoiceData) => {
    if (!_isUndefined(invoiceData)) {
      setData(invoiceData);
      const invoicesData = invoiceData.map((item) => {
        const filteredItem = selectState.find((x) => x.value === item.id);
        return {
          value: item.id,
          selected: !_isUndefined(filteredItem)
            ? filteredItem?.selected
            : false,
        };
      });
      setSelectState(_.unionBy(invoicesData, selectState, 'value'));
    }
  };

  useEffect(() => {
    if (appliedFilters) {
      filterInvoices(appliedFilters);
    }
  }, [appliedFilters]);

  return (
    <LinearGradient
      colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}>
      <View style={styles.header}>
        <Header
          title={title}
          goBack={goBack}
          getDateSelectedId={(dateSelectedId) => {
            getSelectedDate(
              dateSelectedId,
              setOpenDateRangePickerModal,
              setDate,
              openDateRangePickerModal,
            );
            setSelectedId(dateSelectedId);
            setPageNo(1);
          }}
          selectedId={selectedId}
          dateRange={getDateRange()}
          sendSMS={sendSMS}
          setSelectedFilters={setSelectedFilters}
          workspaceId={workspaceId}
          appliedFilters={appliedFilters}
          smsState={smsState}
        />
      </View>
      <View style={styles.pagination}>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: 14,
            color: Colors.zonoWhite,
            marginRight: 10,
            marginBottom: 2,
          }}>
          {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
          {recordRanges.totalRecords}
        </Text>
        <TouchableOpacity onPress={previosPage}>
          <img
            src={pageNo > 1 ? leftArrowCircleIconActive : leftArrowCircleIcon}
            style={{ marginRight: '0.3rem', width: '90%' }}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={nextPage}>
          <img
            src={
              pageNo < recordRanges.totalRecords / pageLimit
                ? rightArrowCircleIconActive
                : rightArrowCircleIcon
            }
            style={{ marginRight: '0.3rem', width: '90%' }}
          />
        </TouchableOpacity>
      </View>
      {selectedFilters && route.name === 'due' && (
        <>
          <AppliedFiltersView
            setAppliedFilters={setAppliedFilters}
            selectedFilters={selectedFilters}
          />
        </>
      )}
      <View
        style={[
          styles.detailsContainer,
          { height: selectedFilters && route.name === 'due' ? '80%' : '87%' },
        ]}>
        {!isLoading ? (
          <TableData
            Columns={Columns}
            selectAllCheckBoxState={selectAllCheckBoxState}
            data={data}
            isLoading={isLoading}
            setSelectState={setSelectState}
            getAllIds={getAllIds}
            selected={allSelected}
            setSelected={setAllSelected}
          />
        ) : (
          <View style={{ marginTop: '21%' }}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
      </View>
      {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={openDateRangePickerModal}
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            console.log(fromDate, toDate, 'date');
            setDate({
              startDate: fromDate,
              endDate: toDate,
            });
            setPageNo(1);
          }}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  cancelButtonText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  downloadButtonStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#34353E',
    marginRight: '18rem',
  },
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
    // height: '87%',
    paddingBottom: 10,
  },
  pagination: {
    height: '20rem',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingRight: 20,
    paddingTop: 10,
    marginBottom: 10,
  },
  filterView: {
    width: '100%',
    height: '8%',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId: workspaceId,
  };
};

const mapDispatchToProps = {
  getPaymentsDaybookData: paymentsOperations.getPaymentsDaybookData,
  getInvoicesDaybookData: paymentInvoiceOperations.getInvoicesDaybookData,
  getAllIdsFromServer: paymentInvoiceOperations.getAllIdsFromServer,
  triggerSMS: paymentInvoiceOperations.sendSMS,
  smartFilter: paymentInvoiceOperations.smartFilter,
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewAllTableData);

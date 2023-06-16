import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../../Assets';
import LinearGradient from 'react-native-linear-gradient';
import { DashboardColors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CollectionColumns, DueColumns, DepositedColumns } from './Data';
import moment from 'moment-timezone';
import Header from './Header';
import { useRoute } from '@react-navigation/native';
import TableData from './TableData';
import {
  useLazyDownloadOutstandingSummaryQuery,
  useLazyDownloadTeamMemberCollectionQuery,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCollectionReportQuery,
  useLazyGetOutstandingRouteSummaryQuery,
  useGetAllIdsMutation,
  useTriggerShareEventMutation,
  useFilterInvoicesMutation,
  useLazyGetCommunicationTemplateQuery,
  FilterInputs,
  StringInputItemOptions,
  ListInputItemOptions,
  ArithmeticOperatorInputOptions,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import DateRangePickerModal from '../DateRangePickerModal/DateRangePickerModal';
import useDaybookPage from '../custom-hooks/getDaybookScreen';
import { AlertMessage } from '../../../AlertMessage';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import Card from '../../../DayBook/ViewAll/Card';
import { SendTemplateModal } from '../../../ZonoMoneyCustomers/Reminders';
import { ThemeContext, downloadText, LinearGradientCard } from '@zonofi/shared';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';

interface SelectState {
  value: string;
  selected: boolean;
}

const ViewAllTableData = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [downloadCollection, collectionDownloadResponse] =
    useLazyDownloadTeamMemberCollectionQuery();
  const [downloadOutstanding, outstandingDownloadResponse] =
    useLazyDownloadOutstandingSummaryQuery();
  const [getPaymentsDaybookData, paymentsDaybookData] =
    useLazyGetCollectionReportQuery();
  const [getInvoicesDaybookData, invoiceDaybookData] =
    useLazyGetOutstandingRouteSummaryQuery();
  const [getAllIdsFromServer, allIds] = useGetAllIdsMutation();
  const [triggerSMS, smsResponse] = useTriggerShareEventMutation();
  const [smartFilter, filteredResponse] = useFilterInvoicesMutation();
  const [getCommunicationTemplateData, communicationTemplate] =
    useLazyGetCommunicationTemplateQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [collectionDownloadType, setCollectionDownloadType] = useState('');
  const [outstandingDownloadType, setOutstandingDownloadType] = useState('');
  const route = useRoute();
  const [smsState, setSMSState] = useState({
    loading: false,
    disabled: true,
  });
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(
    route.params['selectedId'] === 'Select Date'
      ? 'Date Range'
      : route.params['selectedId']
  );
  const [date, setDate] = useState({
    endDate: route.params['endDate'],
    startDate: route.params['startDate'],
  });

  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const [selectAllCheckBoxState, SetSelectAllCheckBoxState] = useState(false);
  const [sortBy, setSort] = useState({
    sortBy: '',
    sortDirection: true,
  });

  const Columns =
    route.name === 'collection'
      ? CollectionColumns()
      : route.name === 'due'
      ? DueColumns(setSort, sortBy)
      : DepositedColumns();
  const [title, setTitle] = useState('');
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({
    totalInvoicesAmount: 0,
    totalPaidInvoiceAmount: 0,
    totalUnpaidInvoiceAmount: 0,
    totalInvoices: 0,
    customerCount: 0,
  });
  const { getSelectedDate } = useDaybookPage(date);
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);
  const [templateBody, setTemplatebody] = useState('');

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
  }, [route, date, pageNo, sortBy]);

  const getPaymentsData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      type: 'L',
    };
    await getPaymentsDaybookData(payloadObj);
  };

  useEffect(() => {
    if (route.name === 'due') {
      if (invoiceDaybookData.isSuccess) {
        setRecordRanges({
          startRecord: invoiceDaybookData?.data?.startRecord,
          endRecord: invoiceDaybookData?.data?.endRecord,
          totalRecords: invoiceDaybookData?.data?.totalInvoices,
        });
        updateSelectedState(invoiceDaybookData?.data?.invoices);
        setSummary({
          ...invoiceDaybookData?.data?.summary,
          totalInvoices: invoiceDaybookData?.data?.totalInvoices,
        });
      } else if (invoiceDaybookData.isError) {
        AlertMessage(
          'Warning',
          //@ts-ignore
          invoiceDaybookData?.data?.message,
          false,
          8000,
          false,
          '',
          true
        );
      }
    } else {
      if (paymentsDaybookData.isSuccess) {
        setData(paymentsDaybookData?.data?.payments);
        setRecordRanges({
          startRecord: paymentsDaybookData?.data?.startRecord,
          endRecord: paymentsDaybookData?.data?.endRecord,
          totalRecords: paymentsDaybookData?.data?.total,
        });
      } else if (paymentsDaybookData.isError) {
        AlertMessage(
          'Warning',
          //@ts-ignore
          paymentsDaybookData?.data?.message,
          false,
          8000,
          false,
          '',
          true
        );
      }
    }
    setIsLoading(false);
  }, [route, paymentsDaybookData, invoiceDaybookData]);

  const getChequeDepositedData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      paymentMode: 'CHQ',
      onlyCheques: true,
      type: 'L',
    };
    await getPaymentsDaybookData(payloadObj);
  };

  const getInvoicesData = async () => {
    setIsLoading(true);
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: pageLimit,
      pageNo: pageNo,
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      sortBy: sortBy.sortBy !== '' ? sortBy.sortBy : 'DueDate',
      sortDirection: sortBy.sortDirection ? 'DESC' : 'ASC',
    };
    await getInvoicesDaybookData(payloadObj);
  };

  const getHeaderTitle = (name: string) => {
    switch (name) {
      case 'collection':
        return 'Collection summary';
      case 'due':
        return 'Outstanding summary';
      case 'deposited':
        return 'Cheques to be deposited';
      default:
        return null;
    }
  };

  const goBack = () => {
    window.history.back();
  };

  const [allSelected, setAllSelected] = useState(false);

  const getAllIds = async (selected) => {
    let payload = {
      endDueDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDueDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      workspaceId: workspaceId,
    };
    await getAllIdsFromServer(payload);
    if (allIds.data.invoices) {
      setSelectState(
        allIds.data.invoices.map((item) => ({
          value: item,
          selected: selected,
        }))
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
      workspaceId: workspaceId,
      invoiceIds: invoiceIds,
      communicationType: 'SMS',
      communicationEvent: 'REMINDER',
    };
    await triggerSMS(payLoad);
    setSMSState({
      ...smsState,
      loading: false,
      disabled: false,
    });
    if (smsResponse && smsResponse.isSuccess && smsResponse.data.success) {
      AlertMessage('SMS sent', 'SMS has been sent!!', true);
      setSelectState(
        selectState.map((x) => ({
          value: x.value,
          selected: false,
        }))
      );
    } else if (smsResponse.isError) {
      AlertMessage('SMS Failed', 'Something Went wrong...');
    }
    // setSmsLoading(false);
  };

  useEffect(() => {
    if (showTemplateModal) getCommunicationMessageData();
  }, [showTemplateModal]);

  const getCommunicationMessageData = async () => {
    setIsTemplateLoading(true);
    const invoiceIds = selectState
      .filter((item) => {
        if (item.selected === true) {
          return item;
        } else {
          return null;
        }
      })
      ?.map((x) => x.value);
    const payloadObj = {
      workspaceId: workspaceId,
      invoiceId: invoiceIds[0],
      communicationType: 'SMS',
      communicationEvent: 'REMINDER',
    };
    await getCommunicationTemplateData(payloadObj);
    if (communicationTemplate.isSuccess) {
      setTemplatebody(communicationTemplate.data?.body ?? '');
      setIsTemplateLoading(false);
    }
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
      let updatedRow = newTableData.find((y) => y.id === x.value);
      if (!_isUndefined(updatedRow)) {
        updatedRow = { ...updatedRow, isSelected: x?.selected };
        newTableData[newTableData.findIndex((y) => y.id === x.value)] =
          updatedRow;
      }
    });

    SetSelectAllCheckBoxState(
      newTableData.length > 0
        ? newTableData
            .map((x) => {
              const filteredValue = selectState.find((y) => y.value === x.id);
              if (filteredValue && filteredValue.selected) {
                return true;
              } else {
                return false;
              }
            })
            .every((x) => x)
        : false
    );
    setData(newTableData);
  }, [selectState]);

  const [selectedFilters, setSelectedFilters] = useState<FilterInputs>();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const filterInvoices = async (filters: FilterInputs) => {
    setLoading(true);
    let payload = {
      workspaceId: workspaceId,
      endDueDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDueDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      customerCode:
        filters?.stringInputItem &&
        !_.isEmpty(
          filters?.stringInputItem[StringInputItemOptions.customerCode]
        )
          ? [filters?.stringInputItem[StringInputItemOptions.customerCode]]
          : [],
      customerIds:
        filters?.listInputItem &&
        filters?.listInputItem[ListInputItemOptions.customers]
          ?.filter((x) => x.selected)
          .map((x) => x.id),
      customerGroupId:
        filters?.listInputItem &&
        filters?.listInputItem[ListInputItemOptions.routes]
          ?.filter((x) => x.selected)
          .map((x) => x.id),
      pendingAmount:
        filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ].value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ].operator === 'lt'
          ? ''
          : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
              ArithmeticOperatorInputOptions.pendingPayment
            ].value.toString()
          : '',
      pendingAmountOperation:
        filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ].value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ].operator === 'lt'
          ? ''
          : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
              ArithmeticOperatorInputOptions.pendingPayment
            ].operator
          : '',
    };
    await smartFilter(payload);
  };

  useEffect(() => {
    if (filteredResponse.isSuccess && filteredResponse.data) {
      setLoading(false);
      setRecordRanges({
        startRecord: filteredResponse?.data?.startRecord,
        endRecord: filteredResponse?.data?.endRecord,
        totalRecords: filteredResponse?.data?.total,
      });
      updateSelectedState(filteredResponse?.data?.formatedInvoices);
    } else if (filteredResponse.isError) {
      setLoading(false);
      setData([]);
      setRecordRanges({
        startRecord: 0,
        endRecord: 0,
        totalRecords: 0,
      });
    }
  }, [filteredResponse]);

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

  const [isDownload, setIsDownload] = useState(true);

  const handleCollectionDownload = async (type) => {
    setCollectionDownloadType(type);
    setIsDownload(false);
    let fromDate;
    let toDate;
    let fileName;
    fromDate = `${moment(date?.startDate, 'DD/MM/YYYY').format(
      'YYYY-MM-DD'
    )} 00:00:00`;
    toDate = `${moment(date?.endDate, 'DD/MM/YYYY').format(
      'YYYY-MM-DD'
    )} 23:59:59`;
    const payloadObj =
      route.name === 'collection'
        ? {
            sellerWorkspaceId: workspaceId,
            startDate: fromDate,
            endDate: toDate,
            format: type,
          }
        : {
            sellerWorkspaceId: workspaceId,
            startDate: fromDate,
            endDate: toDate,
            format: type,
            paymentMode: 'CHQ',
            onlyCheques: true,
            reportType: 'CHEQUE_REPORT',
          };
    downloadCollection(payloadObj);
  };

  useEffect(() => {
    if (
      collectionDownloadResponse?.isSuccess &&
      collectionDownloadResponse?.data &&
      !collectionDownloadResponse?.isFetching
    ) {
      const fileName =
        route.name === 'collection'
          ? 'collection_summary'
          : 'cheques_deposited';
      downloadText(
        collectionDownloadResponse?.data,
        `${fileName}.${collectionDownloadType === 'CSV' ? 'csv' : 'pdf'}`
      );
      setIsDownload(true);
    }
  }, [collectionDownloadResponse]);

  const handleOutstandingDownload = async (type) => {
    setOutstandingDownloadType(type);
    setIsDownload(false);
    let fromDate;
    let toDate;
    fromDate = moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    downloadOutstanding({
      sellerWorkspaceId: workspaceId,
      startDate: fromDate,
      endDate: toDate,
      format: type,
    });
  };

  useEffect(() => {
    if (
      outstandingDownloadResponse?.isSuccess &&
      outstandingDownloadResponse?.data &&
      !outstandingDownloadResponse?.isFetching
    ) {
      downloadText(
        outstandingDownloadResponse?.data,
        `outstanding_summary.${
          outstandingDownloadType === 'CSV' ? 'csv' : 'pdf'
        }`
      );
      setIsDownload(true);
    }
  }, [outstandingDownloadResponse]);

  const handlePDF = async () => {
    ['collection', 'deposited'].includes(route?.name)
      ? await handleCollectionDownload('PDF')
      : await handleOutstandingDownload('PDF');
  };

  const handleCSV = async () => {
    ['collection', 'deposited'].includes(route?.name)
      ? await handleCollectionDownload('CSV')
      : await handleOutstandingDownload('CSV');
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{padding: 8, paddingTop: 0, height: '100%'}}
    >
      <View style={styles.header}>
        <Header
          title={title}
          getDateSelectedId={(dateSelectedId) => {
            getSelectedDate(
              dateSelectedId,
              setOpenDateRangePickerModal,
              setDate,
              openDateRangePickerModal
            );
            setSelectedId(dateSelectedId);
            setPageNo(1);
          }}
          selectedId={selectedId}
          dateRange={getDateRange()}
          setShowTemplateModal={setShowTemplateModal}
          setSelectedFilters={setSelectedFilters}
          workspaceId={workspaceId}
          appliedFilters={appliedFilters}
          smsState={smsState}
          handleCSV={handleCSV}
          handlePDF={handlePDF}
          isDownload={isDownload}
          disableDownload={data?.length > 0}
        />
      </View> 
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            height: route?.name === 'due' ? '10%' : 40,
            ...(route?.name === 'due' ? { minHeight: 95 } : {}),
          }}
        >
          {route?.name === 'due' && (
            <View style={styles.summaryCard}>
              <Card
                title={'Customers'}
                amount={summary.customerCount ?? 0}
                color={theme.status.neutral}
              />
              <Card
                title={'Invoices Due'}
                amount={summary.totalInvoices ?? 0}
                color={theme.status.danger}
              />
              <Card
                title={'Total Amount'}
                amount={summary.totalInvoicesAmount ?? 0}
                color={theme.status.success}
              />
              <Card
                title={'Paid'}
                amount={summary.totalPaidInvoiceAmount ?? 0}
                color={theme.status.neutral}
              />
              <Card
                title={'Unpaid'}
                amount={summary.totalUnpaidInvoiceAmount ?? 0}
                color={theme.status.danger}
              />
            </View>
          )}
          <View
            style={[
              styles.pagination,
              { width: route?.name === 'due' ? '15%' : '100%' },
            ]}
          >
            <Text
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: theme.text.primary,
                marginRight: 10,
                marginBottom: 2,
              }}
            >
              {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
              {recordRanges.totalRecords}
            </Text>
            <TouchableOpacity onPress={previosPage}>
              <img
                src={
                  pageNo > 1
                    ? SVGS.LeftArrowCircleIconActive
                    : SVGS.LeftArrowCircleIcon
                }
                style={{ marginRight: '0.3rem', width: '90%' }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={nextPage}>
              <img
                src={
                  pageNo < recordRanges.totalRecords / pageLimit
                    ? SVGS.RightArrowCircleIconActive
                    : SVGS.RightArrowCircleIcon
                }
                style={{ marginRight: '0.3rem', width: '90%' }}
              />
            </TouchableOpacity>
          </View>
        </View>
        {route.name === 'due' && <AppliedSmartFilterView />}
        <LinearGradientCard
          cardStyle={{
            marginTop: 0,
            borderRadius: 4,
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <View
            style={[
              styles.detailsContainer,
              {
                height:
                  route.name === 'due' ? (selectedFilters ? '67%' : '74%') : '87%',
              },
            ]}
          >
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
                routeName={route.name}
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
                // console.log(fromDate, toDate, 'date');
                setDate({
                  startDate: fromDate,
                  endDate: toDate,
                });
                setPageNo(1);
              }}
            />
          )}
          {showTemplateModal && (
            <SendTemplateModal
              showTemplateModal={showTemplateModal}
              setShowTemplateModal={setShowTemplateModal}
              sendSMS={sendSMS}
              getSMSTemplate={getCommunicationMessageData}
              isTemplateLoading={isTemplateLoading}
              body={templateBody}
            />
          )}
        </LinearGradientCard>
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
  summaryCard: {
    height: '100%',
    width: '85%',
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default ViewAllTableData;

import React, { useEffect, useRef, useState } from 'react';
import { Text, Modal, TouchableOpacity, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../Invoices/colors';
import { connect } from 'react-redux';
import DateRangePickerModal from '../Invoices/DateRangePickerModal';
import SummaryCardGroup from '../Invoices/SummaryCardGroup';
import {
  InvoiceAsyncStateStatus,
  InvoicePaymentSummaryStatus,
  InvoiceSummaryCardGroupType,
} from '../Invoices/types/enum';
import {
  AggregationResultPayloadProps,
  AggregationResultResponse,
  InvoicesEntity,
  PaymentInvoices,
  PaymentInvoicesPayloadProps,
  getUserPreferencesState,
  updateFilterInfo,
  useAppSelector,
  SelectedDateFilterType,
  dispatch,
  customerOperations,
  importOperations,
  invitesOperations,
  paymentInvoiceOperations,
  userOperations,
} from '@zonofi/seller-store';
import { AxiosResponse } from 'axios';
import {
  mapInitialIdToSummaryStatus,
  mapSummaryStatusToInitialIdInvoice,
} from '../Invoices/helpers/helpers';
//todo
import moment from 'moment-timezone';
import { useLinkTo, useRoute, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import InvoiceDateCalendarModal from '../Invoices/InvoiceDateCalendarModal';
import { SVGS } from '../Assets';
import useInvoicePage from '../Invoices/custom-hooks/getInvoiceScreen';
import UploadInvoicesFloatingNav from '../Invoices/UploadInvoicesFloatingNav';
import {
  DocumentPickerWeb as DocumentPicker,
  DocumentDownloader as DocumentDownloaderWeb,
} from '@zonofi/seller-helpers';
import { TabledUploadHistory } from '../UploadHistoryTable';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadInvoiceKeyMapper } from '../Invoices/types/constants';
import { InvoiceColumnTypes } from '../Invoices/types/enum';
import { AlertMessage } from '../AlertMessage';
import { AppliedFiltersView, FilterInputs } from '../InvoiceFilter';
import _isUndefined from 'lodash/isUndefined';
import { BlurView } from '../BlurView';
import { SendTemplateModal } from '../ZonoMoneyCustomers/Reminders';
import { SalesInvoiceTableColumns } from './SalesInvoiceTable';
import ReactTable from '../ReactTable';
import { EmptyStateView } from '../ZonoMoneyCustomers/EmptyStateView';
import SalesHeader from '../SalesHeader/SalesHeader';

interface SelectState {
  value: string;
  selected: boolean;
}
interface InvoiceScreenProps {
  getPaymentInvoiceRecords: (
    payload: PaymentInvoicesPayloadProps
  ) => Promise<AxiosResponse<PaymentInvoices>>;
  workspaceId: string;
  invoiceDetails: InvoicesEntity[];
  userName: string;
  getPaymentAggregationResults: (
    payload: AggregationResultPayloadProps
  ) => Promise<AxiosResponse<AggregationResultResponse>>;
  getUploadInvoiceHistory: any;
  uploadInvoices: any;
  getBatchLogs: any;
  getCommunicationTemplateData: any;
  triggerShareEvent: any;
  triggerSMS: any;
  getInviteLink: any;
  updatePhone: any;
  getCustomerDetails: any;
}

const SalesInvoiceScreen: React.FC<InvoiceScreenProps> = ({
  getPaymentInvoiceRecords,
  workspaceId,
  getPaymentAggregationResults,
  getUploadInvoiceHistory,
  invoiceDetails,
  uploadInvoices,
  getBatchLogs,
  getCommunicationTemplateData,
  triggerShareEvent,
  triggerSMS,
  getInviteLink,
  updatePhone,
  getCustomerDetails,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.SALES_INVOICE
    ];
  const linkTo = useLinkTo();
  const route = useRoute();
  const navigation = useNavigation();

  const [tableData, setTableData] = useState<InvoicesEntity[]>([]);
  const [summaryCardGroupData, setSummaryCardGroupData] =
    useState<InvoiceSummaryCardGroupType>();
  const [selectedStatusId, setSelectedStatusId] = useState('Total');
  const [paymentAggregationGroupLoading, setPaymentAggregationGroupLoading] =
    useState({
      loading: false,
      error: '',
    });
  const [fetchInvoiceRecordsLoading, setFetchInvoiceRecordsLoading] = useState({
    loading: false,
    error: '',
  });
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const [openCalendarSearch, setOpenCalendarSearch] = useState(false);
  const [showUploadInvoicesModal, setShowUploadInvoicesModal] = useState(false);
  const [uploadInvoiceHistory, setUploadInvoiceHistory] = useState<any[]>([]);
  const [latestInvoice, setLatestInvoice] = useState<any>(null);

  const [sortValue, setSortValue] = useState({
    sortDirection: 'DESC',
    sortBy: 'invoiceDate',
  });

  const [searchDate, setSearchDate] = useState('');
  const [searchDocText, setSearchDocText] = useState({
    text: '',
    type: '',
  });
  const [searchCustomerText, setSearchCustomerText] = useState({
    text: '',
    type: '',
  });
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [isUploaded, setIsUploaded] = useState(false);
  const tBodyRef = useRef(null);
  const [currentFY, setCurrentFY] = useState({});

  const navigateToInvoiceImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'InvoiceMaster',
    });
  };

  const updateInvoiceFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateFilterInfo({
        segment: SelectedDateFilterType.SALES_INVOICE,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };

  const [selectedFilters, setSelectedFilters] = useState<FilterInputs>();
  const [appliedFilters, setAppliedFilters] = useState<FilterInputs>();
  const [data, setData] = useState([]);
  const [customerCode, setCustomerCode] = useState([]);
  const [customerIds, setCustomerIds] = useState([]);
  const [customerGroupId, setCustomerGroupId] = useState([]);
  const [pendingAmount, setPendingAmount] = useState('');
  const [pendingAmountOperation, setPendingAmountOperation] = useState('');
  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [selectAllCheckBoxState, SetSelectAllCheckBoxState] = useState(false);
  const [smsState, setSMSState] = useState({
    loading: false,
    disabled: true,
  });
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);
  const [templateBody, setTemplatebody] = useState('');

  console.log(data, 'sms');

  // useEffect(() => {
  //   setData(invoiceDetails);
  // }, [invoiceDetails]);

  // useEffect(() => {
  //   let thisFiscalStart = '';
  //   let thisFiscalEnd = '';
  //   if (moment().quarter() >= 2) {
  //     thisFiscalStart = moment().month('April').startOf('month').format('YYYY');
  //     thisFiscalEnd = moment()
  //       .add(1, 'year')
  //       .month('March')
  //       .endOf('month')
  //       .format('YYYY');
  //   } else {
  //     thisFiscalStart = moment()
  //       .subtract(1, 'year')
  //       .month('April')
  //       .startOf('month')
  //       .format('YYYY');
  //     thisFiscalEnd = moment().month('March').endOf('month').format('YYYY');
  //   }
  //   setCurrentFY({
  //     startYear: thisFiscalStart,
  //     endYear: thisFiscalEnd,
  //   });
  // }, []);

  // const { getInvoiceRecords, getSelectedDate } = useInvoicePage(
  //   date,
  //   route,
  //   sortValue,
  //   searchDocText,
  //   searchCustomerText,
  //   searchDate,
  //   pageNo,
  //   workspaceId,
  //   pageLimit,
  //   customerCode,
  //   customerIds,
  //   customerGroupId,
  //   pendingAmount,
  //   pendingAmountOperation
  // );

  useEffect(() => {
    getInvoiceRecords();
  }, [date, date.type, route, sortValue, pageNo, selectedStatusId]);

  const routeNameToCode = (routeName: string) => {
    switch (routeName) {
      case 'all':
        return '';
      case 'paid':
        return 'PD';
      case 'unPaid':
        return 'UD';
      case 'overDue':
        return 'OD';
      default:
        return '';
    }
  };

  const getInvoiceRecords = async () => {
    const routeName = mapSummaryStatusToInitialIdInvoice(selectedStatusId);
    const requestObject: PaymentInvoicesPayloadProps = {
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,

      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortValue.sortBy,
      sortDirection: sortValue.sortDirection,
      workspaceId: workspaceId,
    };

    if (routeNameToCode(routeName)) {
      requestObject.invoiceStatus = routeNameToCode(routeName);
    }

    const response = await getPaymentInvoiceRecords(requestObject);

    if (response) {
      if (response.status === InvoiceAsyncStateStatus.SUCCESS) {
        setRecordRanges({
          endRecord: response.data.endRecord,
          startRecord: response.data.startRecord,
          totalRecords: response.data.totalInvoices,
        });
      } else {
        setFetchInvoiceRecordsLoading({
          error: 'We are facing some problem to fetch your data',
          loading: false,
        });
      }
    } else {
      setFetchInvoiceRecordsLoading({
        loading: false,
        error: 'There seems to  be some problem',
      });
    }
  };

  const getPaymentAggregationResultsFromServer = async () => {
    const response = await getPaymentAggregationResults({
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      workspaceId: workspaceId,
    });
    if (response) {
      if (response.status === InvoiceAsyncStateStatus.SUCCESS) {
        if (response.data) {
          setSummaryCardGroupData({
            summaryCard: [
              {
                id: InvoicePaymentSummaryStatus.All_Payments,
                amount: response.data.total?.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.Paid,
                amount: response.data.paid.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.UnPaid,
                amount: response.data.unpaid.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.OverDue,
                amount: response.data.overdue.toString(),
              },
            ],
          });
          setPaymentAggregationGroupLoading({
            error: '',
            loading: false,
          });
        }
      } else {
        setPaymentAggregationGroupLoading({
          error: 'We are facing some problem to fetch some data',
          loading: false,
        });
      }
    } else {
      setPaymentAggregationGroupLoading({
        loading: false,
        error: 'There seems to  be some problem',
      });
    }
  };

  useEffect(() => {
    setPaymentAggregationGroupLoading({
      error: '',
      loading: true,
    });
    setTimeout(() => {
      if (!_.isUndefined(date)) {
        getPaymentAggregationResultsFromServer();
      }
    }, 200);
  }, [date.type]);

  useEffect(() => {
    setSelectedStatusId(mapInitialIdToSummaryStatus(route.name));
  }, [route]);

  const navigateToFilterPathName = (
    paymentStatus: string,
    startDate: string,
    endDate: string,
    selectedId: string
  ) => {
    const dateString = `?startDate=${moment(startDate, 'DD/MM/YYYY').format(
      'DDMMYYYY'
    )}&endDate=${moment(endDate, 'DD/MM/YYYY').format(
      'DDMMYYYY'
    )}&labelId=${selectedId}`;
    const initialId = mapSummaryStatusToInitialIdInvoice(paymentStatus);
    window.history.pushState(
      {},
      '',
      `/admin/sales/salesInvoices/${initialId}${dateString}`
    );
  };

  // useEffect(() => {
  //   setTimeout(() => {
  //     if (!_.isUndefined(date)) {
  //       navigateToFilterPathName(
  //         selectedStatusId,
  //         date.startDate,
  //         date.endDate,
  //         date.type
  //       );
  //     }
  //   }, 100);
  // }, [date.type, selectedStatusId]);

  // const getDateRangeString = () => {
  //   if (!_.isUndefined(date)) {
  //     return `${date.startDate} - ${date.endDate}`;
  //   } else {
  //     return '';
  //   }
  // };

  // const handlePaymentInvoiceUpload = async () => {
  //   const fileUploadResult = await pickPaymentInvoiceDocuments();
  //   const notAllowedStatuses = ['PRPD', 'PAID'];
  //   if (fileUploadResult.type !== 'fail') {
  //     if (
  //       fileUploadResult.output.some((file: { data: any[] }) =>
  //         file.data.some((d) => notAllowedStatuses.includes(d.invoiceStatus))
  //       )
  //     ) {
  //       AlertMessage(
  //         'Invoice Upload Issue',
  //         'Please upload invoices which are not paid yet'
  //       );
  //     } else {
  //       await uploadInvoices(
  //         {
  //           files: fileUploadResult.output,
  //           onSuccess: onSuccess,
  //         },
  //         'Invoice'
  //       );
  //     }
  //   } else {
  //     AlertMessage('Invoice Upload Issue', 'Please upload csv file only');
  //   }
  // };

  // const onSuccess = () => {
  //   buildUploadInvoiceData();
  //   AlertMessage('Invoice Upload', 'Upload Started', true);
  // };

  // const pickPaymentInvoiceDocuments = async () => {
  //   let result = await DocumentPicker.getCSVDocumentAsync({
  //     type: 'text/csv',
  //     multiple: false,
  //     convertHeaderToCamelCase: true,
  //     mapper: UploadInvoiceKeyMapper,
  //   });
  //   return result;
  // };

  // useEffect(() => {
  //   if (latestInvoice?.totalRecords > latestInvoice?.processedRecords) {
  //     setTimeout(() => {
  //       buildUploadInvoiceData();
  //     }, 10000);
  //   } else {
  //     if (!_.isUndefined(date)) {
  //       getInvoiceRecords(
  //         setRecordRanges,
  //         setFetchInvoiceRecordsLoading,
  //         selectedStatusId,
  //         setTableData,
  //         getPaymentInvoiceRecords
  //       );
  //       getPaymentAggregationResultsFromServer();
  //     }
  //   }
  // }, [latestInvoice]);

  // const renderUploadInvoicesHistoryModal = () => {
  //   return (
  //     <Modal
  //       animationType="fade"
  //       transparent
  //       visible={showUploadInvoicesModal}
  //       onRequestClose={() => {
  //         setShowUploadInvoicesModal(false);
  //       }}
  //     >
  //       <BlurView />
  //       <View style={styles.modalUploadHistory}>
  //         <TabledUploadHistory
  //           label={'Invoice Upload Log'}
  //           taskType={'InvoiceMaster'}
  //           onClose={setShowUploadInvoicesModal}
  //           handleUpload={handlePaymentInvoiceUpload}
  //           downloadBatchLogCsv={downloadBatchLogCsv}
  //           workspaceId={workspaceId}
  //           getUploadHistory={getUploadInvoiceHistory}
  //           buttonText={'Upload Invoice'}
  //           isUploaded={isUploaded}
  //         />
  //       </View>
  //     </Modal>
  //   );
  // };

  // const buildUploadInvoiceData = async () => {
  //   setIsUploaded(!isUploaded);
  //   const payloadObj: any = {
  //     workspaceId: workspaceId,
  //     taskType: 'InvoiceMaster',
  //   };
  //   const data = await getUploadInvoiceHistory(payloadObj);
  //   const finalData = [];
  //   let i = 0;
  //   if (data) {
  //     const groupByData = data.reduce((rv, x) => {
  //       (rv[moment(x['creationTime']).format('DD:MM:YYYY')] =
  //         rv[moment(x['creationTime']).format('DD:MM:YYYY')] || []).push(x);
  //       return rv;
  //     }, {});

  //     Object.keys(groupByData).map((d) => {
  //       let j = groupByData[d]?.length ?? 0;
  //       groupByData[d].map((gd) => {
  //         gd.batch = 'Batch ' + j--;
  //         gd.no = ++i;
  //         finalData.push(gd);
  //       });
  //     });
  //   }

  //   setUploadInvoiceHistory(finalData);
  //   const latestItem = finalData.sort(function (a: any, b: any) {
  //     // Sort by count
  //     const dStatus = a.status - b.status;
  //     if (dStatus) return dStatus;

  //     // If there is a tie, sort by year
  //     const dLastUpdatedTime = a.lastUpdatedTime - b.lastUpdatedTime;
  //     return dLastUpdatedTime;
  //   });
  //   setLatestInvoice(latestItem && latestItem.length > 0 ? data[0] : null);
  // };

  const downloadBatchLogCsv = async (batchId) => {
    const response = await getBatchLogs({ batchId: batchId });
    const logs = Object.keys(response).map((r) => response[r]);
    const csvData = await convertToCsv([].concat(...logs));
    DocumentDownloaderWeb.downloadText(csvData, `${batchId}.csv`);
  };

  const convertToCsv = async (json: any) => {
    const heading = Object.keys(json[0]).join(',');
    const body = json
      .map((j) =>
        Object.values(j)
          .map((d) =>
            typeof d === 'string'
              ? `"${d.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}"`
              : d
          )
          .join(',')
      )
      .join('\n');
    return `${heading}\n${body}`;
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

  const navigateToInvoiceHelpSection = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', { screen: 'invoiceHelp' });
  };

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
    const response = await getCommunicationTemplateData(payloadObj);
    if (response?.status === 200) {
      setTemplatebody(response.data?.body ?? '');
      setIsTemplateLoading(false);
    }
  };

  const moreOptionsEventHandler = (eventName: string, customerData) => {
    // if (eventName === STRINGS.SHARE) {
    //   setIsShare(true);
    //   setCommunicationEvent('SHARE');
    // } else {
    //   setIsShare(false);
    //   setCommunicationEvent('REMINDER');
    // }
    // setInvoiceId(customerData.id);
    // setCustomerDetails({
    //   name: customerData.customerName,
    //   inviteId: customerData.inviteId,
    //   workspaceId: customerData.workspaceId,
    // });
    // setShowModal(true);
  };

  return (
    <LinearGradient
      colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View style={styles.invoiceHeader}>
        <SalesHeader />
        {/* <ZonoMoneyHeader />
        <InvoiceHeader
          getDateSelectedId={(dateSelectedId) => {
            setPageNo(1);
            getSelectedDate(
              dateSelectedId,
              setOpenDateRangePickerModal,
              updateInvoiceFilterInfo,
              openDateRangePickerModal,
              currentFY
            );
          }}
          dateRange={getDateRangeString()}
          selectedId={date.type}
          latestInvoice={latestInvoice}
          setShowUploadInvoicesModal={setShowUploadInvoicesModal}
          setSelectedFilters={setSelectedFilters}
          workspaceId={workspaceId}
          appliedFilters={appliedFilters}
          smsState={smsState}
          setShowTemplateModal={setShowTemplateModal}
        /> */}
      </View>
      <View style={styles.summaryCard}>
        <SummaryCardGroup
          getSelectedStatusId={(selectedStatusId) => {
            setSelectedStatusId(selectedStatusId);
          }}
          selectedStatusId={selectedStatusId}
          initialSelectedId={route.name}
          LoadingStatus={paymentAggregationGroupLoading}
          SummaryCards={summaryCardGroupData}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontFamily: 'Fira Sans',
              fontSize: 14,
              color: Colors.zonoWhite,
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
              alt=""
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
              alt=""
            />
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={[
          styles.invoiceTable,
          {
            height: '79.173%',
          },
        ]}
      >
        {invoiceDetails?.length > 0 ? (
          <ReactTable
            columns={SalesInvoiceTableColumns(
              moreOptionsEventHandler,
              setSortValue
            )}
            data={invoiceDetails ?? []}
            isCustomer={false}
            navigation={() => {}}
            padding={15}
          />
        ) : (
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At the moment, there are no invoices.'}
            />
          </View>
        )}
        {/* <TabledInvoice
          tBodyRef={tBodyRef}
          loadingStatus={fetchInvoiceRecordsLoading}
          tableData={data}
          refreshSearchText={refreshSearchText}
          openCalendarSearch={() => setOpenCalendarSearch(!openCalendarSearch)}
          getSortingDirection={(sortingDirection, columnId) =>
            setSortValue({ sortDirection: sortingDirection, sortBy: columnId })
          }
          searchDate={searchDate}
          setSearchDate={setSearchDate}
          onSearchPress={(inputText, type) => {
            if (type === InvoiceColumnTypes.InvoiceNumber) {
              setSearchDocText({
                text: inputText,
                type: type,
              });
            } else if (type === InvoiceColumnTypes.CustomerName) {
              setSearchCustomerText({
                text: inputText,
                type: type,
              });
            }
          }}
          uploadInvoice={handlePaymentInvoiceUpload}
          getCommunicationTemplateData={getCommunicationTemplateData}
          triggerShareEvent={triggerShareEvent}
          selectAllCheckBoxState={selectAllCheckBoxState}
          setSelectState={setSelectState}
          getAllIds={getAllIds}
          selected={allSelected}
          setSelected={setAllSelected}
          getInviteLink={getInviteLink}
          updatePhone={updatePhone}
          getCustomerDetails={getCustomerDetails}
        /> */}
      </View>
      {/* <UploadInvoicesFloatingNav
        navigationToImports={navigateToInvoiceImports}
        handlePaymentInvoiceUpload={handlePaymentInvoiceUpload}
        navigateToInvoiceHelpSection={navigateToInvoiceHelpSection}
      /> */}
      {/* {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={openDateRangePickerModal}
          route="invoice"
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            console.log(fromDate, toDate, 'date');
            updateInvoiceFilterInfo(fromDate, toDate, 'Date Range');
          }}
        />
      )}
      {openCalendarSearch && (
        <InvoiceDateCalendarModal
          getSelectedDate={(date) => {
            setSearchDate(date);
          }}
          setOpenCalendarSearch={setOpenCalendarSearch}
        />
      )} */}
      {/* {showUploadInvoicesModal && renderUploadInvoicesHistoryModal()}
      {showTemplateModal && (
        <SendTemplateModal
          showTemplateModal={showTemplateModal}
          setShowTemplateModal={setShowTemplateModal}
          sendSMS={sendSMS}
          getSMSTemplate={getCommunicationMessageData}
          isTemplateLoading={isTemplateLoading}
          body={templateBody}
        />
      )} */}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ce4837',
    bottom: 22,
    left: 24,
    borderRadius: 4,
    width: '452rem',
    height: '79rem',
    position: 'absolute',
  },
  textView: {
    flexBasis: '65%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'white',
    fontSize: 12,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: 5,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 14,
    justifyContent: 'center',
    flexBasis: '20%',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    width: '412px',
    margin: 'auto',
    borderRadius: 12,
    backgroundColor: '#21222b',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loginButton: {
    width: '280rem',
    height: '56rem',
    borderRadius: '6rem',
    border: 'none',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  invoiceHeader: {
    height: '8.75%',
    flexDirection: 'row',
  },
  summaryCard: {
    maxHeight: '14.25vh',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  invoiceTable: {
    backgroundColor: Colors.zonoBlackishShade,
    overflow: 'scroll',
  },
});

const mapStateToProps = (props) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const userName = user?.name ?? '';
  const invoiceDetails = paymentInvoiceOperations.getInvoiceRecords();
  return {
    workspaceId: workspaceId,
    invoiceDetails: invoiceDetails,
    userName: userName,
  };
};

const mapDispatchToProps = {
  getPaymentInvoiceRecords: paymentInvoiceOperations.getPaymentInvoiceRecords,
  getPaymentAggregationResults:
    paymentInvoiceOperations.getPaymentInvoiceAggregationResults,
  getUploadInvoiceHistory: paymentInvoiceOperations.getUploadHistoryFromServer,
  uploadInvoices: paymentInvoiceOperations.uploadCSVFile,
  getBatchLogs: importOperations.getBatchLogs,
  getCommunicationTemplateData:
    paymentInvoiceOperations.getCommunicationTemplateData,
  triggerShareEvent: paymentInvoiceOperations.triggerShareEvent,
  triggerSMS: paymentInvoiceOperations.sendSMS,
  getInviteLink: invitesOperations.getInviteLink,
  updatePhone: customerOperations.updateMobileNumber,
  getCustomerDetails: customerOperations.getCustomerById,
};

export default connect(mapStateToProps, mapDispatchToProps)(SalesInvoiceScreen);

import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../Invoices/colors';
import SummaryCardGroup from '../Invoices/SummaryCardGroup';
import {
  InvoicePaymentSummaryStatus,
  InvoiceSummaryCardGroupType,
} from '../Invoices/types/enum';
import moment from 'moment-timezone';
import { useLinkTo, useRoute, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { SVGS } from '../Assets';
import UploadInvoicesFloatingNav from '../Invoices/UploadInvoicesFloatingNav';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadInvoiceKeyMapper } from '../Invoices/types/constants';
import { AlertMessage } from '../AlertMessage';
import _isUndefined from 'lodash/isUndefined';
import { SalesInvoiceTableColumns } from './SalesInvoiceTable';
import ReactTable from '../ReactTable';
import { EmptyStateView } from '../ZonoMoneyCustomers/EmptyStateView';
import {
  CustomerData,
  ProvideContactModal,
} from '../Invoices/ProvideContactModal';
import ShareModal from '../Invoices/ShareModal';
import { STRINGS } from '../Invoices/strings';
import {
  ArithmeticOperatorInputOptions,
  FilterInputs,
  getAppliedFilters,
  getDateFilters,
  getWorkspaceId,
  Invoice,
  ListInputItemOptions,
  SelectedDateFilterType,
  StringInputItemOptions,
  UploadTypes,
  useAppSelector,
  useLazyGetBatchesListQuery,
  useLazyGetBatchLogsQuery,
  useLazyGetCommunicationTemplateQuery,
  useLazyGetDaybookSummaryQuery,
  useLazyGetInvoiceListQuery,
  useTriggerShareEventMutation,
  useUploadCSVFileMutation,
} from '@zonofi/seller-rtk-store';
import {
  downloadText,
  getCSVDocumentAsync,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import useSalesInvoicePage from './custom-hooks/getSalesInvoiceScreen';

interface SelectState {
  value: string;
  selected: boolean;
}

const SalesInvoiceScreen: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getPaymentInvoiceRecords] = useLazyGetInvoiceListQuery();
  const [getPaymentAggregationResults] = useLazyGetDaybookSummaryQuery();
  const [getUploadInvoiceHistory] = useLazyGetBatchesListQuery();
  const [getCommunicationTemplate] = useLazyGetCommunicationTemplateQuery();
  const [triggerShareEvent, response] = useTriggerShareEventMutation();
  const [uploadInvoices, uploadResponse] = useUploadCSVFileMutation();
  const [getBatchLogs] = useLazyGetBatchLogsQuery();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.SALES_INVOICE];
  const linkTo = useLinkTo();
  const route = useRoute();
  const navigation = useNavigation();
  const [tableData, setTableData] = useState<Invoice[]>([]);
  const [selectState, setSelectState] = useState<SelectState[]>([]);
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
  const [templateBody, setTemplatebody] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [customerCode, setCustomerCode] = useState();
  const [customerIds, setCustomerIds] = useState([]);
  const [customerGroupId, setCustomerGroupId] = useState([]);
  const [pendingAmount, setPendingAmount] = useState('');
  const [pendingAmountOperation, setPendingAmountOperation] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
  const [sortInvoiceDateTableHeader, setSortInvoiceDateTableHeader] =
    useState(false);
  const [sortInvoiceAmountTableHeader, setSortInvoiceAmountTableHeader] =
    useState(false);
  const [sortCreatedDateTableHeader, setSortCreatedDateTableHeader] =
    useState(false);
  const [showModal, setShowModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [invoiceId, setInvoiceId] = useState('');
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState('');
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);

  useEffect(() => {
    if (appliedFilters) {
      filterInvoices(appliedFilters);
    }
  }, [appliedFilters]);

  const filterInvoices = (filters: FilterInputs) => {
    const customerCode = filters?.stringInputItem
      ? filters?.stringInputItem[StringInputItemOptions.customerCode]
      : '';
    const customerIds =
      filters?.listInputItem &&
      filters?.listInputItem[ListInputItemOptions.customers]
        ?.filter((x) => x.selected)
        .map((x) => x.id);
    const customerGroupId =
      filters?.listInputItem &&
      filters?.listInputItem[ListInputItemOptions.routes]
        ?.filter((x) => x.selected)
        .map((x) => x.id);
    const pendingAmount =
      filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ]?.value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ]?.operator === 'lt'
        ? ''
        : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.pendingPayment
          ]?.value.toString()
          : '';
    const pendingAmountOperation =
      filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ]?.value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.pendingPayment
        ]?.operator === 'lt'
        ? ''
        : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.pendingPayment
          ]?.operator
          : '';
    setPageNo(1);
    setCustomerCode(customerCode);
    setCustomerIds(customerIds);
    setCustomerGroupId(customerGroupId);
    setPendingAmount(pendingAmount);
    setPendingAmountOperation(pendingAmountOperation);
  };

  const navigateToInvoiceImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'InvoiceMaster',
    });
  };

  const navigateDetailPage = (id: string) => {
    const inviteId = tableData.find((x) => x.id === id).inviteId ?? '';
    linkTo(`/admin/payments/invoices/details?id=${id}&inviteId=${inviteId}`);
  };

  const { getInvoiceRecords } = useSalesInvoicePage(
    date,
    sortValue,
    searchDocText,
    searchCustomerText,
    searchDate,
    pageNo,
    workspaceId,
    customerCode,
    customerIds,
    customerGroupId,
    pendingAmount,
    pendingAmountOperation
  );

  useEffect(() => {
    getInvoiceRecords(
      setRecordRanges,
      setFetchInvoiceRecordsLoading,
      selectedStatusId,
      setTableData,
      getPaymentInvoiceRecords
    );
  }, [
    date,
    date?.type,
    sortValue,
    searchDocText,
    searchCustomerText,
    searchDate,
    pageNo,
    selectedStatusId,
    customerCode,
    customerIds,
    customerGroupId,
    pendingAmount,
    pendingAmountOperation,
  ]);

  const getPaymentAggregationResultsFromServer = async () => {
    const response = await getPaymentAggregationResults({
      daybookSummaryRequest: {
        endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 00:00:00`,
      },
      workspaceId: workspaceId,
    });
    if (response) {
      if (response.isSuccess) {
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
  }, [date?.type]);

  const handlePaymentInvoiceUpload = async () => {
    const fileUploadResult = await pickPaymentInvoiceDocuments();
    const notAllowedStatuses = ['PRPD', 'PAID'];
    //@ts-ignore
    if (fileUploadResult.type !== 'fail') {
      if (
        //@ts-ignore
        fileUploadResult.output.some((file: { data: any[] }) =>
          file.data.some((d) => notAllowedStatuses.includes(d.invoiceStatus))
        )
      ) {
        AlertMessage(
          'Invoice Upload Issue',
          'Please upload invoices which are not paid yet'
        );
      } else {
        //@ts-ignore
        fileUploadResult.output.forEach(async (file) => {
          await uploadInvoices({
            workspaceId: workspaceId,
            records: file.data,
            fileName: file.name,
            uploadType: UploadTypes.invoices,
          });
        });
      }
    } else {
      AlertMessage('Invoice Upload Issue', 'Please upload csv file only');
    }
  };

  useEffect(() => {
    if (uploadResponse.isSuccess) {
      onSuccess();
    }
  }, [uploadResponse]);

  const onSuccess = () => {
    buildUploadInvoiceData();
    AlertMessage('Invoice Upload', 'Upload Started', true);
  };

  const pickPaymentInvoiceDocuments = async () => {
    const result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: UploadInvoiceKeyMapper,
    });
    return result;
  };

  const buildUploadInvoiceData = async () => {
    setIsUploaded(!isUploaded);
    let payloadObj: any = {
      workspaceId: workspaceId,
      taskType: 'InvoiceMaster',
    };
    let data;
    try {
      data = await getUploadInvoiceHistory(payloadObj).unwrap();
    } catch (error) {
      console.error(error);
    }
    let finalData = [];
    let i = 0;
    if (data) {
      let groupByData = data.data.reduce((rv, x) => {
        (rv[moment(x['creationTime']).format('DD:MM:YYYY')] =
          rv[moment(x['creationTime']).format('DD:MM:YYYY')] || []).push(x);
        return rv;
      }, {});

      Object.keys(groupByData).map((d) => {
        let j = groupByData[d]?.length ?? 0;
        groupByData[d].map((gd) => {
          gd = { ...gd, batch: `Batch ${j--}`, no: ++i };
          // gd.batch = 'Batch ' + j--;
          // gd.no = ++i;
          finalData.push(gd);
        });
      });
    }

    setUploadInvoiceHistory(finalData);
    const latestItem = finalData.sort(function (a: any, b: any) {
      // Sort by count
      var dStatus = a.status - b.status;
      if (dStatus) return dStatus;

      // If there is a tie, sort by year
      var dLastUpdatedTime = a.lastUpdatedTime - b.lastUpdatedTime;
      return dLastUpdatedTime;
    });
    setLatestInvoice(latestItem && latestItem.length > 0 ? data[0] : null);
  };

  const downloadBatchLogCsv = async (batchId) => {
    const response = await getBatchLogs({
      batchId: batchId,
      workspaceId: workspaceId,
    });
    let logs = Object.keys(response).map((r) => response[r]);
    const csvData = await convertToCsv([].concat(...logs));
    downloadText(csvData, `${batchId}.csv`);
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

  const moreOptionsEventHandler = (eventName: string, customerData) => {
    if (eventName === STRINGS.SHARE) {
      setIsShare(true);
      setCommunicationEvent('SHARE');
    } else {
      setIsShare(false);
      setCommunicationEvent('REMINDER');
    }
    setInvoiceId(customerData.id);
    setCustomerDetails({
      name: customerData.customerName,
      inviteId: customerData.inviteId,
      workspaceId: customerData.workspaceId,
    });
    setShowModal(true);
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
    const response = await getCommunicationTemplate(payloadObj);
    if (response.isSuccess) {
      setTemplatebody(response.data?.body ?? '');
      setIsTemplateLoading(false);
    }
  };

  const handleShareClick = async (canSend = true) => {
    if (canSend) {
      const payloadObj = {
        invoiceIds: [invoiceId],
        communicationType: communicationType,
        communicationEvent: communicationEvent,
        workspaceId: customerDetails.workspaceId,
      };

      await triggerShareEvent(payloadObj);
      if (response.isSuccess) {
        setShowModal(false);
        setCommunicationType('EMAIL');
        AlertMessage('Success', 'Message sent successfully', true);
      }
    }
  };

  return (
    <LinearGradient
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',

      }}
    >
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
            height: '87%',
            backgroundColor: theme.table.linearGradient.primary,
          },
        ]}
      >
        {tableData?.length > 0 ? (
          <LinearGradientCard
            cardStyle={{
              width: '100%',
              height: '97%',
              borderRadius: 4,
              marginHorizontal: 10,
              position: 'relative',
              zIndex: 0,
              marginLeft: 10
            }}
          >
            <ReactTable
              columns={SalesInvoiceTableColumns(
                moreOptionsEventHandler,
                setSortValue,
                sortInvoiceDateTableHeader,
                setSortInvoiceDateTableHeader,
                sortInvoiceAmountTableHeader,
                setSortInvoiceAmountTableHeader,
                sortCreatedDateTableHeader,
                setSortCreatedDateTableHeader
              )}
              data={tableData ?? []}
              isCustomer={false}
              navigation={navigateDetailPage}
              padding={15}
            />
          </LinearGradientCard>

        ) : (
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At the moment, there are no invoices.'}
            />
          </View>
        )}
      </View>
      <UploadInvoicesFloatingNav
        navigationToImports={navigateToInvoiceImports}
        handlePaymentInvoiceUpload={handlePaymentInvoiceUpload}
        navigateToInvoiceHelpSection={navigateToInvoiceHelpSection}
      />
      {showModal && (
        <ShareModal
          customerDetails={customerDetails}
          setCommunicationType={setCommunicationType}
          communicationType={communicationType}
          getCommunicationMessageData={getCommunicationMessageData}
          handleShareClick={handleShareClick}
          showShareModal={showModal}
          setShowShareModal={setShowModal}
          isShare={isShare}
          subjectText={subjectText}
          bodyText={bodyText}
          isLoading={isLoading}
          setShowAddNumberModal={setShowAddNumberModal}
        />
      )}
      {showAddNumberModal && (
        <ProvideContactModal
          showModal={showAddNumberModal}
          setShowModal={setShowAddNumberModal}
          handleShareClick={handleShareClick}
          customerData={customerDetails}
        />
      )}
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
    maxHeight: '12.25vh',
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    borderRadius: 20,
  },
  invoiceTable: {
    // backgroundColor: Colors.zonoBlackishShade,
    overflow: 'scroll',
  },
});

export default SalesInvoiceScreen;

import React, { useContext, useEffect, useState } from 'react';
import { Text, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import SummaryCardGroup from '../Invoices/SummaryCardGroup';
import { InvoicesSearchCard } from './invoicesSearchCard';
import {
  InvoicePaymentSummaryStatus,
  InvoiceSummaryCardGroupType,
} from '../Invoices/types/enum';
import moment from 'moment-timezone';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { SVGS } from '../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadInvoiceKeyMapper } from '../Invoices/types/constants';
import { AlertMessage } from '../AlertMessage';
import { EmptyStateView } from '../ZonoMoneyCustomers/EmptyStateView';
import {
  CustomerData,
  ProvideContactModal,
} from '../Invoices/ProvideContactModal';
import { InvoicesList } from './InvoicesList';
import ShareModal from '../Invoices/ShareModal';
import { STRINGS } from '../Invoices/strings';
import {
  ALL_ROUTES,
  Button,
  LoadingSpinner,
  TableKey,
  downloadPdf,
} from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  ArithmeticOperatorInputOptions,
  dispatch,
  FilterInputs,
  getAppliedFilters,
  getConfigByTableKey,
  getDateFilters,
  getSearchKey,
  getWorkspaceId,
  Invoice,
  ListInputItemOptions,
  PaymentInvoicesPayloadProps,
  SelectedDateFilterType,
  updateSearchKey,
  UploadTypes,
  useAppSelector,
  useLazyDownloadInvoiceDetailsQuery,
  useLazyGetBatchesListQuery,
  useLazyGetBatchLogsQuery,
  useLazyGetCommunicationTemplateQuery,
  useLazyGetDaybookSummaryQuery,
  useLazyGetInvoiceListQuery,
  useTriggerShareEventMutation,
  useUploadCSVFileMutation,
  useDownloadOrderInvoiceMutation,
  getWorkspace,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  updateColumnToggleState,,
} from '@zonofi/seller-rtk-store';
import {
  downloadText,
  getCSVDocumentAsync,
  ThemeContext,
} from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { mapSummaryStatusToInitialIdInvoice } from '../Invoices';
import CustomFooter from './customFooter';
import Icon from 'react-native-easy-icon';

interface searchInvoice {
  workspaceId: string;
  searchKey: string;
  inviteId?: string;
}
interface SelectState {
  value: string;
  selected: boolean;
}

const SalesInvoiceScreen: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getPaymentInvoiceRecords, invoicesResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchList, searchResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchEnterList, searchEnterResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentAggregationResults] = useLazyGetDaybookSummaryQuery();
  const [getUploadInvoiceHistory] = useLazyGetBatchesListQuery();
  const [getCommunicationTemplate] = useLazyGetCommunicationTemplateQuery();
  const [triggerShareEvent, response] = useTriggerShareEventMutation();
  const [uploadInvoices, uploadResponse] = useUploadCSVFileMutation();
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [getBatchLogs] = useLazyGetBatchLogsQuery();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.SALES_INVOICE];
  const navigate = useNavigate();
  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [summaryCardGroupData, setSummaryCardGroupData] =
    useState<InvoiceSummaryCardGroupType>();
  const [selectedStatusId, setSelectedStatusId] = useState('Total');
  const workspaceData = useAppSelector(getWorkspace);
  const [paymentAggregationGroupLoading, setPaymentAggregationGroupLoading] =
    useState({
      loading: false,
      error: '',
    });
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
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
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const { theme } = currentTheme;
  const [sortValue, setSortValue] = useState({
    sortBy: 'invoiceDate',
  });

  const loggedInUserType = useGetLoggedInUserType();

  const sellerId = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.id
    : linkedWorkspace?.principalWorkspaceId;

  useEffect(() => {
    if (invoicesResponse?.isSuccess && invoicesResponse?.data) {
      setStartRecord(invoicesResponse?.data?.startRecord);
      setEndRecord(invoicesResponse?.data?.endRecord);
      setTotalCount(invoicesResponse?.data?.totalInvoices);
    }
  }, [invoicesResponse]);

  const [searchDocText, setSearchDocText] = useState({
    text: '',
    type: '',
  });
  const [searchCustomerText, setSearchCustomerText] = useState({
    text: '',
    type: '',
  });
  const [pageNo, setPageNo] = useState(1);
  const [isUploaded, setIsUploaded] = useState(false);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const [showModal, setShowModal] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [invoiceId, setInvoiceId] = useState('');
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);
  const [downloadInvoiceDetailsPdf] = useLazyDownloadInvoiceDetailsQuery();
  const [downloadInvoice, downloadInvoiceRequest] =
    useDownloadOrderInvoiceMutation();

  const [loaders, setLoaders] = useState({
    pdf: false,
    message: false,
    id: '',
  });

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [sortDirection, setSortDirection] = useState('DESC');
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<
    { id: any; docNumber: any }[]
  >([]);

  const columnConfig = useAppSelector(getConfigByTableKey('invoices'));

  useEffect(() => {
    if (appliedFilters) {
      filterInvoices(appliedFilters);
    }
  }, [appliedFilters]);

  const filterInvoices = (filters: FilterInputs) => {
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
    setPendingAmount(pendingAmount);
    setPendingAmountOperation(pendingAmountOperation);
  };

  const navigateToInvoiceImports = () => {
    navigate(`${ALL_ROUTES.IMPORTS.path}?taskType=InvoiceMaster`);
  };

  const routeName = mapSummaryStatusToInitialIdInvoice(selectedStatusId);

  const renderSearchCard = (item: Invoice, searchKey: string) => {
    return (
      <InvoicesSearchCard
        InvoiceDate={item?.invoiceDate}
        docNumber={item?.docNumber}
        customerName={item?.customerName}
        dueOn={''}
        dueDate={item?.dueDate}
        invoiceAmount={item?.invoiceAmount}
      />
    );
  };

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

  const fetchInvoices = () => {
    let requestObject: PaymentInvoicesPayloadProps = {
      endDate: `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      pageNo: pageNo,
      pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      workspaceId: sellerId,
    };
    const invoiceStatus =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.invoiceStatus]?.filter(
        (x) => x.selected
      )[0]?.id;

    if (loggedInUserType === 'distributor') {
      requestObject.inviteId = selectedPrincipal.inviteId;
    }

    if (pendingAmount?.length > 0) {
      requestObject = { pendingAmount: pendingAmount, ...requestObject };
    }
    if (pendingAmountOperation?.length > 0) {
      requestObject = {
        pendingAmountOperation: pendingAmountOperation,
        ...requestObject,
      };
    }

    if (invoiceStatus?.length > 0) {
      requestObject = {
        invoiceStatus,
        ...requestObject,
      };
    }

    getPaymentInvoiceRecords(requestObject);
  };

  useEffect(() => {
    fetchInvoices();
  }, [
    dateSelectionRange,
    sortValue,
    searchDocText,
    searchCustomerText,
    pageNo,
    selectedStatusId,
    customerCode,
    customerIds,
    customerGroupId,
    pendingAmount,
    pendingAmountOperation,
    sortBy,
    sortDirection,
    pageSize,
    appliedFilters,
  ]);

  const getPaymentAggregationResultsFromServer = async () => {
    const response = await getPaymentAggregationResults({
      daybookSummaryRequest: {
        endDate: `${moment(dateSelectionRange.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        startDate: `${moment(dateSelectionRange.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 00:00:00`,
      },
      workspaceId: sellerId,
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

  const handleDownload = async (id: string, docNumber: string) => {
    setLoaders((loaders) => ({
      ...loaders,
      pdf: true,
      id,
    }));
    try {
      const response = await downloadInvoice({
        workspaceId: sellerId,
        body: {
          invoiceIds: [id],
          downloadType: 'IL',
          downloadFormat: 'text/csv',
          startDate: '',
          endDate: '',
        },
      });
      //@ts-ignore
      if (response?.data) {
        //@ts-ignore
        const blob = new Blob([response?.data], {
          type: 'text/csv',
        });
        const filename = `${docNumber}.csv`;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
      }
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
    } catch (error) {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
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
    const payloadObj: any = {
      workspaceId: workspaceId,
      taskType: 'InvoiceMaster',
    };
    let data;
    try {
      data = await getUploadInvoiceHistory(payloadObj).unwrap();
    } catch (error) {
      console.error(error);
    }
    const finalData = [];
    let i = 0;
    if (data) {
      const groupByData = data.data.reduce((rv, x) => {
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
      const dStatus = a.status - b.status;
      if (dStatus) return dStatus;

      // If there is a tie, sort by year
      const dLastUpdatedTime = a.lastUpdatedTime - b.lastUpdatedTime;
      return dLastUpdatedTime;
    });
    setLatestInvoice(latestItem && latestItem.length > 0 ? data[0] : null);
  };

  const downloadBatchLogCsv = async (batchId) => {
    const response = await getBatchLogs({
      batchId: batchId,
      workspaceId: workspaceId,
    });
    const logs = Object.keys(response).map((r) => response[r]);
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

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const navigateToInvoiceHelpSection = () => {
    navigate(ALL_ROUTES.INVOICE_HELP.path);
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

  const getInvoicesSearchList = (eventType) => {
    const payloadObj: searchInvoice = {
      workspaceId: sellerId,
      searchKey: searchText,
    };
    if (loggedInUserType === 'distributor') {
      payloadObj.inviteId = selectedPrincipal.inviteId;
    }

    if (eventType === 'searchTerm') {
      getPaymentInvoicesSearchList(payloadObj);
    } else {
      const res = getPaymentInvoicesSearchEnterList(payloadObj);
      res.then((x) => {
        x.data?.invoices && setIsSearchShow(true);
      });
    }
    setIsLoading(false);
  };

  React.useEffect(() => {
    setShowSearchCard(true);
    getInvoicesSearchList('searchTerm');
    if (searchText.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const handleKeyEnter = () => {
    setIsLoading(true);
    setShowSearchCard(false);
    getInvoicesSearchList('keyEnter');
    // buildData()
  };

  useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
      : [];
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const listData =
    isSearchShow && searchEnterResponse?.isSuccess
      ? searchEnterResponse?.data?.invoices
      : invoicesResponse?.data?.invoices;

  const navigateDetailPage = (id: string) => {
    const inviteId = listData?.find((x) => x.id === id)?.inviteId ?? '';
    navigate(`/admin/payments/invoices/details?id=${id}&inviteId=${inviteId}`);
  };

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View
        style={[
          styles.summaryCard,
          { marginTop: loggedInUserType !== 'distributor' ? 8 : 0 },
        ]}
      >
        <Text
          style={{
            fontSize: 24,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.bold.fontFamily,
            marginLeft: 10,
          }}
        >
          Invoices
        </Text>
        <SummaryCardGroup
          getSelectedStatusId={(selectedStatusId) => {
            setSelectedStatusId(selectedStatusId);
          }}
          selectedStatusId={selectedStatusId}
          LoadingStatus={paymentAggregationGroupLoading}
          SummaryCards={summaryCardGroupData}
        />
      </View>
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          height: '100%',
          margin: 10,
          marginTop: 8,
          borderRadius: 4,
        }}
      >
        <View style={{ height: '8%' }}>
          <CustomHeader
            left={['heading']}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'other',
              'pagination',
            ]}
            filter={{
              listInputItemOptions: [ListInputItemOptions.invoiceStatus],
              stringInputItemOptions: [],
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            heading={{ text: 'Invoices' }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            search={{
              renderSearchCard: renderSearchCard,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: searchResponse?.data?.invoices ?? [],
              isLoading: searchResponse?.isLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by customer name, Invoice Number',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'invoices',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
        </View>
        <AppliedSmartFilterView />
        {invoicesResponse?.isLoading || searchEnterResponse?.isLoading ? (
          <View style={{ height: '88vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : listData?.length > 0 ? (
          <View
            style={{
              height: loggedInUserType !== 'distributor' ? '80.6vh' : '73vh',
              zIndex: -2,
            }}
          >
            <InvoicesList
              sellerId={sellerId}
              invoicesList={listData ?? []}
              columnConfig={columnConfig}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              setSelectedIds={setSelectedInvoiceIds}
              selectedIds={selectedInvoiceIds}
              setSortBy={setSortBy}
              handleNavigate={navigateDetailPage}
              handleDownload={handleDownload}
              loaders={loaders}
            />
          </View>
        ) : (
          <EmptyStateView
            link={SVGS.WarningSymbol}
            title={'At the moment, there are no invoices.'}
          />
        )}
        {/* <UploadInvoicesFloatingNav
          navigationToImports={navigateToInvoiceImports}
          handlePaymentInvoiceUpload={handlePaymentInvoiceUpload}
          navigateToInvoiceHelpSection={navigateToInvoiceHelpSection}
        /> */}

        {selectedInvoiceIds?.length > 0 && (
          <CustomFooter
            left={
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedInvoiceIds.length} Invoices Selected`}</Text>
            }
            right={
              <Button
                variant={'gradient'}
                text={'Download'}
                onPress={() => {
                  selectedInvoiceIds?.map(
                    async (invoice) =>
                      await handleDownload(invoice.id, invoice.docNumber)
                  );
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: '#fff',
                  },
                ]}
                style={styles.button}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={loaders?.pdf}
              />
            }
          />
        )}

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
    flexDirection: 'row',
    wdth: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
  },
  invoiceTable: {
    // backgroundColor: Colors.zonoBlackishShade,
    height: '100%',
    overflow: 'hidden',
    borderRadius: 4,
    zIndex: -3,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
});

export default SalesInvoiceScreen;

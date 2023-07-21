import React, { useContext, useEffect, useRef, useState } from 'react';
import { Text, Modal, TouchableOpacity, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DateRangePickerModal from './DateRangePickerModal';
import InvoiceHeader from './InvoiceHeader';
import TabledInvoice from './InvoiceTable/Table';
import SummaryCardGroup from './SummaryCardGroup';
import {
  InvoicePaymentSummaryStatus,
  InvoiceSummaryCardGroupType,
} from './types/enum';
import { mapInitialIdToSummaryStatus } from './helpers/helpers';
import moment from 'moment-timezone';
import { useLinkTo, useRoute, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import InvoiceDateCalendarModal from './InvoiceDateCalendarModal';
import { SVGS } from '../Assets';
import useInvoicePage from './custom-hooks/getInvoiceScreen';
import UploadInvoicesFloatingNav from './UploadInvoicesFloatingNav';
import { TabledUploadHistory } from '../UploadHistoryTable';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadInvoiceKeyMapper } from './types/constants';
import { InvoiceColumnTypes } from './types/enum';
import { AlertMessage } from '../AlertMessage';
import ZonoMoneyHeader from '../ZonoMoney/ZonoMoneyHeader';
import _isUndefined from 'lodash/isUndefined';
import { BlurView } from '../BlurView';
import { SendTemplateModal } from '../ZonoMoneyCustomers/Reminders';
import {
  dispatch,
  getDateFilters,
  getWorkspaceId,
  SelectedDateFilterType,
  updateDateFilter,
  useAppSelector,
  useLazyGetBatchLogsQuery,
  useLazyGetCommunicationTemplateQuery,
  useLazyGetDaybookSummaryQuery,
  useLazyGetInvoiceListQuery,
  useLazyGetBatchesListQuery,
  useTriggerShareEventMutation,
  Invoice,
  useUploadCSVFileMutation,
  UploadTypes,
  FilterInputs,
  StringInputItemOptions,
  ListInputItemOptions,
  getAppliedFilters,
  ArithmeticOperatorInputOptions,
} from '@zonofi/seller-rtk-store';
import {
  downloadText,
  getCSVDocumentAsync,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '@zonofi/seller-design-system';

interface SelectState {
  value: string;
  selected: boolean;
}
interface InvoiceScreenProps {}

const InvoiceScreen: React.FC<InvoiceScreenProps> = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getPaymentInvoiceRecords] = useLazyGetInvoiceListQuery();
  const [getPaymentAggregationResults] = useLazyGetDaybookSummaryQuery();
  const [getUploadInvoiceHistory] = useLazyGetBatchesListQuery();
  const [getCommunicationTemplate, communicationTemplate] =
    useLazyGetCommunicationTemplateQuery();
  const [triggerSMS] = useTriggerShareEventMutation();
  const [uploadInvoices, uploadResponse] = useUploadCSVFileMutation();
  const [getBatchLogs] = useLazyGetBatchLogsQuery();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.INVOICE];
  const linkTo = useLinkTo();
  const route = useRoute();
  const navigation = useNavigation();

  const [tableData, setTableData] = useState<Invoice[]>([]);
  const [summaryCardGroupData, setSummaryCardGroupData] =
    useState<InvoiceSummaryCardGroupType>();
  const [selectedStatusId, setSelectedStatusId] = useState('');
  const [paymentAggregationGroupLoading, setPaymentAggregationGroupLoading] =
    useState({
      loading: false,
      error: '',
    });
  const [fetchInvoiceRecordsLoading, setFetchInvoiceRecordsLoading] = useState({
    loading: false,
    error: '',
  });
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
      updateDateFilter({
        segment: SelectedDateFilterType.INVOICE,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };
  const [data, setData] = useState([]);
  const [customerCode, setCustomerCode] = useState();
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
  const [allSelected, setAllSelected] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);
  const [templateBody, setTemplatebody] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isFilter, setIsFilter] = useState(false);
  console.log(data, 'sms');

  useEffect(() => {
    setData(tableData);
    updateSelectedState(tableData);
  }, [tableData]);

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

  const { getInvoiceRecords, getSelectedDate, navigateToFilterPathName } =
    useInvoicePage(
      date,
      route,
      sortValue,
      searchDocText,
      searchCustomerText,
      searchDate,
      pageNo,
      workspaceId,
      pageLimit,
      customerCode,
      customerIds,
      customerGroupId,
      pendingAmount,
      pendingAmountOperation
    );

  useEffect(() => {
    tBodyRef.current?.scrollTo(0, 0);
    if (!_.isUndefined(date)) {
      getInvoiceRecords(
        setRecordRanges,
        setFetchInvoiceRecordsLoading,
        selectedStatusId,
        setTableData,
        getPaymentInvoiceRecords
      );
    }
  }, [
    date,
    date.type,
    route,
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

  const refreshSearchText = () => {
    setSearchDocText({
      text: '',
      type: '',
    });
    setSearchCustomerText({
      text: '',
      type: '',
    });
    setSearchDate('');
  };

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
  }, [date.type]);

  useEffect(() => {
    setSelectedStatusId(mapInitialIdToSummaryStatus(route.name));
  }, [route]);

  useEffect(() => {
    setTimeout(() => {
      if (!_.isUndefined(date)) {
        navigateToFilterPathName(
          selectedStatusId,
          date.startDate,
          date.endDate,
          linkTo,
          date.type
        );
      }
    }, 100);
  }, [date.type, selectedStatusId]);

  const getDateRangeString = () => {
    if (!_.isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };

  useEffect(() => {
    getAllIds(false);
  }, [pageNo]);

  const getAllIds = (selected) => {
    if (data?.length > 0) {
      setSelectState(
        data?.map((item) => ({
          value: item?.id,
          selected: selected,
        }))
      );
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
      const updatedRow = {
        ...newTableData.find((y) => y.id === x.value),
        isSelected: null,
      };
      if (!_isUndefined(updatedRow)) {
        updatedRow.isSelected = x?.selected;
        newTableData[newTableData.findIndex((y) => y.id === x.value)] =
          updatedRow;
      }
    });

    SetSelectAllCheckBoxState(
      _.isEmpty(newTableData)
        ? false
        : newTableData
            .map((x) => {
              const filteredValue = selectState.find((y) => y.value === x.id);
              if (filteredValue && filteredValue.selected) {
                return true;
              } else {
                return false;
              }
            })
            .every((x) => x)
    );
    setData(newTableData);
  }, [selectState]);

  const handlePaymentInvoiceUpload = async () => {
    const fileUploadResult = await pickPaymentInvoiceDocuments();
    const notAllowedStatuses = ['PRPD', 'PAID'];
    // @ts-ignore
    if (fileUploadResult.type !== 'fail') {
      if (
        // @ts-ignore
        fileUploadResult.output.some((file: { data: any[] }) =>
          file.data.some((d) => notAllowedStatuses.includes(d.invoiceStatus))
        )
      ) {
        AlertMessage(
          'Invoice Upload Issue',
          'Please upload invoices which are not paid yet'
        );
      } else {
        // @ts-ignore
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
    let result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: UploadInvoiceKeyMapper,
    });
    return result;
  };

  useEffect(() => {
    if (latestInvoice?.totalRecords > latestInvoice?.processedRecords) {
      setTimeout(() => {
        buildUploadInvoiceData();
      }, 10000);
    } else {
      if (!_.isUndefined(date)) {
        getInvoiceRecords(
          setRecordRanges,
          setFetchInvoiceRecordsLoading,
          selectedStatusId,
          setTableData,
          getPaymentInvoiceRecords
        );
        getPaymentAggregationResultsFromServer();
      }
    }
  }, [latestInvoice]);

  const renderUploadInvoicesHistoryModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showUploadInvoicesModal}
        onRequestClose={() => {
          setShowUploadInvoicesModal(false);
        }}
      >
        <BlurView />
        <View style={styles.modalUploadHistory}>
          <TabledUploadHistory
            label={'Invoice Upload Log'}
            taskType={'InvoiceMaster'}
            onClose={setShowUploadInvoicesModal}
            handleUpload={handlePaymentInvoiceUpload}
            downloadBatchLogCsv={downloadBatchLogCsv}
            workspaceId={workspaceId}
            buttonText={'Upload Invoice'}
            isUploaded={isUploaded}
          />
        </View>
      </Modal>
    );
  };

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

  // const appliedFilterState = (filters: FilterInputs) => {
  //   const state =
  //     !_.isNil(filters) &&
  //     (!_.isEmpty(filters.customerCode) ||
  //       filters.customers.length > 0 ||
  //       filters.routes.length > 0 ||
  //       parseFloat(filters.pendingAmount.value) > 0);
  //   return state;
  // };

  useEffect(() => {
    if (appliedFilters) {
      filterInvoices(appliedFilters);
    }
  }, [appliedFilters]);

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

  const sendSMS = async () => {
    setSMSState({
      ...smsState,
      loading: true,
      disabled: true,
    });
    const invoiceIds = selectState
      .filter((item) => {
        if (item.selected === true) {
          return item;
        } else {
          return null;
        }
      })
      ?.map((x) => x.value);
    const payLoad = {
      workspaceId: workspaceId,
      invoiceIds: invoiceIds,
      communicationType: 'SMS',
      communicationEvent: 'REMINDER',
    };
    try {
      const response = await triggerSMS(payLoad).unwrap();
      setSMSState({
        ...smsState,
        loading: false,
        disabled: false,
      });
      if (response && response.statusCode === 200 && response.success) {
        AlertMessage('SMS sent', 'SMS has been sent!!', true);
        setSelectState(
          selectState.map((x) => ({
            value: x.value,
            selected: false,
          }))
        );
        const prevData = [...data];
        prevData?.map((x) => {
          x.smsSent = selectState?.find((y) => y.value === x.id && y.selected);
        });
        setData(prevData);
      } else {
        AlertMessage('SMS Failed', 'Something went wrong...');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getCommunicationMessageData = async () => {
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
    await getCommunicationTemplate(payloadObj);
  };

  useEffect(() => {
    if (communicationTemplate.isSuccess && communicationTemplate.data) {
      setTemplatebody(communicationTemplate.data.body ?? '');
    }
  }, [communicationTemplate]);

  const updateSelectedState = (invoiceData) => {
    if (!_isUndefined(invoiceData)) {
      setData(invoiceData);
      if (!_.isEmpty(invoiceData)) {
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
      } else {
        setSelectState([]);
      }
    }
  };

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100vh',
      }}
    >
      <View style={styles.invoiceHeader}>
        <ZonoMoneyHeader />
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
          smsState={smsState}
          setShowTemplateModal={setShowTemplateModal}
        />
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
                  ? SVGS.LeftArrowCircleIcon
                  : SVGS.LeftArrowCircleIconActive
              }
              style={{ marginRight: '0.3rem', width: '90%' }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={nextPage}>
            <img
              src={
                pageNo < recordRanges.totalRecords / pageLimit
                  ? SVGS.RightArrowCircleIcon
                  : SVGS.RightArrowCircleIconActive
              }
              style={{ marginRight: '0.3rem', width: '90%' }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.filterView}>
        <AppliedSmartFilterView />
      </View>
      <View
        style={[
          styles.invoiceTable,
          {
            height: isFilter ? '72.173%' : '82.173%',
          },
        ]}
      >
        <LinearGradientCard
          cardStyle={{
            width: '100%',
            height: '97%',
            borderRadius: 4,
            marginHorizontal: 10,
            position: 'relative',
            zIndex: 0,
            marginLeft: 10,
            marginTop: 5,
          }}
        >
          <TabledInvoice
            tBodyRef={tBodyRef}
            loadingStatus={fetchInvoiceRecordsLoading}
            tableData={data}
            refreshSearchText={refreshSearchText}
            openCalendarSearch={() =>
              setOpenCalendarSearch(!openCalendarSearch)
            }
            getSortingDirection={(sortingDirection, columnId) =>
              setSortValue({
                sortDirection: sortingDirection,
                sortBy: columnId,
              })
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
            selectAllCheckBoxState={selectAllCheckBoxState}
            setSelectState={setSelectState}
            getAllIds={getAllIds}
            selected={allSelected}
            setSelected={setAllSelected}
          />
        </LinearGradientCard>
      </View>
      <UploadInvoicesFloatingNav
        navigationToImports={navigateToInvoiceImports}
        handlePaymentInvoiceUpload={handlePaymentInvoiceUpload}
        navigateToInvoiceHelpSection={navigateToInvoiceHelpSection}
      />
      {openDateRangePickerModal && (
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
      )}
      {showUploadInvoicesModal && renderUploadInvoicesHistoryModal()}
      {showTemplateModal && (
        <SendTemplateModal
          showTemplateModal={showTemplateModal}
          setShowTemplateModal={setShowTemplateModal}
          sendSMS={sendSMS}
          getSMSTemplate={getCommunicationMessageData}
          isTemplateLoading={communicationTemplate.isFetching}
          body={templateBody}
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
    height: '7.75%',
    flexDirection: 'row',
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius: '4px',
  },
  summaryCard: {
    maxHeight: '12.25vh',
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    marginLeft: 10,
  },
  invoiceTable: {
    overflow: 'scroll',
  },
});

export default InvoiceScreen;

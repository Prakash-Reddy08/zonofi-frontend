import { useRoute, useNavigation } from '@react-navigation/native';
import React, { useEffect, useState, useRef, useContext } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Modal } from 'react-native-paper';
import PaymentsTransactionsHeader from './PaymentsTransactionsHeader';
import PaymentsTransactionsSummary from './PaymentsTransactionsSummary';
import { PaymentsTransactionsTable } from './PaymentsTransactionsTable';
import { SVGS } from '../../Assets';
import usePaymentPage from '../custom-hooks/getPaymentScreen';
import { Colors } from '../colors';
import { DateRangePickerModal } from './DateFilter';
import EStyleSheet from 'react-native-extended-stylesheet';
import { TextInput, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment-timezone';
import _ from 'lodash';
import { paymentStatuses } from '../helpers';
import { Strings } from '../constants';
import UploadPaymentsFloatingNav from './UploadPaymentsFloatingNav';
import { AlertMessage } from '../../AlertMessage';
import { DocumentPickerWeb as DocumentPicker } from '@zonofi/seller-helpers';
import { TabledUploadHistory } from '../../UploadHistoryTable';
import ZonoMoneyHeader from '../../ZonoMoney/ZonoMoneyHeader';
import _groupBy from 'lodash/groupBy';
import { BlurView } from '../../BlurView';
import {
  ArithmeticOperatorInputOptions,
  BooleanInputItemOptions,
  dispatch,
  FilterInputs,
  getAppliedFilters,
  getDateFilters,
  getWorkspaceId,
  ListInputItemOptions,
  PaymentDetailsResponse,
  PaymentsTransactionsEntity,
  SelectedDateFilterType,
  StringInputItemOptions,
  updateDateFilter,
  UploadTypes,
  useAppSelector,
  useGetCustomerPaymentsMutation,
  useLazyDownloadPaymentsQuery,
  useLazyGetBatchLogsQuery,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetPaymentDetailsQuery,
  useUploadCSVFileMutation,
} from '@zonofi/seller-rtk-store';
import { LinearGradientCard, ThemeContext, downloadText } from '@zonofi/shared';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';

interface PaymentsScreenProps { }

const PaymentsTransactionsScreen: React.FC<PaymentsScreenProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getPaymentsTransactionsDataRecords] = useGetCustomerPaymentsMutation();
  const [getCustomersList] = useLazyGetCustomerSearchRecordsQuery();
  const [getPaymentsTransactionsAggregatedData] =
    useLazyGetPaymentDetailsQuery();
  const [downloadPaymentCSV] = useLazyDownloadPaymentsQuery();
  const [uploadPayments, uploadResponse] = useUploadCSVFileMutation();
  const [getBatchLogs] = useLazyGetBatchLogsQuery();
  const [paymentTransactionsRecords, setPaymentTransactionsRecords] =
    useState<PaymentsTransactionsEntity[]>();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.PAYMENT];
  const route = useRoute();
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);

  const [sortValue, setSortValue] = useState({
    sortDirection: 'DESC',
    sortBy: 'invoiceDate',
  });

  const [searchDate, setSearchDate] = useState('');
  const [searchText, setSearchText] = useState('');
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });

  const [showCustomerList, setShowCustomerList] = useState(false);
  const inputRef = useRef(null);

  const [aggregatedData, setAggregatedData] = useState<PaymentDetailsResponse>({
    failedPaymentAmount: 0,
    pendingPaymentAmount: 0,
    successfulPaymentAmount: 0,
    responseStatus: '',
    statusCode: 0,
  });

  const tBodyRef = useRef(null);
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [showCustomersModal, setShowCustomersModal] = useState(false);
  const [searchCustomerText, setSearchCustomerText] = useState('');
  const [customers, setCustomers] = useState<any[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<{
    companyName: string;
    id: string;
  }>({ companyName: '', id: '' });
  const [selectedFilter, setSelectedFilter] = useState(
    new Map([
      ['Success', 'Success'],
      ['Failed', 'Failed'],
      ['Cancelled', 'Cancelled'],
    ])
  );

  const [showUploadPaymentsModal, setShowUploadPaymentsModal] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const [customerCode, setCustomerCode] = useState([]);
  const [paymentId, setPaymentId] = useState([]);
  const [customerIds, setCustomerIds] = useState([]);
  const [paymentStatus, setPaymentStatus] = useState(['P', 'F', 'N']);
  const [pendingAmount, setPendingAmount] = useState('');
  const [pendingAmountOperation, setPendingAmountOperation] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isFilter, setIsFilter] = useState(false);

  const updatePaymentsFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateDateFilter({
        segment: SelectedDateFilterType.PAYMENT,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };

  const { getSelectedDate } = usePaymentPage(
    date,
    route,
    sortValue,
    searchText,
    searchDate,
    pageNo,
    workspaceId,
    pageLimit
  );

  const getDateRangeString = () => {
    if (date) {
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

  const handlePaymentUpload = async () => {
    const fileUploadResult = await pickPaymentDocuments();
    if (fileUploadResult.type !== 'fail') {
      let files = await getModfiedPaymentsData(fileUploadResult.output);
      files.forEach(async (file) => {
        await uploadPayments({
          workspaceId: workspaceId,
          records: file.data,
          fileName: file.name,
          uploadType: UploadTypes.payments,
        });
      });
    } else {
      AlertMessage('Payment Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    setIsUploaded(!isUploaded);
    AlertMessage('Payment Upload', 'Upload Started', true);
  };

  useEffect(() => {
    if (uploadResponse.isSuccess) {
      onSuccess();
    }
  }, [uploadResponse]);

  const getModfiedPaymentsData = async (files) => {
    files.forEach(async (file) => {
      if (file.data) {
        const groupedClaims = _groupBy(file.data, 'paymentRefCode');
        const values = Object.values(groupedClaims);
        file.data = values.map((payments) => {
          const modifiedPayments = {
            ...payments[0],
          };
          {
            modifiedPayments.docNumber &&
              modifiedPayments.amountCleared &&
              (modifiedPayments.invoices = payments.map((payment) => {
                return {
                  docNumber: payment.docNumber,
                  amountCleared: parseInt(payment.amountCleared),
                };
              }));
          }
          delete modifiedPayments.docNumber;
          delete modifiedPayments.amountCleared;
          return modifiedPayments;
        });
      }
    });
    return files;
  };

  const pickPaymentDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: [],
    });
    return result;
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

  const convertToCsv = async (json) => {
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

  const downloadPaymentCSVFile = async () => {
    let status = Array.from(selectedFilter.keys()).map((d) => {
      return paymentStatuses.find((s) => s.key === d)?.value;
    });
    let requestObject: any = {
      endDate: date?.endDate
        ? `${moment(date.endDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_END_TIME}`
        : `${moment().endOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_END_TIME
        }`,
      startDate: date?.startDate
        ? `${moment(date.startDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_START_TIME}`
        : `${moment().startOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_START_TIME
        }`,
      sellerWorkspaceId: workspaceId,
      searchKey: searchText,
      format: 'CSV',
      status: 'P',
      reportType: 'PAYMENT',
    };

    if (status && status.length > 0) {
      requestObject.status = status;
    }
    if (
      getDaysDifference(requestObject.startDate, requestObject.endDate) <= 31
    ) {
      const response = await downloadPaymentCSV(requestObject);
      if (response?.isSuccess) {
        if (response?.data) {
          downloadText(response.data, `payments.csv`);
        }
      }
    } else {
      AlertMessage(
        'Warning',
        'Date range cannot exceed one month. Max one month of payments are allowed for download.',
        false,
        8000,
        false,
        '',
        true
      );
    }
  };

  const getDaysDifference = (startDate, endDate) => {
    let start = moment(startDate).format(Strings.DATE_FORMAT_API);
    let end = moment(endDate).format(Strings.DATE_FORMAT_API);
    let millisStart = new Date(start).getTime();
    let millisEnd = new Date(end).getTime();
    let result = (millisEnd - millisStart) / (1000 * 3600 * 24);
    return result + 1;
  };

  const getPaymentsTransactionsRecords = async () => {
    let requestObject: any = {
      endDate: date?.endDate
        ? `${moment(date.endDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_END_TIME}`
        : `${moment().endOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_END_TIME
        }`,
      startDate: date?.startDate
        ? `${moment(date.startDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_START_TIME}`
        : `${moment().startOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_START_TIME
        }`,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      includeSettlement: true,
    };

    if (customerCode?.length > 0) {
      requestObject = { customerCode: customerCode, ...requestObject };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    if (paymentId?.length > 0) {
      requestObject = { paymentIds: paymentId, ...requestObject };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    if (paymentStatus?.length > 0) {
      requestObject = { status: paymentStatus, ...requestObject };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    if (customerIds?.length > 0) {
      requestObject = { inviteIds: customerIds, ...requestObject };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    if (pendingAmount?.length > 0) {
      requestObject = { paidAmount: pendingAmount, ...requestObject };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    if (pendingAmountOperation?.length > 0) {
      requestObject = {
        paidAmountOperation: pendingAmountOperation,
        ...requestObject,
      };
      setIsFilter(true);
    } else {
      setIsFilter(isFilter || false);
    }
    try {
      const response = await getPaymentsTransactionsDataRecords(
        requestObject
      ).unwrap();
      tBodyRef.current?.scrollTo(0, 0);
      const aggregatedResponse = await getPaymentsTransactionsAggregatedData(
        requestObject
      ).unwrap();
      if (response) {
        setRecordRanges({
          endRecord: response.endRecord,
          startRecord: response.startRecord,
          totalRecords: response.total,
        });
        setPaymentTransactionsRecords(response.payments);
      }
      if (aggregatedResponse) {
        setAggregatedData(aggregatedResponse);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getPaymentsSummary = async () => {
    let requestObject: any = {
      endDate: date?.endDate
        ? `${moment(date.endDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_END_TIME}`
        : `${moment().endOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_END_TIME
        }`,
      startDate: date?.startDate
        ? `${moment(date.startDate, 'DD/MM/YYYY').format(
          Strings.DATE_FORMAT_API
        )} ${Strings.DAY_START_TIME}`
        : `${moment().startOf('week').format(Strings.DATE_FORMAT_API)} ${Strings.DAY_START_TIME
        }`,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      searchKey: searchText,
      includeSettlement: true,
    };

    try {
      const aggregatedResponse = await getPaymentsTransactionsAggregatedData(
        requestObject
      ).unwrap();

      if (aggregatedResponse) {
        setAggregatedData(aggregatedResponse);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPaymentsTransactionsRecords();
  }, [
    date,
    pageNo,
    searchText,
    selectedFilter,
    route,
    customerCode,
    paymentId,
    customerIds,
    paymentStatus,
    pendingAmount,
    pendingAmountOperation,
  ]);

  //TODO: Has to remove
  useEffect(() => {
    setTimeout(() => {
      getPaymentsSummary();
    }, 1000);
  }, []);

  useEffect(() => {
    if (
      showCustomersModal &&
      (searchCustomerText.length === 0 || searchCustomerText.length > 2)
    ) {
      buildCustomerList();
    } else if (!showCustomersModal) {
      setSearchCustomerText('');
    }
  }, [showCustomersModal, searchCustomerText]);

  const buildCustomerList = async () => {
    try {
      const response = await getCustomersList({
        workspaceId: workspaceId,
        searchKey: searchCustomerText,
      });
      setCustomers(response?.data?.customers ?? []);
    } catch (error) {
      console.error(error);
    }
  };

  const navigation = useNavigation();

  const renderUploadPaymentsHistoryModal = () => {
    return (
      <Modal
        visible={showUploadPaymentsModal}
        onDismiss={() => {
          setShowUploadPaymentsModal(false);
        }}
      >
        <BlurView />
        <View style={styles.modalUploadHistory}>
          <TabledUploadHistory
            label={'Payment Upload Log'}
            taskType={'PaymentMaster'}
            onClose={setShowUploadPaymentsModal}
            handleUpload={handlePaymentUpload}
            downloadBatchLogCsv={downloadBatchLogCsv}
            workspaceId={workspaceId}
            buttonText={'Upload Payment'}
            isUploaded={isUploaded}
          />
        </View>
      </Modal>
    );
  };

  const renderCustomersModal = () => {
    return (
      <Modal
        visible={showCustomersModal}
        onDismiss={() => {
          setShowCustomersModal(false);
        }}
      >
        <View
          style={[
            styles.customerModalBackground,
            {
              height: '56rem',
            },
          ]}
        >
          <BlurView />
          <View
            style={[
              styles.customerModalUploadHistory,
              {
                backgroundColor: theme.linearGradient.primary,
              },
            ]}
          >
            <View style={styles.customerModalTitle}>
              <View style={styles.recordPaymentHeader}>
                <Text
                  style={[styles.modalTitleText, { color: theme.text.primary }]}
                >
                  Record Payment
                </Text>
              </View>
              <View style={styles.closeIconView}>
                <img
                  src={SVGS.CloseIconSVG}
                  style={{ position: 'absolute', marginRight: '2rem' }}
                  onClick={() => {
                    setShowCustomersModal(false);
                  }}
                />
              </View>
            </View>
            <View style={styles.searchInputContainer}>
              <TextInput
                ref={inputRef}
                mode="outlined"
                label={<Text style={{ color: '#9295a5' }}>Customer Name</Text>}
                style={[
                  styles.searchInput,
                  {
                    backgroundColor: theme.linearGradient.primary,
                  },
                ]}
                onChangeText={(text) => {
                  setSearchCustomerText(text);
                }}
                value={searchCustomerText}
                placeholderTextColor="#9295a5"
                onFocus={() => {
                  setShowCustomerList(true);
                }}
                outlineColor={'#9295a5'}
                theme={{
                  colors: {
                    text: theme.text.primary,
                  },
                }}
              />
              <img
                src={SVGS.SearchIcon}
                style={{
                  marginLeft: '-2rem',
                  marginTop: '0.5rem',
                  zIndex: 999,
                  color: '#9295a5',
                }}
              />
            </View>
            {showCustomerList && (
              <View style={styles.customerListContainer}>
                <ScrollView
                  style={[
                    styles.customerList,
                    {
                      backgroundColor: theme.linearGradient.primary,
                    },
                  ]}
                  showsVerticalScrollIndicator={true}
                  persistentScrollbar={true}
                >
                  {customers.map((customer) => {
                    return (
                      <Text
                        style={[
                          styles.customerListItem,
                          { color: theme.text.primary },
                        ]}
                        onPress={() => {
                          setSelectedCustomer(customer);
                          setSearchCustomerText(customer.companyName);
                          setShowCustomerList(false);
                          inputRef.current.blur();
                        }}
                      >
                        {customer.companyName}
                        {customer?.distributorCode &&
                          ` (${customer?.distributorCode})`}
                      </Text>
                    );
                  })}
                </ScrollView>
              </View>
            )}
            <Pressable>
              <View style={styles.modalButtonContainer}>
                <LinearGradient
                  colors={['#50C9FF', '#007AB2']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <Button
                    onPress={() => {
                      setShowCustomersModal(false);
                      //@ts-ignore
                      navigation.navigate('payments', {
                        screen: 'records',
                        params: {
                          inviteId: selectedCustomer?.id,
                        },
                      });
                    }}
                    uppercase={false}
                    disabled={selectedCustomer?.companyName?.length === 0}
                  >
                    <Text style={styles.recordPaymentButtonLabel}>
                      Record Payment
                    </Text>
                  </Button>
                </LinearGradient>
              </View>
            </Pressable>
          </View>
        </View>
      </Modal>
    );
  };

  const navigateToPaymentImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'PaymentMaster',
    });
  };

  const filterPayments = (filters: FilterInputs) => {
    const customerCode = filters?.stringInputItem
      ? filters?.stringInputItem[StringInputItemOptions.customerCode]
      : '';
    const customerIds =
      filters?.listInputItem &&
      filters?.listInputItem[ListInputItemOptions.customers]
        ?.filter((x) => x.selected)
        .map((x) => x.id);
    const paymentId = filters?.stringInputItem
      ? filters?.stringInputItem[StringInputItemOptions.customerCode]
      : '';
    const paymentStatus =
      filters?.listInputItem &&
      filters?.listInputItem[ListInputItemOptions.status]
        ?.filter((x) => x.selected)
        .map((x) => x.id);
    // filters?.booleanInputItem &&
    //   filters?.booleanInputItem[BooleanInputItemOptions.PendingPayment] &&
    //   paymentStatus.push('C');
    filters?.booleanInputItem &&
      !filters?.booleanInputItem[BooleanInputItemOptions.PendingPayment] &&
      setPaymentStatus(['P', 'F', 'N']);
    const pendingAmount =
      filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.paidAmount
        ]?.value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.paidAmount
        ]?.operator === 'lt'
        ? ''
        : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.paidAmount
          ]?.value.toString()
          : '';
    const pendingAmountOperation =
      filters?.arithmeticOperatorInputItem &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.paidAmount
        ]?.value === 0 &&
        filters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.paidAmount
        ]?.operator === 'lt'
        ? ''
        : filters?.arithmeticOperatorInputItem
          ? filters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.paidAmount
          ]?.operator
          : '';
    setPageNo(1);
    setCustomerCode(customerCode);
    setPaymentId(paymentId);
    setCustomerIds(customerIds);
    _.isUndefined(paymentStatus) || _.isEmpty(paymentStatus)
      ? filters?.booleanInputItem &&
        filters?.booleanInputItem[BooleanInputItemOptions.PendingPayment]
        ? setPaymentStatus([])
        : setPaymentStatus(['P', 'F', 'N'])
      : filters?.booleanInputItem &&
        filters?.booleanInputItem[BooleanInputItemOptions.PendingPayment]
        ? setPaymentStatus([...paymentStatus, 'C'])
        : setPaymentStatus(paymentStatus);
    setPendingAmount(pendingAmount);
    setPendingAmountOperation(pendingAmountOperation);
  };

  useEffect(() => {
    if (appliedFilters) {
      filterPayments(appliedFilters);
    }
  }, [appliedFilters]);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.flexOne}
    >
      <View style={styles.screenView}>
        <View style={styles.transactionHeader}>
          <ZonoMoneyHeader />
          <PaymentsTransactionsHeader
            getDateSelectedId={(dateSelectedId) => {
              setPageNo(1);
              getSelectedDate(
                dateSelectedId,
                setOpenDateRangePickerModal,
                updatePaymentsFilterInfo,
                openDateRangePickerModal
              );
            }}
            dateRange={getDateRangeString()}
            selectedId={date.type}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            setSearchText={setSearchText}
            downloadPaymentCSVFile={downloadPaymentCSVFile}
            setPageNo={setPageNo}
          />
        </View>
        <View style={styles.subHeaderView}>
          <PaymentsTransactionsSummary
            failurePayment={aggregatedData.failedPaymentAmount ?? 0}
            pendingPayment={aggregatedData.pendingPaymentAmount ?? 0}
            successPayment={aggregatedData.successfulPaymentAmount ?? 0}
          />
          <View style={styles.paginationView}>
            <Text
              style={[
                styles.paginationText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
              {recordRanges.totalRecords}
            </Text>
            <TouchableOpacity
              style={styles.marginRightOneHalf}
              onPress={previosPage}
            >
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

        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: '78%',
            borderRadius: 4,
            marginHorizontal: 12,
            position: 'relative',
            zIndex: 0,
          }}
        >
          <View style={styles.filterView}>
            <AppliedSmartFilterView />
          </View>

          <View
            style={{
              height: isFilter ? '76%' : '81%',
              backgroundColor: theme.table.linearGradient.primary,
            }}
          >
            <PaymentsTransactionsTable
              loadingStatus={{
                loading: false,
                error: '',
              }}
              tableData={paymentTransactionsRecords}
              tBodyRef={tBodyRef}
            />
            {openDateRangePickerModal && (
              <DateRangePickerModal
                openDialog={openDateRangePickerModal}
                closeDialog={() => setOpenDateRangePickerModal(false)}
                getRangeDates={(fromDate, toDate) => {
                  updatePaymentsFilterInfo(fromDate, toDate, 'Date Range');
                }}
              />
            )}
          </View>
        </LinearGradientCard>


        <UploadPaymentsFloatingNav
          navigateToImports={navigateToPaymentImports}
          handlePaymentUpload={handlePaymentUpload}
          handleRecordPayment={() => {
            setShowCustomersModal(true);
          }}
        />
        {showCustomersModal && renderCustomersModal()}
      </View>
      {showUploadPaymentsModal && renderUploadPaymentsHistoryModal()}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  details: {
    backgroundColor: Colors.zonoBlackishShade,
  },
  table: {
    marginTop: '1%',
  },
  customerModalUploadHistory: {
    width: '560rem',
    height: '280rem',
    borderRadius: 22,
  },
  customerModalTitle: {
    flexDirection: 'row',
    marginTop: '25rem',
  },
  modalTitleText: {
    fontSize: 26,
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  searchInputContainer: {
    alignItems: 'center',
    marginTop: '30rem',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  searchInput: {
    height: '56rem',
    width: '370rem',
  },
  customerListContainer: {
    position: 'relative',
    zIndex: 9999,
  },
  customerList: {
    alignSelf: 'center',
    position: 'absolute',
    width: '66%',
    marginLeft: '3%',
    maxHeight: '300rem',
    borderRadius: 6,
    borderColor: '#34353E',
    borderWidth: '1rem',
  },
  customerListItem: {
    fontSize: '16rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    opacity: 1,
    marginTop: '4rem',
    marginBottom: '4rem',
    marginLeft: '4rem',
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: '30rem',
  },
  modalButton: {
    marginLeft: '3%',
    width: '66%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '56rem',
    alignItems: 'center',
  },
  customerModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexOne: {
    flex: 1,
  },
  screenView: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  subHeaderView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginVertical: 8,
    // height: '8%',
    width: '100%',
    borderRadius: 20,
  },
  paginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginRight: '2%',
    width: '18%',
  },
  paginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    marginRight: 10,
    marginBottom: 2,
  },
  marginRightOneHalf: {
    marginRight: '1.5%',
  },
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordPaymentButtonLabel: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  transactionHeader: {
    height: '7.75%',
    flexDirection: 'row',
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius: '4px',
  },
});

export default PaymentsTransactionsScreen;

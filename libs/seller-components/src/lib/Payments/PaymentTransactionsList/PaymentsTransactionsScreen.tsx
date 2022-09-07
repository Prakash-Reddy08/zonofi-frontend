import { useRoute, useNavigation } from '@react-navigation/native';
import { AxiosResponse } from 'axios';
import React, { useEffect, useState, useRef } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  PaymentsTransactionsAggregatedResponse,
  PaymentsTransactionsEntity,
  PaymentsTransactionsPayloadProps,
  PaymentsTransactionsResponse,
} from '../../../State/Ducks/Payments/interfaces';
import PaymentsTransactionsHeader from './PaymentsTransactionsHeader';
import PaymentsTransactionsSummary from './PaymentsTransactionsSummary';
import PaymentsTransactionsTable from './PaymentsTransactionsTable/Table';
import leftArrowCircleIcon from '../../../Assets/leftArrowCircleIcon.svg';
import rightArrowCircleIcon from '../../../Assets/rightArrowCircleIcon.svg';
import leftArrowCircleIconActive from '../../../Assets/leftArrowCircleIconActive.svg';
import rightArrowCircleIconActive from '../../../Assets/rightArrowCircleIconActive.svg';
import usePaymentPage from '../custom-hooks/getPaymentScreen';
import { Colors } from '../colors';
import DateRangePickerModal from './DateFilter/DateRangePickerModal';
import { BlurView } from 'expo-blur';
import EStyleSheet from 'react-native-extended-stylesheet';
import closeIcon from '../../../Assets/closeIcon.svg';
import searchIcon from '../../../Assets/searchIcon.svg';
import { TextInput, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment-timezone';
import _ from 'lodash';
import { paymentStatuses } from '../helpers';
import { Strings } from '../constants';
import UploadPaymentsFloatingNav from './UploadPaymentsFloatingNav';
import { AlertMessage } from 'Common/Components/AlertMessage';
import { DocumentPicker } from '../../../Common/Utils';
import DocumentDownloaderWeb from '../../../Common/Utils/Documents/DocumentDownloader/DocumentDownloader.web';
import TabledUploadHistory from '../../../Common/UploadHistoryTable/Table';
import ZonoMoneyHeader from 'Features/ZonoMoney/ZonoMoneyHeader';
import _groupBy from 'lodash/groupBy';
import {
  getUserPreferencesState,
  updateFilterInfo,
} from '../../../State/Ducks/UserPreferences/Operations';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { UserPreferenceEnum } from '../../../State/Ducks/UserPreferences/userPreferencesModel';
import { dispatch } from 'App';
interface PaymentsScreenProps {
  getPaymentsTransactionsDataRecords: (
    payload: PaymentsTransactionsPayloadProps
  ) => Promise<AxiosResponse<PaymentsTransactionsResponse>>;
  workspaceId: string;
  paymentTransactionsRecords: PaymentsTransactionsEntity[];
  getCustomersList: (payload: any) => Promise<AxiosResponse<any>>;
  getPaymentsTransactionsAggregatedData: (
    payload: PaymentsTransactionsPayloadProps
  ) => Promise<AxiosResponse<PaymentsTransactionsAggregatedResponse>>;
  uploadPayments: any;
  getUploadPaymentHistory: any;
  getBatchLogs: any;
  downloadPaymentCSV: any;
}

const PaymentsTransactionsScreen: React.FC<PaymentsScreenProps> = ({
  getPaymentsTransactionsDataRecords: getPaymentsTransactionsDataRecords,
  workspaceId,
  paymentTransactionsRecords: paymentTransactionsRecords,
  getCustomersList: getCustomersList,
  getPaymentsTransactionsAggregatedData,
  uploadPayments,
  getUploadPaymentHistory,
  getBatchLogs,
  downloadPaymentCSV,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.PAYMENT];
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

  const [aggregatedData, setAggregatedData] =
    useState<PaymentsTransactionsAggregatedResponse>({
      currency: 'INR',
      failedPaymentAmount: 0,
      pendingPaymentAmount: 0,
      successfulPaymentAmount: 0,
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
  const [selectedFilter, setSelectedFilter] = useState(new Map());
  const [showUploadPaymentsModal, setShowUploadPaymentsModal] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  const updatePaymentsFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateFilterInfo({
        id: UserPreferenceEnum.PAYMENT,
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
      await uploadPayments(
        {
          files: files,
          onSuccess: onSuccess,
        },
        'Payment'
      );
    } else {
      AlertMessage('Payment Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    setIsUploaded(!isUploaded);
    AlertMessage('Payment Upload', 'Upload Started', true);
  };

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
    const response = await getBatchLogs({ batchId: batchId });
    let logs = Object.keys(response).map((r) => response[r]);
    const csvData = await convertToCsv([].concat(...logs));
    DocumentDownloaderWeb.downloadText(csvData, `${batchId}.csv`);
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
        : `${moment().endOf('week').format(Strings.DATE_FORMAT_API)} ${
            Strings.DAY_END_TIME
          }`,
      startDate: date?.startDate
        ? `${moment(date.startDate, 'DD/MM/YYYY').format(
            Strings.DATE_FORMAT_API
          )} ${Strings.DAY_START_TIME}`
        : `${moment().startOf('week').format(Strings.DATE_FORMAT_API)} ${
            Strings.DAY_START_TIME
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
      if (response?.status === 200) {
        if (response?.data) {
          DocumentDownloaderWeb.downloadText(response.data, `payments.csv`);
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
    let status = Array.from(selectedFilter.keys()).map((d) => {
      return paymentStatuses.find((s) => s.key === d)?.value;
    });
    let requestObject: any = {
      endDate: date?.endDate
        ? `${moment(date.endDate, 'DD/MM/YYYY').format(
            Strings.DATE_FORMAT_API
          )} ${Strings.DAY_END_TIME}`
        : `${moment().endOf('week').format(Strings.DATE_FORMAT_API)} ${
            Strings.DAY_END_TIME
          }`,
      startDate: date?.startDate
        ? `${moment(date.startDate, 'DD/MM/YYYY').format(
            Strings.DATE_FORMAT_API
          )} ${Strings.DAY_START_TIME}`
        : `${moment().startOf('week').format(Strings.DATE_FORMAT_API)} ${
            Strings.DAY_START_TIME
          }`,
      pageNo: pageNo,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      searchKey: searchText,
      includeSettlement: true,
    };

    if (status && status.length > 0) {
      requestObject.status = status;
    }

    const response = await getPaymentsTransactionsDataRecords(requestObject);
    tBodyRef.current?.scrollTo(0, 0);
    const aggregatedResponse = await getPaymentsTransactionsAggregatedData(
      requestObject
    );
    if (response) {
      if (response.status === 200) {
        if (response.data) {
          console.log('Data', response.data);
          setRecordRanges({
            endRecord: response.data.endRecord,
            startRecord: response.data.startRecord,
            totalRecords: response.data.total,
          });
        }
      }
    }
    if (aggregatedResponse) {
      if (aggregatedResponse.status === 200 && aggregatedResponse.data) {
        setAggregatedData(aggregatedResponse.data);
      }
    }
  };

  useEffect(() => {
    getPaymentsTransactionsRecords();
  }, [date, pageNo, searchText, selectedFilter, route]);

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
    const response = await getCustomersList({
      workspaceId: workspaceId,
      searchKey: searchCustomerText,
    });
    setCustomers(response?.data?.records ?? []);
    console.log(response);
  };

  const navigation = useNavigation();

  const renderUploadPaymentsHistoryModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showUploadPaymentsModal}
        onRequestClose={() => {
          setShowUploadPaymentsModal(false);
        }}
      >
        <BlurView intensity={100} style={styles.modalBackground}>
          <View style={styles.modalUploadHistory}>
            <TabledUploadHistory
              label={'Payment Upload Log'}
              taskType={'PaymentMaster'}
              onClose={setShowUploadPaymentsModal}
              handleUpload={handlePaymentUpload}
              downloadBatchLogCsv={downloadBatchLogCsv}
              workspaceId={workspaceId}
              getUploadHistory={getUploadPaymentHistory}
              buttonText={'Upload Payment'}
              isUploaded={isUploaded}
            />
          </View>
        </BlurView>
      </Modal>
    );
  };

  const renderCustomersModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showCustomersModal}
        onRequestClose={() => {
          setShowCustomersModal(false);
        }}
      >
        <BlurView intensity={100} style={styles.customerModalBackground}>
          <View style={styles.customerModalUploadHistory}>
            <View style={styles.customerModalTitle}>
              <View style={styles.recordPaymentHeader}>
                <Text style={styles.modalTitleText}>Record Payment</Text>
              </View>
              <View style={styles.closeIconView}>
                <img
                  src={closeIcon}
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
                label="Customer Name"
                style={styles.searchInput}
                onChangeText={(text) => {
                  setSearchCustomerText(text);
                }}
                value={searchCustomerText}
                placeholderTextColor="#9295a5"
                onFocus={() => {
                  setShowCustomerList(true);
                }}
              />
              <img
                src={searchIcon}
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
                  style={styles.customerList}
                  showsVerticalScrollIndicator={true}
                  persistentScrollbar={true}
                >
                  {customers.map((customer) => {
                    return (
                      <Text
                        style={styles.customerListItem}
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
            <Pressable
              onPress={() => {
                setShowCustomersModal(false);
                navigation.reset({
                  //@ts-ignore
                  routes: [{ name: 'channels' }],
                });
                // navigation.navigate('records', {
                //   id: '',
                //   inviteId: selectedCustomer?.id,
                // });
                //@ts-ignore
                navigation.navigate('payments', {
                  screen: 'records',
                  params: {
                    inviteId: selectedCustomer?.id,
                  },
                });
              }}
            >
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
                      // navigation.navigate('records', {
                      //   inviteId: selectedCustomer?.id,
                      // });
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
        </BlurView>
      </Modal>
    );
  };

  const navigateToPaymentImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'PaymentMaster',
    });
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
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
            setShowCustomersModal={setShowCustomersModal}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            setSearchText={setSearchText}
            downloadPaymentCSVFile={downloadPaymentCSVFile}
            setPageNo={setPageNo}
          />
        </View>
        <View style={styles.subHeaderView}>
          <PaymentsTransactionsSummary
            failurePayment={aggregatedData.failedPaymentAmount}
            pendingPayment={aggregatedData.pendingPaymentAmount}
            successPayment={aggregatedData.successfulPaymentAmount}
          />
          <View style={styles.paginationView}>
            <Text style={styles.paginationText}>
              {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
              {recordRanges.totalRecords}
            </Text>

            <TouchableOpacity
              style={styles.marginRightOneHalf}
              onPress={previosPage}
            >
              <img
                src={
                  pageNo > 1 ? leftArrowCircleIconActive : leftArrowCircleIcon
                }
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
        </View>

        <View style={styles.tranasactionTableView}>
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
    backgroundColor: '#21222b',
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
    backgroundColor: '#21222B',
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
    backgroundColor: '#21222b',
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
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    //paddingBottom: 20,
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
    marginHorizontal: 15,
    marginVertical: 10,
    height: '8%',
    width: '100%',
  },
  paginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginLeft: '-2%',
    width: '18%',
  },
  paginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
    marginRight: 10,
    marginBottom: 2,
  },
  marginRightOneHalf: {
    marginRight: '1.5%',
  },
  tranasactionTableView: {
    height: '81%',
    backgroundColor: Colors.zonoBlackishShade,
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
    height: '8.75%',
    flexDirection: 'row',
    width: '100%',
  },
});

export default PaymentsTransactionsScreen;

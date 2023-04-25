import React, { useEffect, useState, useRef } from 'react';
import {
  SectionList,
  Text,
  TouchableOpacity,
  View,
  BackHandler,
  Dimensions,
  Animated,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { useLinkTo, useIsFocused } from '@react-navigation/native';
import { connect } from 'react-redux';
import moment from 'moment';
import _groupBy from 'lodash/groupBy';
import _orderBy from 'lodash/orderBy';
import _uniq from 'lodash/uniq';
import EStyleSheet from 'react-native-extended-stylesheet';

import Header from './header';
import LedgerDetailsListView from './LedgerDetailsListView.web';
import ClearingTransactionHeader from './ClearingTransactionHeader.web';
import ClearingTransactionView from './ClearingTransactionView.web';

// removed seller store

// import {
//   downloadsOperations,
//   getSelectedPrincipal,
//   ledgerOperations,
//   linkedWorkspacesOperations,
//   useAppSelector,
//   userOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import {
  DocumentDownloader as DocumentDownloaderWeb,
  envConfig,
} from '@zonofi/seller-helpers';

// import {voucherType} from '../voucherType';

// const voucherType = [
//   {name: 'Purchase Invoice', type: 'PI'},
//   {name: 'Credit Note', type: 'CN'},
//   {name: 'Payment Done', type: 'PD'},
//   {name: 'Debit Note', type: 'DN'},
// ];

const LedgerDetails = (props) => {
  const theme = useTheme();
  const { colors, fonts } = theme;
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  // const {
  //   getLedgerSummary,
  //   getLedgerTransactions,
  //   getLedgerTransactionSearch,
  //   getLedgerBalance,
  //   workspaceData,
  //   ledgerItems,
  //   linkedWorkSpaceData,
  //   downloadLedger,
  //   pendingLedgerDownloadTasks,
  //   downloadedFiles,
  //   customerName,
  //   downloadSignedUrlLedger,

  //   // voucherTypes
  // } = props;
  const pageSize = 20;
  const date = props.route?.params?.date ?? '';
  const getInitialStartDate = date
    ? moment(date).startOf('month').toDate()
    : moment().subtract(29, 'days').toDate();

  const getInitialEndDate = date
    ? moment(date).endOf('month').toDate()
    : new Date();

  const jnjPrincipalWorkspaceIds: string[] = envConfig
    .getConfigValue('JNJ_PRINCIPAL_IDs')
    ?.split(',');
  const cutOffDate = envConfig.getConfigValue('JNJ_CUTOFF_DATE');
  // const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  // let monthStartDate = new Date();
  // monthStartDate.setDate(monthStartDate.getDate() - 29);

  const [tabIndex, setTabIndex] = useState(date ? 1 : 0);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(new Map());
  const [summaryData, setSummaryData] = useState();
  const [balanceData, setBalanceData] = useState();
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isShare, setIsShare] = useState(false);
  const [downloadFileId, setDownloadFileId] = useState('');
  const [isDownload, setIsDownload] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isShowTransaction, setIsShowTransaction] = useState(false);
  const [clearingTransactionData, setClearingTransactionData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [voucherTypes, setVoucherTypes] = useState([]);
  // console.log('ledgerItems', ledgerItems);
  const flatListRef = useRef(null);
  // let isShowHeader;
  // if (isSearchOpen) {
  //   if (selectedFilter?.size) {
  //     isShowHeader = false;
  //   } else {
  //     isShowHeader = true;
  //   }
  // } else {
  //   isShowHeader = true;
  // }
  const jnjJanCutOffEnabled: boolean = envConfig.getConfigValue(
    'JNJ_CUTOFF_JAN_ENABLED'
  );

  const getInitialDates = () => {
    // if (
    //   selectedPrincipal?.principalWorkspaceId &&
    //   jnjPrincipalWorkspaceIds?.includes(
    //     selectedPrincipal?.principalWorkspaceId
    //   ) &&
    //   cutOffDate &&
    //   moment(cutOffDate).diff(moment(getInitialStartDate), 'days') >= 0 &&
    //   moment(cutOffDate).diff(moment(getInitialEndDate), 'days') <= 0
    // ) {
    //   setStartDate(moment().month(10).startOf('month').toDate());
    //   setEndDate(moment().toDate());
    // } else {
    //   setStartDate(getInitialStartDate);
    //   setEndDate(getInitialEndDate);
    // }

    // if (
    //   selectedPrincipal?.principalWorkspaceId &&
    //   jnjPrincipalWorkspaceIds?.includes(
    //     selectedPrincipal?.principalWorkspaceId
    //   ) &&
    //   jnjJanCutOffEnabled &&
    //   moment(getInitialStartDate).month() === 0
    // ) {
    //   setStartDate(moment(getInitialStartDate).add(1, 'days').toDate());
    //   setEndDate(getInitialEndDate);
    // }
  };
  // useEffect(() => {
  //   if (selectedPrincipal?.principalWorkspaceId || selectedPrincipal?.id) {
  //     getInitialDates();
  //   }
  // }, [selectedPrincipal]);

  // useEffect(() => {
  //   if (isFocused) {
  //     if (!selectedFilter.size) {
  //       setPageNo(1);
  //       setIsSearchOpen(false);
  //       setSearchText('');
  //     }
  //     buildData();
  //   }
  // }, [tabIndex, endDate, isFocused, selectedFilter, selectedPrincipal]);

  // useEffect(() => {
  //   if (searchText.length > 2) {
  //     setPageNo(1);
  //     onSearch(1);
  //   } else {
  //     handleLedgerTransactions();
  //   }
  // }, [searchText]);

  // useEffect(() => {
  //   if (searchText.length > 2) {
  //     onSearch();
  //   }
  // }, [searchText]);

  // useEffect(() => {
  //   handleLedgerTransactions();
  // }, [selectedFilter]);

  // useEffect(() => {
  //   BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
  //   return () => {
  //     BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
  //   };
  // }, [isSearchOpen]);

  // useEffect(() => {
  //   let downloaded = downloadedFiles.filter((d) => {
  //     return d.id === downloadFileId;
  //   });

  //   if (downloaded[0]?.status === 'S') {
  //     setTimeout(() => setIsDownload(false), 2300);
  //   } else if (downloaded[0]?.status === 'F') {
  //     setIsDownload(false);
  //   }
  // }, [downloadedFiles]);

  const hardwareBackPress = () => {
    if (isSearchOpen) {
      setPageNo(1);
      setSearchText('');
      setIsSearchOpen(false);
      setSelectedFilter(new Map());
    } else {
      props.navigation.goBack();
    }
    return true;
  };

  // const onSearch = () => {
  //   getLedgerTransactionSearch({
  //     workspaceId: workspaceData.id,
  //     searchKey: searchText,
  //     pageNo: 1,
  //     pageSize: 10,
  //   });
  // };

  // const buildData = () => {
  //   handleLedgerTransactions();
  //   if (!selectedFilter?.size) {
  //     handleLedgerBalance();
  //     handleLedgerSummary();
  //   }
  // };

  // const handleDownload = async (type) => {
  //   setIsDownload(true);

  //   const partyWorkspaceId = selectedPrincipal?.id;

  //   const fromDate = moment(startDate).format('DD/MM/YYYY');
  //   const toDate = moment(endDate).format('DD/MM/YYYY');

    // const response = await downloadLedger({
    //   workspaceId: workspaceData.id,
    //   downloadContentType: type,
    //   partyWorkspaceId,
    //   fromDate,
    //   toDate,
      // pageNo,
      // pageSize: 5,
    // });
    // const signUrlResponse = await downloadSignedUrlLedger({
    //   destination: 'workspaces',
    //   contentType: type,
    //   method: 'get',
    //   workspaceId: workspaceData.id,
    //   fileName: `/${response?.id}.${type}`,
    // });
    // setTimeout(() => {
    //   DocumentDownloaderWeb.downloadFile(
    //     signUrlResponse.presignedUrl,
    //     `${response?.id}.${type}`,
    //     type
    //   );
    // }, 1000);
  //   setIsDownload(false);
  // };

  // const handlePDF = async () => {
  //   // setIsShare(true);
  //   await handleDownload('pdf');
  // };

  // const handleCSV = async () => {
  //   await handleDownload('csv');
  // };

  //   if (isShare) {
  //     const dirs = RNFetchBlob.fs.dirs;
  //     let downloaded = downloadedFiles.filter((d) => {
  //       return d.id === downloadFileId;
  //     });
  //     let downloadPath = `${dirs.DownloadDir}/${downloaded[0]?.id}.pdf`;
  //     const shareImage = {
  //       title: 'share Report via ',
  //       url: `file://${downloadPath}`,
  //       type: 'application/pdf',
  //     };
  //     if (downloaded[0]?.status === 'S') {
  //       Share.open(shareImage).catch((err) => // console.log(err));
  //       setDownloadFileId('');
  //     }
  //   }

  // const handleLedgerBalance = async () => {
  //   let partyWorkspaceId = selectedPrincipal?.id;

  //   const balanceResponse = await getLedgerBalance({
  //     workspaceId: workspaceData.id,
  //     partyWorkspaceId,
  //     fromDate: moment(startDate).format('DD/MM/YYYY'),
  //     toDate: moment(endDate).format('DD/MM/YYYY'),
  //   });
  //   setBalanceData(balanceResponse?.data);
  // };

  // const handleLedgerSummary = async () => {
  //   if (startDate && endDate) {
  //     let partyWorkspaceId = selectedPrincipal?.id;

  //     const summaryResponse = await getLedgerSummary({
  //       workspaceId: workspaceData.id,
  //       // partyType: 'CUSTOMER',
  //       partyWorkspaceId,
  //       fromDate: moment(startDate).format('DD/MM/YYYY'),
  //       toDate: moment(endDate).format('DD/MM/YYYY'),
  //     });
  //     setSummaryData(summaryResponse?.data);
  //   }
  // };

  // const handleLedgerTransactions = async (number = 1) => {
  //   if (startDate && endDate) {
  //     let partyWorkspaceId = selectedPrincipal?.id;
  //     let payloadObj = {
  //       workspaceId: workspaceData.id,
  //       partyWorkspaceId,
  //       pageNo: number,
  //       pageSize: pageSize,
  //       paginate: true,
  //       fromDate: moment(startDate).format('DD/MM/YYYY'),
  //       toDate: moment(endDate).format('DD/MM/YYYY'),
  //       filter: '',
  //     };

  //     if (selectedFilter?.size) {
  //       payloadObj.filter = JSON.stringify({
  //         voucherType: Array.from(selectedFilter.keys()),
  //       });
  //     }
  //     const response = await getLedgerTransactions(payloadObj);
  //     // // console.log("3432432432", response);
  //     if (response?.data?.records?.length) {
  //       setTotalRecords(response?.data?.totalCount);
  //       setStartRecord(response?.data?.startRecord);
  //       setEndRecord(response?.data?.endRecord);
  //       const voucherTypesArray = _uniq(
  //         response?.data?.voucherTypes.map((item) => {
  //           return { name: item.value.trim(), type: item.voucherType };
  //         })
  //       );
  //       setVoucherTypes(voucherTypesArray);
  //       setStopFetching(true);
  //     } else {
  //       setStopFetching(false);
  //       setTotalRecords(0);
  //       setStartRecord(0);
  //       setEndRecord(0);
  //     }

  //     setIsLoading(false);
  //   }
  // };

  // const onChangeText = (text) => {
  //   setSearchText(text);
  // };

  // const onSearch = async (number = 1) => {
  //   const response = await getLedgerTransactionSearch({
  //     workspaceId: workspaceData.id,
  //     searchKey: searchText,
  //     pageNo: number,
  //     pageSize: pageSize,
  //     paginate: true,
  //   });
  //   if (response?.data?.records?.length) {
  //     setTotalRecords(response?.data?.totalCount);
  //     setStartRecord(response?.data?.startRecord);
  //     setEndRecord(response?.data?.endRecord);
  //     setStopFetching(true);
  //   } else {
  //     setStopFetching(false);
  //   }
  //   setIsLoading(false);
  // };

  // const resetSearch = () => {
  //   setSearchText('');
  //   setIsSearchOpen(false);
  // };

  // const onFilterSelection = (item) => {
  //   let oldSelectedFilter = new Map(selectedFilter);
  //   if (oldSelectedFilter.get(`${item.type}`)) {
  //     oldSelectedFilter.delete(`${item.type}`);
  //   } else {
  //     oldSelectedFilter.set(`${item.type}`, item.name);
  //   }
  //   setPageNo(1);
  //   setSelectedFilter(oldSelectedFilter);
  // };

  // // const onPagination = () => {
  // //   if (stopFetching) {
  // //     setIsLoading(true);
  // //     setPageNo(pageNo + 1);
  // //     handleLedgerTransactions();
  // //   }
  // // };

  // const onStartDateChange = (e) => {
  //   setStartDate(e);
  // };

  // const onEndDateChange = (e) => {
  //   setEndDate(e);
  // };

  // const onNextPage = () => {
  //   flatListRef.current.scrollTo(0, 0);
  //   setPageNo(pageNo + 1);
  //   if (searchText !== '') {
  //     onSearch(pageNo + 1);
  //   } else {
  //     handleLedgerTransactions(pageNo + 1);
  //   }
  // };

  // const onPreviousPage = () => {
  //   flatListRef.current.scrollTo(0, 0);
  //   setPageNo(pageNo - 1);
  //   if (searchText !== '') {
  //     onSearch(pageNo - 1);
  //   } else {
  //     handleLedgerTransactions(pageNo - 1);
  //   }
  // };

  return (
    <View style={{ flex: 1 }}>
      {/* {isShowTransaction ? (
        <ClearingTransactionHeader
          linkedWorkSpaceData={linkedWorkSpaceData}
          setIsShowTransaction={setIsShowTransaction}
          setClearingTransactionData={setClearingTransactionData}
          customerName={customerName}
          flatListRef={flatListRef}
        />
      ) : (
        <Header
          linkedWorkSpaceData={linkedWorkSpaceData}
          goBack={() => window.history.back()}
          isSearchOpen={isSearchOpen}
          onChangeText={onChangeText}
          searchText={searchText}
          setSearchText={setSearchText}
          setIsSearchOpen={setIsSearchOpen}
          onSearch={onSearch}
          onStartDateChange={onStartDateChange}
          onEndDateChange={onEndDateChange}
          startDate={startDate}
          endDate={endDate}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          isDownload={isDownload}
          // handleDownloadCSV={handleDownloadCSV}
          handleCSV={handleCSV}
          handlePDF={handlePDF}
          filterData={voucherTypes}
          onFilterSelection={onFilterSelection}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
          isFilterOpen={isFilterOpen}
          setIsFilterOpen={setIsFilterOpen}
          totalRecords={totalRecords}
          endRecord={endRecord}
          startRecord={startRecord}
          pageNo={pageNo}
          pageSize={pageSize}
          customerName={customerName}
          balanceData={balanceData}
          isShowTransaction={isShowTransaction}
          resetSearch={resetSearch}
        />
      )}
      {isShowTransaction ? (
        <ClearingTransactionView
          balanceData={balanceData}
          ledgerItems={clearingTransactionData}
          isFilterOpen={isFilterOpen}
          isShowTransaction={isShowTransaction}
          setIsShowTransaction={setIsShowTransaction}
          setClearingTransactionData={setClearingTransactionData}
        />
      ) : (
        <LedgerDetailsListView
          balanceData={balanceData}
          ledgerItems={ledgerItems}
          isFilterOpen={isFilterOpen}
          isShowTransaction={isShowTransaction}
          setIsShowTransaction={setIsShowTransaction}
          setClearingTransactionData={setClearingTransactionData}
          flatListRef={flatListRef}
        />
      )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  topView: {
    // position: 'absolute',
    // top: '25rem',
    // right: '15rem',
    marginRight: '15rem',
    backgroundColor: '#1a1b23',
    width: '100rem',
    height: '36rem',
    borderRadius: '4rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconView: {
    width: '46rem',
    height: '30rem',
    marginHorizontal: '2rem',
    borderRadius: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.id ?? '';
  // let customerName = props.route?.params?.customerName ?? '';
  // let user = userOperations.getUser();
  // // @ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // let ledgerItems = ledgerOperations.getLedgerItems();
  // // const voucherTypesArray = _uniq(ledgerItems.map((item) => item.voucherType));
  // // let voucherTypes = [];
  // // for (const voucher of voucherType) {
  // //   if (voucherTypesArray.includes(voucher.type)) {
  // //     voucherTypes.push(voucher);
  // //   }
  // // }

  // let linkedWorkSpaceData =
  //   // @ts-ignore
  //   linkedWorkspacesOperations.getLinkedWorkspaceById(id);
  // let pendingLedgerDownloadTasks =
  //   downloadsOperations.getPendingLedgerDownloadTasks(id);

  // // @ts-ignore
  // let downloadedFiles = downloadsOperations.getAllDownloads();
  // // console.log('pendingLedgerDownloadTasks', pendingLedgerDownloadTasks);
  // return {
  //   workspaceData,
  //   ledgerItems,
  //   linkedWorkSpaceData,
  //   pendingLedgerDownloadTasks,
  //   downloadedFiles,
  //   customerName,
  //   // voucherTypes,
  // };
};

const mapDispatchToProps = {
  // getLedgerSummary: ledgerOperations.getLedgerSummary,
  // getLedgerTransactions: ledgerOperations.getLedgerTransaction,
  // getLedgerBalance: ledgerOperations.getLedgerBalance,
  // getLedgerTransactionSearch: ledgerOperations.getLedgerTransactionSearch,
  // downloadLedger: ledgerOperations.downloadLedger,
  // downloadSignedUrlLedger: ledgerOperations.downloadSignedUrlLedger,
};

export default connect(mapStateToProps, mapDispatchToProps)(LedgerDetails);

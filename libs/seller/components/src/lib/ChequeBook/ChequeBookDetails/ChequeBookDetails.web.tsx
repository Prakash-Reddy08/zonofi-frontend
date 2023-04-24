import React, { useEffect, useState } from 'react';
import { View, BackHandler } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { connect } from 'react-redux';
import moment from 'moment';

// removed seller store

// import {
//   ledgerOperations,
//   chequeBookOperations,
//   userOperations,
//   workspacesOperations,
//   linkedWorkspacesOperations,
//   downloadsOperations,
// } from '@zonofi/seller-store';
import ChequeBookDetailsListView from './ChequeBookDetailsListView.web';
import {
  AnalyticsService,
  DocumentDownloader as DocumentDownloaderWeb,
} from '@zonofi/seller-helpers';
import HeaderWeb from './header.web';
import { PrincipalHeader } from '../../PrincipalHeader';

export const statusType = [
  { name: 'Active', type: 'A' },
  { name: 'Banked', type: 'B' },
  { name: 'Voided', type: 'V' },
  { name: 'Bounced', type: 'BD' },
];

export const voucherTypes = [
  { name: 'Sale Invoice', type: 'SI' },
  { name: 'Purchase Invoice', type: 'PI' },
  { name: 'Payment Recieved', type: 'PR' },
  { name: 'Payment Done', type: 'PD' },
  { name: 'Credit Note', type: 'CN' },
  { name: 'Debit Note', type: 'DN' },
  { name: 'Part Payment Credit', type: 'PPC' },
  { name: 'Part Payment due Debit', type: 'PPD' },
  { name: 'Payment Due', type: 'DP' },
  { name: 'Awaiting Payment', type: 'AP' },
];

const ChequeBookDetails = (props) => {
  const isFocused = useIsFocused();
  // const {
  //   workspaceData,
  //   linkedWorkSpaceData,
  //   downloadedFiles,
  //   customerName,
  //   chequeGroupItems,
  //   getChequeBookReports,
  //   searchChequeBookReports,
  //   downloadChequeBookReports,
  //   downloadPresignedUrl,
  // } = props;

  // console.log(chequeGroupItems, 'Cheque data1');
  // const principalCheckbook = props.route.params.principal ?? false;

  // const date = props.route?.params?.date ?? '';
  // const getInitialStartDate = date
  //   ? moment(date).startOf('month').toDate()
  //   : moment().subtract(29, 'days').toDate();

  // const getInitialEndDate = date
  //   ? moment(date).endOf('month').toDate()
  //   : new Date();

  // let monthStartDate = new Date();
  // monthStartDate.setDate(monthStartDate.getDate() - 29);

  // const [tabIndex, setTabIndex] = useState(date ? 1 : 0);
  // const [startDate, setStartDate] = useState(getInitialStartDate);
  // const [endDate, setEndDate] = useState(getInitialEndDate);
  // const [isSearchOpen, setIsSearchOpen] = useState(false);
  // const [searchText, setSearchText] = useState('');
  // const [selectedFilter, setSelectedFilter] = useState(new Map());
  // const [pageNo, setPageNo] = useState(1);
  // const [stopFetching, setStopFetching] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  // const [downloadFileId, setDownloadFileId] = useState('');
  // const [isDownload, setIsDownload] = useState(false);
  // const [isFilterOpen, setIsFilterOpen] = useState(false);
  // const [totalRecords, setTotalRecords] = useState(0);
  // const [startRecord, setStartRecord] = useState(0);
  // const [endRecord, setEndRecord] = useState(0);
  // const [statuses, setStatuses] = useState(statusType);

  // const partyWorkspaceId = props.route?.params?.id ?? '';
  // const partyType = props.route?.params?.partyType ?? 'P';
  // useEffect(() => {
  //   if (isFocused) {
  //     if (!selectedFilter.size) {
  //       setPageNo(1);
  //       setIsSearchOpen(false);
  //       setSearchText('');
  //     }
  //     buildData();
  //   }
  // }, [tabIndex, startDate, endDate, isFocused, selectedFilter]);

  // useEffect(() => {
  //   if (searchText.length > 2) {
  //     setPageNo(1);
  //     onSearch(1);
  //   } else {
  //     handleChequeTransactions();
  //   }
  // }, [searchText]);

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

  //   if (downloadedFiles[0]?.status === 'S') {
  //     setTimeout(() => setIsDownload(false), 2300);
  //   } else if (downloadedFiles[0]?.status === 'F') {
  //     setIsDownload(false);
  //   }
  // }, [downloadedFiles]);

  // const hardwareBackPress = () => {
  //   if (isSearchOpen) {
  //     setPageNo(1);
  //     setSearchText('');
  //     setIsSearchOpen(false);
  //     setSelectedFilter(new Map());
  //   } else {
  //     props.navigation.goBack();
  //   }
  //   return true;
  // };

  // const buildData = () => {
  //   handleChequeTransactions();
  // };

  // const handleDownload = async (type) => {
  //   const response = await downloadChequeBookReports({
  //     workspaceId: workspaceData.id,
  //     downloadContentType: type,
  //     partyWorkspaceId,
  //     partyType,
  //     fromDate: moment(startDate).format('DD/MM/YYYY'),
  //     toDate: moment(endDate).format('DD/MM/YYYY'),
  //   });
  //   const signedUrlResponse = await downloadPresignedUrl({
  //     destination: 'workspaces',
  //     contentType: 'csv',
  //     method: 'get',
  //     workspaceId: workspaceData.id,
  //     fileName: `/${response?.id}.csv`,
  //   });
  //   setTimeout(() => {
  //     DocumentDownloaderWeb.downloadFile(
  //       signedUrlResponse.presignedUrl,
  //       response?.id,
  //       'csv'
  //     );
  //   }, 2000);
  //   setIsDownload(false);
  // };

  // const handleCSV = async () => {
  //   // setDownloadFileId('');
  //   setIsDownload(true);
  //   await handleDownload('csv');
  // };

  // const handleChequeTransactions = async (number = 1) => {
  //   try {
  //     let payloadObj = {
  //       workspaceId: workspaceData.id,
  //       pageNo: number,
  //       pageSize: 20,
  //       partyWorkspaceId,
  //       partyType,
  //     };
  //     console.log(
  //       'handleChequeTransactions',
  //       payloadObj,
  //       tabIndex,
  //       selectedFilter.size
  //     );
  //     if (selectedFilter.size) {
  //       //@ts-ignore
  //       payloadObj.filter = JSON.stringify({
  //         PaymentStatus: Array.from(selectedFilter.keys()),
  //       });
  //     }
  //     //@ts-ignore
  //     payloadObj.fromDate = moment(startDate).format('DD/MM/YYYY');
  //     //@ts-ignore
  //     payloadObj.toDate = moment(endDate).format('DD/MM/YYYY');
  //     console.log('handleChequeTransactions1', payloadObj);
  //     const response = await getChequeBookReports(payloadObj);
  //     console.log(response.data, 'getChequeBook');
  //     if (response.data.records.length) {
  //       setTotalRecords(response?.data?.totalCount);
  //       setStartRecord(response?.data?.startRecord);
  //       setEndRecord(response?.data?.endRecord);
  //       setStopFetching(true);
  //     } else {
  //       setStopFetching(false);
  //     }
  //     setIsLoading(false);
  //   } catch (error) {
  //     setIsLoading(false);
  //   }
  // };

  // const onChangeText = (text) => {
  //   setSearchText(text);
  // };

  // const resetSearch = () => {
  //   setSearchText('');
  //   setIsSearchOpen(false);
  // };

  // const onSearch = async (number = 1) => {
  //   const response = await searchChequeBookReports({
  //     workspaceId: workspaceData.id,
  //     partyWorkspaceId,
  //     searchKey: searchText,
  //     pageNo: number,
  //     pageSize: 20,

  //     fromDate: moment(startDate).format('DD/MM/YYYY'),
  //     toDate: moment(endDate).format('DD/MM/YYYY'),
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

  // const onFilterSelection = (item) => {
  //   let oldSelectedFilter = new Map(selectedFilter);
  //   if (oldSelectedFilter.get(`${item.type}`)) {
  //     oldSelectedFilter.delete(`${item.type}`);
  //   } else {
  //     oldSelectedFilter.set(`${item.type}`, item.name);
  //   }
  //   setPageNo(1);
  //   setSelectedFilter(oldSelectedFilter);
  //   AnalyticsService.logEvent({
  //     category: 'ChequeBook',
  //     action: 'cheque_filter_selected',
  //   });
  // };

  // const onStartDateChange = (e) => {
  //   setStartDate(e);
  // };

  // const onEndDateChange = (e) => {
  //   setEndDate(e);
  // };

  // const onNextPage = () => {
  //   setPageNo(pageNo + 1);
  //   if (searchText !== '') {
  //     onSearch(pageNo + 1);
  //   } else {
  //     handleChequeTransactions(pageNo + 1);
  //   }
  // };

  // const onPreviousPage = () => {
  //   setPageNo(pageNo - 1);
  //   if (searchText !== '') {
  //     onSearch(pageNo - 1);
  //   } else {
  //     handleChequeTransactions(pageNo - 1);
  //   }
  // };

  // return (
  //   <View style={{ flex: 1 }}>
  //     {
  //       <HeaderWeb
  //         linkedWorkSpaceData={linkedWorkSpaceData}
  //         goBack={() => window.history.back()}
  //         isSearchOpen={isSearchOpen}
  //         onChangeText={onChangeText}
  //         searchText={searchText}
  //         setSearchText={setSearchText}
  //         setIsSearchOpen={setIsSearchOpen}
  //         onSearch={onSearch}
  //         onStartDateChange={onStartDateChange}
  //         onEndDateChange={onEndDateChange}
  //         startDate={startDate}
  //         endDate={endDate}
  //         onNextPage={onNextPage}
  //         onPreviousPage={onPreviousPage}
  //         isDownload={isDownload}
  //         handleCSV={handleCSV}
  //         filterData={statuses}
  //         onFilterSelection={onFilterSelection}
  //         selectedFilter={selectedFilter}
  //         setSelectedFilter={setSelectedFilter}
  //         isFilterOpen={isFilterOpen}
  //         setIsFilterOpen={setIsFilterOpen}
  //         totalRecords={totalRecords}
  //         endRecord={endRecord}
  //         startRecord={startRecord}
  //         pageNo={pageNo}
  //         customerName={customerName}
  //         resetSearch={resetSearch}
  //         principalCheckbook={principalCheckbook}
  //       />
  //     }
  //     {
  //       <ChequeBookDetailsListView
  //         chequeItems={chequeGroupItems[0]}
  //         isFilterOpen={isFilterOpen}
  //       />
  //     }
  //   </View>
  // );
  return <View />
};

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.id ?? '';
  // let customerName = props.route?.params?.customerName ?? '';
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // let linkedWorkSpaceData =
  //   //@ts-ignore
  //   linkedWorkspacesOperations.getLinkedWorkspaceById(id);
  // let pendingLedgerDownloadTasks =
  //   downloadsOperations.getPendingLedgerDownloadTasks(id);
  // //@ts-ignore
  // let downloadedFiles = downloadsOperations.getAllDownloads();
  // const chequeItems = chequeBookOperations.getChequeBookItems()[0];
  // const chequeGroupItems = chequeBookOperations.getChequeBookGroupBy({});
  // console.log('Cheque data', chequeItems);
  // console.log('Cheque dat', chequeGroupItems);
  // return {
  //   workspaceData,
  //   linkedWorkSpaceData,
  //   pendingLedgerDownloadTasks,
  //   downloadedFiles,
  //   customerName,
  //   chequeItems,
  //   chequeGroupItems,
  // };
};

const mapDispatchToProps = {
  // getLedgerSummary: ledgerOperations.getLedgerSummary,
  // getLedgerTransactions: ledgerOperations.getLedgerTransaction,
  // getLedgerBalance: ledgerOperations.getLedgerBalance,
  // getLedgerTransactionSearch: ledgerOperations.getLedgerTransactionSearch,
  // downloadLedger: ledgerOperations.downloadLedger,

  // getChequeBookReports: chequeBookOperations.getChequeBookReports,
  // searchChequeBookReports: chequeBookOperations.searchChequeBookReports,
  // downloadChequeBookReports: chequeBookOperations.downloadChequeBookReports,
  // downloadPresignedUrl: ledgerOperations.downloadSignedUrlLedger,
};

// export default connect(mapStateToProps, mapDispatchToProps)(ChequeBookDetails);
export default ChequeBookDetails
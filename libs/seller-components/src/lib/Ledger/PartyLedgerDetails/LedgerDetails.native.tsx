import React, { useEffect, useState, useRef } from 'react';
// import {
//   SectionList,
//   Text,
//   TouchableOpacity,
//   View,
//   BackHandler,
//   Dimensions,
//   Animated,
// } from 'react-native';
// //todo
// import Modal from 'react-native-modal';
// import { useTheme } from 'react-native-paper';
// import { useLinkTo, useIsFocused } from '@react-navigation/native';
// import { connect } from 'react-redux';
// import moment from 'moment';
// import _groupBy from 'lodash/groupBy';
// import _orderBy from 'lodash/orderBy';
// //todo
// import RNFetchBlob from 'rn-fetch-blob';
// import Share from 'react-native-share';
// //todo
// import EStyleSheet from 'react-native-extended-stylesheet';
// //todo
// import { MaterialIcons, Ionicons } from '@expo/vector-icons';
// //todo
// import { DatePickerModal } from 'react-native-paper-dates';
// import DateRangeTab from './DateRangeTab';
// import Header from './header.native';
// import MonthlyTab from './MonthlyTab';
// import {
//   ledgerOperations,
//   userOperations,
//   workspacesOperations,
//   linkedWorkspacesOperations,
//   downloadsOperations,
// } from '@zonofi/seller-store';
// import SearchView from './SearchView';
// import TransactionDetailsItem from './TransactionDetailsItem';
// import LinearGradient from 'react-native-linear-gradient';
// import LedgerDetailsListView from './LedgerDetailsListView';
// import LedgerDetailsChartView from './LedgerDetailsChartView';
// import { AnalyticsService } from '@zonofi/seller-helpers';
// import _uniq from 'lodash/uniq';
// import { voucherType } from '../voucherType';

// // const voucherType = [
// //   {name: 'Purchase Invoice', type: 'PI'},
// //   {name: 'Credit Note', type: 'CN'},
// //   {name: 'Payment Done', type: 'PD'},
// //   {name: 'Debit Note', type: 'DN'},
// // ];

// const LedgerDetails = (props) => {
//   const theme = useTheme();
//   //@ts-ignore
//   const { colors, fonts, fontSize } = theme;
//   const linkTo = useLinkTo();
//   const isFocused = useIsFocused();
//   const {
//     getLedgerSummary,
//     getLedgerTransactions,
//     getLedgerTransactionSearch,
//     getLedgerBalance,
//     workspaceData,
//     ledgerItems,
//     linkedWorkSpaceData,
//     downloadLedger,
//     pendingLedgerDownloadTasks,
//     downloadedFiles,
//     // voucherTypes,
//   } = props;

//   const date = props.route?.params?.date ?? '';
//   const getInitialStartDate = date
//     ? moment(date).startOf('month').toDate()
//     : moment().subtract(29, 'days').toDate();

//   const getInitialEndDate = date
//     ? moment(date).endOf('month').toDate()
//     : new Date();

//   let monthStartDate = new Date();
//   monthStartDate.setDate(monthStartDate.getDate() - 29);

//   var current_fiscal_year_start = moment().month(3).startOf('month').toDate();
//   var current_fiscal_year_end = moment()
//     .month(3)
//     .startOf('month')
//     .add(1, 'year')
//     .subtract(1, 'days')
//     .toDate();

//   if (moment().month() < 3) {
//     current_fiscal_year_start = moment()
//       .month(3)
//       .startOf('month')
//       .subtract(1, 'year')
//       .toDate();
//     current_fiscal_year_end = moment()
//       .month(3)
//       .startOf('month')
//       .subtract(1, 'days')
//       .toDate();
//   }

//   const [tabIndex, setTabIndex] = useState(date ? 1 : 0);

//   const [routes] = useState([
//     { key: 'monthlyTab', title: 'Current Month' },
//     { key: 'dayTab', title: 'Date Range' },
//   ]);
//   const [startDatePicker, setStartDatePicker] = useState(false);
//   const [startDate, setStartDate] = useState(getInitialStartDate);
//   const [endDatePicker, setEndDatePicker] = useState(false);
//   const [endDate, setEndDate] = useState(getInitialEndDate);

//   // Date Range
//   const [dateRangeStart, setDateRangeStart] = useState(startDate);
//   const [dateRangeEnd, setDateRangeEnd] = useState(endDate);
//   const [openDateRange, setOpenDateRange] = useState(false);
//   const [displayedDate, setDisplayedDate] = useState(moment());

//   // Date Range Modal
//   const [range, setRange] = useState({ startDate, endDate });

//   const [isListView, setIsListView] = useState(true);
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const [selectedFilter, setSelectedFilter] = useState(new Map());
//   const [summaryData, setSummaryData] = useState();
//   const [balanceData, setBalanceData] = useState();
//   const [pageNo, setPageNo] = useState(1);
//   const [stopFetching, setStopFetching] = useState(false);
//   const [showExpandView, setShowExpandView] = useState(false);
//   const [clearTransactionData, setTransactionData] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [data, setData] = useState([]);
//   const [clearingTransactionItem, setClearingTransactionItem] = useState(null);
//   const [isShare, setIsShare] = useState(false);
//   const [downloadFileId, setDownloadFileId] = useState('');
//   const [isDownload, setIsDownload] = useState(false);
//   const [fiscalYearEnd, setFiscalYearEnd] = useState(
//     moment()
//       .month(3)
//       .startOf('month')
//       .add(1, 'year')
//       .subtract(1, 'days')
//       .toDate()
//   );
//   // let isShowHeader;
//   // if (isSearchOpen) {
//   //   if (selectedFilter?.size) {
//   //     isShowHeader = false;
//   //   } else {
//   //     isShowHeader = true;
//   //   }
//   // } else {
//   //   isShowHeader = true;
//   // }

//   let height = tabIndex === 0 ? 250 : 310;
//   const HEADER_MAX_HEIGHT = height * (Dimensions.get('window').width / 411);
//   const HEADER_MIN_HEIGHT = 0;
//   const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

//   const animatedScrollYValue = useRef(new Animated.Value(0)).current;

//   const toolBarOpacity = animatedScrollYValue.interpolate({
//     inputRange: [0, 15, HEADER_SCROLL_DISTANCE],
//     outputRange: [1, 0.3, 0],
//     extrapolate: 'clamp',
//   });

//   const toolBarTop = animatedScrollYValue.interpolate({
//     inputRange: [0, HEADER_SCROLL_DISTANCE],
//     outputRange: [0, -HEADER_SCROLL_DISTANCE],
//     extrapolate: 'clamp',
//   });

//   const headerScrollHeight = animatedScrollYValue.interpolate({
//     inputRange: [0, HEADER_SCROLL_DISTANCE],
//     outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
//     extrapolate: 'clamp',
//   });

//   const headerSubHeaderHeight = animatedScrollYValue.interpolate({
//     inputRange: [0, HEADER_MAX_HEIGHT],
//     outputRange: [0, 65],
//     extrapolate: 'clamp',
//   });

//   const subHeaderOpacity = animatedScrollYValue.interpolate({
//     inputRange: [0, 0.3, 1],
//     outputRange: [0, HEADER_SCROLL_DISTANCE, 15],
//     extrapolate: 'clamp',
//   });

//   const subHeaderToolBarTop = animatedScrollYValue.interpolate({
//     inputRange: [-HEADER_SCROLL_DISTANCE, 0],
//     outputRange: [0, 0],
//     extrapolate: 'clamp',
//   });

//   useEffect(() => {
//     if (isFocused) {
//       if (!selectedFilter.size) {
//         setPageNo(1);
//         setIsSearchOpen(false);
//         setSearchText('');
//       }
//       buildData();
//     }
//   }, [tabIndex, endDate, isFocused, selectedFilter]);

//   // useEffect(() => {
//   //   if (searchText.length > 2) {
//   //     onSearch();
//   //   }
//   // }, [searchText]);

//   // useEffect(() => {
//   //   handleLedgerTransactions();
//   // }, [selectedFilter]);

//   useEffect(() => {
//     BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
//     return () => {
//       BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
//     };
//   }, [showExpandView, isSearchOpen]);

//   useEffect(() => {
//     let downloaded = downloadedFiles.filter((d) => {
//       return d.id === downloadFileId;
//     });

//     if (downloaded[0]?.status === 'S') {
//       setTimeout(() => setIsDownload(false), 2300);
//     } else if (downloaded[0]?.status === 'F') {
//       setIsDownload(false);
//     }
//   }, [downloadedFiles]);

//   const hardwareBackPress = () => {
//     if (showExpandView || isSearchOpen) {
//       setPageNo(1);
//       setSearchText('');
//       setIsSearchOpen(false);
//       setSelectedFilter(new Map());
//       setShowExpandView(false);
//     } else {
//       props.navigation.goBack();
//     }
//     return true;
//   };

//   // const onSearch = () => {
//   //   getLedgerTransactionSearch({
//   //     workspaceId: workspaceData.id,
//   //     searchKey: searchText,
//   //     pageNo: 1,
//   //     pageSize: 10,
//   //   });
//   // };

//   const buildData = () => {
//     handleLedgerTransactions();
//     if (!selectedFilter?.size) {
//       handleLedgerBalance();
//       handleLedgerSummary();
//     }
//   };

//   const handleDownload = async (type) => {
//     if (!isShare) {
//       setIsDownload(true);
//     }
//     let partyWorkspaceId = props.route?.params?.id ?? '';
//     let fromDate;
//     let toDate;
//     if (tabIndex === 0) {
//       fromDate = moment(monthStartDate).format('DD/MM/YYYY');
//       toDate = moment(new Date()).format('DD/MM/YYYY');
//     } else {
//       fromDate = moment(startDate).format('DD/MM/YYYY');
//       toDate = moment(endDate).format('DD/MM/YYYY');
//     }
//     const response = await downloadLedger({
//       workspaceId: workspaceData.id,
//       downloadContentType: type,
//       partyWorkspaceId,
//       fromDate,
//       toDate,
//       // pageNo,
//       // pageSize: 5,
//     });
//     setDownloadFileId(response.id);
//   };

//   const handlePDF = async () => {
//     setDownloadFileId('');
//     setIsShare(true);
//     await handleDownload('pdf');
//   };

//   const handleDownloadCSV = async () => {
//     setIsShare(false);
//     await handleDownload('csv');
//   };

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
//       Share.open(shareImage).catch((err) => console.log(err));
//       setDownloadFileId('');
//     }
//   }

//   const handleLedgerBalance = async () => {
//     let partyWorkspaceId = props.route?.params?.id ?? '';
//     if (tabIndex === 0) {
//       const balanceResponse = await getLedgerBalance({
//         workspaceId: workspaceData.id,
//         partyWorkspaceId,
//         fromDate: moment(monthStartDate).format('DD/MM/YYYY'),
//         toDate: moment(new Date()).format('DD/MM/YYYY'),
//       });
//       setBalanceData(balanceResponse.data);
//     } else {
//       const balanceResponse = await getLedgerBalance({
//         workspaceId: workspaceData.id,
//         partyWorkspaceId,
//         fromDate: moment(startDate).format('DD/MM/YYYY'),
//         toDate: moment(endDate).format('DD/MM/YYYY'),
//       });
//       setBalanceData(balanceResponse.data);
//     }
//   };

//   const handleLedgerSummary = async () => {
//     let partyWorkspaceId = props.route?.params?.id ?? '';
//     if (tabIndex === 0) {
//       const summaryResponse = await getLedgerSummary({
//         workspaceId: workspaceData.id,
//         // partyType: 'CUSTOMER',
//         partyWorkspaceId,
//         fromDate: moment(monthStartDate).format('DD/MM/YYYY'),
//         toDate: moment(new Date()).format('DD/MM/YYYY'),
//       });
//       setSummaryData(summaryResponse.data);
//     } else {
//       const summaryResponse = await getLedgerSummary({
//         workspaceId: workspaceData.id,
//         // partyType: 'CUSTOMER',
//         partyWorkspaceId,
//         fromDate: moment(startDate).format('DD/MM/YYYY'),
//         toDate: moment(endDate).format('DD/MM/YYYY'),
//       });
//       setSummaryData(summaryResponse.data);
//     }
//   };

//   const handleLedgerTransactions = async () => {
//     let partyWorkspaceId = props.route?.params?.id ?? '';
//     let payloadObj = {
//       workspaceId: workspaceData.id,
//       partyWorkspaceId,
//       pageNo,
//       pageSize: 10,
//     };
//     if (tabIndex === 0) {
//       //@ts-ignore
//       payloadObj.fromDate = moment(monthStartDate).format('DD/MM/YYYY');
//       //@ts-ignore
//       payloadObj.toDate = moment(new Date()).format('DD/MM/YYYY');
//       if (selectedFilter.size) {
//         //@ts-ignore
//         payloadObj.filter = JSON.stringify({
//           voucherType: Array.from(selectedFilter.keys()),
//         });
//       }
//       const response = await getLedgerTransactions(payloadObj);
//       if (response.length) {
//         setStopFetching(true);
//       } else {
//         setStopFetching(false);
//       }
//     } else {
//       //@ts-ignore
//       payloadObj.fromDate = moment(startDate).format('DD/MM/YYYY');
//       //@ts-ignore
//       payloadObj.toDate = moment(endDate).format('DD/MM/YYYY');
//       if (selectedFilter.size) {
//         //@ts-ignore
//         payloadObj.filter = JSON.stringify({
//           voucherType: Array.from(selectedFilter.keys()),
//         });
//       }
//       const response = await getLedgerTransactions(payloadObj);
//       if (response.length) {
//         setStopFetching(true);
//       } else {
//         setStopFetching(false);
//       }
//     }
//     setIsLoading(false);
//   };

//   const onChangeText = (text) => {
//     setSearchText(text);
//   };

//   const onFilterSelection = (item) => {
//     let oldSelectedFilter = new Map(selectedFilter);
//     if (oldSelectedFilter.get(`${item.type}`)) {
//       oldSelectedFilter.delete(`${item.type}`);
//     } else {
//       oldSelectedFilter.set(`${item.type}`, item.name);
//     }
//     setPageNo(1);
//     setSelectedFilter(oldSelectedFilter);
//     AnalyticsService.logEvent({
//       category: 'Ledgers',
//       action: 'ledger_filter_selected',
//     });
//   };

//   const onStartDateChange = (event, selectedDate) => {
//     const currentDate = selectedDate;
//     setStartDatePicker(false);
//     setStartDate(currentDate);
//   };

//   const onEndDateChange = (event, selectedDate) => {
//     const currentDate = selectedDate;
//     setEndDatePicker(false);
//     setPageNo(1);
//     setEndDate(currentDate);
//   };

//   const setDateRange = (date) => {
//     const { startDate, endDate, displayedDate } = date;
//     if (displayedDate) {
//       setDisplayedDate(displayedDate);
//       return;
//     }

//     if (startDate) setDateRangeStart(startDate);
//     setDateRangeEnd(endDate);
//   };

//   const onDateRangeClose = () => {
//     if (!dateRangeEnd) {
//       setDateRangeStart(startDate);
//       setDateRangeEnd(endDate);
//       setOpenDateRange(false);
//       return;
//     }

//     const isStartDateSame = moment(startDate).isSame(dateRangeStart);
//     const isEndDateSame = dateRangeEnd
//       ? moment(endDate).isSame(dateRangeEnd)
//       : true;

//     if (!isStartDateSame) setStartDate(dateRangeStart);
//     if (!isEndDateSame) setEndDate(dateRangeEnd);
//     setOpenDateRange(false);
//   };

//   // Date Range Modal
//   const onDismiss = React.useCallback(() => {
//     setOpenDateRange(false);
//   }, [openDateRange]);

//   const onConfirm = React.useCallback(
//     ({ startDate, endDate }) => {
//       setOpenDateRange(false);
//       setRange({ startDate, endDate });
//       setStartDate(startDate);
//       setEndDate(endDate);
//       setPageNo(1);
//       AnalyticsService.logEvent({
//         category: 'Ledgers',
//         action: 'ledger_daterange_selection_confirmed',
//       });
//     },
//     [setOpenDateRange, setRange]
//   );

//   const onPagination = () => {
//     if (stopFetching) {
//       setIsLoading(true);
//       setPageNo(pageNo + 1);
//       handleLedgerTransactions();
//     }
//   };

//   const onOpenExpandView = (item) => {
//     setClearingTransactionItem(item);
//     const descLedgerItems = _orderBy(
//       item?.clearingTransactions,
//       ['postingDate'],
//       ['desc']
//     );
//     const groupedLedgerItems = _groupBy(descLedgerItems, (i) => {
//       return moment(i.postingDate).format('MMMM Do YYYY');
//     });
//     let data = [];
//     Object.entries(groupedLedgerItems).map(([key, value]) => {
//       data.push({ title: key, data: value });
//     });
//     setTransactionData(data);
//     setIsSearchOpen(false);
//     setShowExpandView(true);
//     AnalyticsService.logEvent({
//       category: 'Ledgers',
//       action: 'ledger_expanded_view_clicked',
//     });
//   };

//   const monthTab = () => {
//     return (
//       <MonthlyTab
//         isListView={isListView}
//         isSearchOpen={isSearchOpen}
//         balanceData={balanceData}
//         startDate={monthStartDate}
//         endDate={new Date()}
//         tabIndex={tabIndex}
//       />
//     );
//   };

//   const dayTab = () => {
//     return (
//       <DateRangeTab
//         onShowStartDatePicker={() => setStartDatePicker(true)}
//         onShowEndDatePicker={() => setEndDatePicker(true)}
//         startDate={startDate}
//         balanceData={balanceData}
//         endDate={endDate}
//         isListView={isListView}
//         isSearchOpen={isSearchOpen}
//         tabIndex={tabIndex}
//         setOpenDateRange={setOpenDateRange}
//         setFiscalYearEnd={setFiscalYearEnd}
//       />
//     );
//   };

//   const renderHeaderItem = () => {
//     return (
//       <Animated.View
//         //@ts-ignore
//         opacity={subHeaderOpacity}
//         style={{
//           backgroundColor: '#020203',
//           height: headerSubHeaderHeight,
//           transform: [{ translateY: subHeaderToolBarTop }],
//         }}
//       >
//         <View
//           style={{
//             backgroundColor: '#1f2023',
//             width: '100%',
//             height: 0.8,
//             marginVertical: 15,
//           }}
//         />
//         <View style={{ flexDirection: 'row' }}>
//           <View style={{ width: '46%' }}>
//             <Text
//               style={[
//                 fontSize.p0,
//                 fonts.regular,
//                 { color: '#a1a3b4', marginLeft: 15 },
//               ]}
//             >
//               Transaction Details
//             </Text>
//           </View>
//           <View
//             style={{
//               flexDirection: 'row',
//               width: '54%',
//               // justifyContent: 'space-around',
//             }}
//           >
//             <View style={{ flex: 0.5 }}>
//               <Text
//                 style={[
//                   fontSize.p0,
//                   fonts.regular,
//                   { color: '#a1a3b4', paddingLeft: 3 },
//                 ]}
//               >
//                 Credited
//               </Text>
//             </View>
//             <View style={{ flex: 0.5 }}>
//               <Text
//                 style={[
//                   fontSize.p0,
//                   fonts.regular,
//                   { color: '#a1a3b4', marginLeft: -6 },
//                 ]}
//               >
//                 Debited
//               </Text>
//             </View>
//           </View>
//         </View>
//       </Animated.View>
//     );
//   };

//   const handleSelect = (selectedDate) => {
//     console.log('handleSelect', selectedDate);
//     if (selectedDate?.startDate) {
//       if (moment(selectedDate?.startDate).month() < 3) {
//         setFiscalYearEnd(
//           moment(selectedDate?.startDate)
//             .month(3)
//             .startOf('month')
//             .subtract(1, 'days')
//             .toDate()
//         );
//       } else {
//         setFiscalYearEnd(
//           moment(selectedDate?.startDate)
//             .month(3)
//             .startOf('month')
//             .add(1, 'year')
//             .subtract(1, 'days')
//             .toDate()
//         );
//       }
//       AnalyticsService.logEvent({
//         category: 'Ledgers',
//         action: 'ledger_daterange_selected',
//       });
//     }
//   };

//   console.log(
//     'headerScrollHeight 445343543',
//     headerScrollHeight,
//     HEADER_SCROLL_DISTANCE
//   );

//   return (
//     <View style={{ flex: 1 }}>
//       {!isSearchOpen ? (
//         <Header
//           searchOpen={() => {
//             setIsListView(true);
//             setIsSearchOpen(true);
//           }}
//           linkedWorkSpaceData={linkedWorkSpaceData}
//           goBack={() => {
//             if (showExpandView) {
//               setPageNo(1);
//               setSelectedFilter(new Map());
//               setShowExpandView(false);
//             } else {
//               props.navigation.goBack();
//             }
//           }}
//           isSearchView={true}
//           showExpandView={showExpandView}
//           onCloseExpandView={() => {
//             if (showExpandView) {
//               setPageNo(1);
//               setSelectedFilter(new Map());
//               setShowExpandView(false);
//             } else {
//               props.navigation.goBack();
//             }
//           }}
//           handleDownloadCSV={handleDownloadCSV}
//           handlePDF={handlePDF}
//           isShare={isShare}
//           isDownloadInProgress={isDownload}
//           isDownloadPdfInProgress={pendingLedgerDownloadTasks.length}
//         />
//       ) : (
//         <SearchView
//           onChangeText={onChangeText}
//           searchText={searchText}
//           onCloseSearch={() => {
//             setIsSearchOpen(false);
//             setSearchText('');
//           }}
//           filterData={voucherType}
//           onFilterSelection={onFilterSelection}
//           selectedFilter={selectedFilter}
//           searchOpen={() => {
//             setIsListView(true);
//             setIsSearchOpen(true);
//           }}
//           linkedWorkSpaceData={linkedWorkSpaceData}
//           goBack={() => {
//             if (showExpandView || isSearchOpen) {
//               setPageNo(1);
//               setShowExpandView(false);
//               setSearchText('');
//               setSelectedFilter(new Map());
//               setIsSearchOpen(false);
//             } else {
//               props.navigation.goBack();
//             }
//           }}
//           navigateToSearchScreen={() => {
//             linkTo(
//               `/admin/ledger/ledgerSearch?searchText=${searchText}&id=${linkedWorkSpaceData?.id}`
//             );
//           }}
//           showExpandView={showExpandView}
//           onCloseExpandView={() => setShowExpandView(false)}
//         />
//       )}
//       <View style={{ flex: 1 }}>
//         {!showExpandView ? (
//           <Animated.View
//             //@ts-ignore
//             opacity={toolBarOpacity}
//             style={{
//               position: 'absolute',
//               top: 0,
//               left: 0,
//               right: 0,
//               zIndex: 111,
//               backgroundColor: '#020203',
//               height: !isSearchOpen ? headerScrollHeight : 70,
//               transform: [{ translateY: toolBarTop }],
//             }}
//           >
//             {!showExpandView && !isSearchOpen && (
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   justifyContent: 'space-between',
//                   marginTop: 25,
//                   marginBottom: 0,
//                 }}
//               >
//                 <View style={styles.tabView}>
//                   <TouchableOpacity
//                     onPress={() => {
//                       setPageNo(1);
//                       setTabIndex(0);
//                       AnalyticsService.logEvent({
//                         category: 'Ledgers',
//                         action: 'ledger_last30days_selected',
//                       });
//                     }}
//                   >
//                     <Text
//                       style={[
//                         fonts.regular,
//                         fontSize.p1,
//                         {
//                           color: tabIndex === 0 ? colors.white : '#676768',
//                           textTransform: 'capitalize',
//                           paddingBottom: 6,
//                         },
//                       ]}
//                     >
//                       Last 30 Days
//                     </Text>
//                     {tabIndex === 0 && (
//                       <View
//                         style={{
//                           width: '100%',
//                           height: 3,
//                           backgroundColor: '#e85b49',
//                           borderRadius: 3,
//                         }}
//                       />
//                     )}
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     onPress={() => {
//                       setPageNo(1);
//                       setTabIndex(1);
//                       AnalyticsService.logEvent({
//                         category: 'Ledgers',
//                         action: 'ledger_daterange_tab_clicked',
//                       });
//                     }}
//                   >
//                     <Text
//                       style={[
//                         fonts.regular,
//                         fontSize.p1,
//                         {
//                           color: tabIndex === 1 ? colors.white : '#676768',
//                           textTransform: 'capitalize',
//                           paddingLeft: 20,
//                           paddingBottom: 6,
//                         },
//                       ]}
//                     >
//                       Date Range
//                     </Text>
//                     {tabIndex === 1 && (
//                       <View
//                         style={{
//                           width: '100%',
//                           height: 3,
//                           backgroundColor: '#e85b49',
//                           borderRadius: 3,
//                           marginLeft: 10,
//                         }}
//                       />
//                     )}
//                   </TouchableOpacity>
//                 </View>
//                 <View style={styles.topView}>
//                   <TouchableOpacity
//                     onPress={() => {
//                       setIsListView(false);
//                       AnalyticsService.logEvent({
//                         category: 'Ledgers',
//                         action: 'ledger_graphview_clicked',
//                       });
//                     }}
//                     style={[
//                       styles.iconView,
//                       { backgroundColor: !isListView ? '#e85b49' : '#1a1b23' },
//                     ]}
//                   >
//                     <Icon
//                       type="material"
//                       name="bar-chart"
//                       size={24}
//                       color={!isListView ? colors.white : '#9295a5'}
//                     />
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     onPress={() => {
//                       setIsListView(true);
//                       AnalyticsService.logEvent({
//                         category: 'Ledgers',
//                         action: 'ledger_tableview_clicked',
//                       });
//                     }}
//                     style={[
//                       styles.iconView,
//                       { backgroundColor: isListView ? '#e85b49' : '#1a1b23' },
//                     ]}
//                   >
//                     <Icon
//                       type="ionicon"
//                       name="list"
//                       size={24}
//                       color={isListView ? colors.white : '#9295a5'}
//                     />
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             )}
//             {tabIndex === 0 ? monthTab() : dayTab()}
//           </Animated.View>
//         ) : null}
//         {headerScrollHeight && !isSearchOpen && renderHeaderItem()}
//         <View
//           style={{ flex: 1, marginTop: !isListView ? HEADER_MAX_HEIGHT : 0 }}
//         >
//           {isListView ? (
//             <LedgerDetailsListView
//               ledgerItems={ledgerItems}
//               onPagination={onPagination}
//               onOpenExpandView={onOpenExpandView}
//               isLoading={isLoading}
//               isSearchOpen={isSearchOpen}
//               HEADER_MAX_HEIGHT={HEADER_MAX_HEIGHT}
//               selectedFilter={selectedFilter}
//               headerScrollHeight={headerScrollHeight}
//               onScroll={
//                 !isSearchOpen &&
//                 Animated.event(
//                   [
//                     {
//                       nativeEvent: {
//                         contentOffset: { y: animatedScrollYValue },
//                       },
//                     },
//                   ],
//                   { useNativeDriver: false }
//                 )
//               }
//             />
//           ) : (
//             <LedgerDetailsChartView
//               summaryData={summaryData}
//               ledgerItems={ledgerItems}
//             />
//           )}
//         </View>

//         {/* {!showExpandView && (
//           <View style={{flex: 1}}>
//             {tabIndex === 0 ? monthTab() : dayTab()}
//           </View>
//         )} */}

//         {showExpandView && (
//           <Modal
//             isVisible={showExpandView}
//             onBackButtonPress={() => setShowExpandView(false)}
//             onBackdropPress={() => setShowExpandView(false)}
//             onSwipeComplete={() => setShowExpandView(false)}
//             animationIn="slideInDown"
//             // swipeDirection="left"
//             // swipeThreshold={50}
//             // onSwipeCancel={() => this.handleCropModal(false)}
//             useNativeDriver={false}
//             hideModalContentWhileAnimating
//             style={{
//               margin: 0,
//             }}
//           >
//             <Header
//               searchOpen={() => {
//                 setIsListView(true);
//                 setIsSearchOpen(true);
//               }}
//               linkedWorkSpaceData={linkedWorkSpaceData}
//               goBack={() => {
//                 if (showExpandView) {
//                   setPageNo(1);
//                   setSelectedFilter(new Map());
//                   setShowExpandView(false);
//                 } else {
//                   props.navigation.goBack();
//                 }
//               }}
//               isSearchView={true}
//               isShare={isShare}
//               showExpandView={showExpandView}
//               onCloseExpandView={() => {
//                 setPageNo(1);
//                 setSelectedFilter(new Map());
//                 setShowExpandView(false);
//               }}
//               handleDownloadCSV={handleDownloadCSV}
//               handlePDF={handlePDF}
//               isDownloadInProgress={isDownload}
//               isDownloadPdfInProgress={pendingLedgerDownloadTasks.length}
//             />
//             <LinearGradient
//               colors={['#21222b', '#000000']}
//               start={{ y: 0.0, x: 0.0 }}
//               end={{ y: 1.0, x: 0.0 }}
//               style={{ flex: 1 }}
//             >
//               <View>
//                 {renderHeaderItem()}
//                 <TransactionDetailsItem
//                   item={clearingTransactionItem}
//                   isClearingTransactionHeader={true}
//                 />
//               </View>
//               <SectionList
//                 sections={clearTransactionData}
//                 keyExtractor={(item, index) => item + index}
//                 renderSectionHeader={({ section: { title } }) => (
//                   <Text
//                     style={[
//                       fonts.regular,
//                       fontSize.p0,
//                       { color: colors.white, paddingTop: 8, paddingLeft: 50 },
//                     ]}
//                   >
//                     {title}
//                   </Text>
//                 )}
//                 renderItem={({ item }) => (
//                   <TransactionDetailsItem
//                     item={item}
//                     isClearingTransaction={true}
//                     showExpandView={showExpandView}
//                   />
//                 )}
//               />
//             </LinearGradient>
//           </Modal>
//         )}
//       </View>
//       <DatePickerModal
//         mode="range"
//         visible={openDateRange}
//         onDismiss={onDismiss}
//         startDate={range.startDate}
//         endDate={range.endDate}
//         onConfirm={onConfirm}
//         onChange={handleSelect}
//         rangeColors={['red']}
//         validRange={{
//           // startDate: current_fiscal_year_start, // optional
//           endDate: fiscalYearEnd, // optional
//         }}
//       />
//     </View>
//   );
// };

// const styles = EStyleSheet.create({
//   tabView: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginLeft: '15rem',
//   },
//   topView: {
//     marginRight: '15rem',
//     backgroundColor: '#1a1b23',
//     width: '100rem',
//     height: '36rem',
//     borderRadius: '4rem',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconView: {
//     width: '46rem',
//     height: '30rem',
//     marginHorizontal: '2rem',
//     borderRadius: '4rem',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

// const mapStateToProps = ({}, props) => {
//   let id = props.route?.params?.id ?? '';
//   let user = userOperations.getUser();
//   //@ts-ignore
//   let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
//   let ledgerItems = ledgerOperations.getLedgerItemsGroupBy({});
//   const voucherTypesArray = _uniq(ledgerItems.map((item) => item.voucherType));
//   let voucherTypes = [];
//   for (const voucher of voucherType) {
//     if (voucherTypesArray.includes(voucher.type)) {
//       voucherTypes.push(voucher);
//     }
//   }
//   //@ts-ignore
//   let linkedWorkSpaceData =
//     //@ts-ignore
//     linkedWorkspacesOperations.getLinkedWorkspaceById(id);
//   let pendingLedgerDownloadTasks =
//     downloadsOperations.getPendingLedgerDownloadTasks(id);
//   //@ts-ignore
//   let downloadedFiles = downloadsOperations.getAllDownloads();
//   console.log('pendingLedgerDownloadTasks', pendingLedgerDownloadTasks);
//   return {
//     workspaceData,
//     ledgerItems,
//     linkedWorkSpaceData,
//     pendingLedgerDownloadTasks,
//     downloadedFiles,
//     voucherTypes,
//   };
// };

// const mapDispatchToProps = {
//   getLedgerSummary: ledgerOperations.getLedgerSummary,
//   getLedgerTransactions: ledgerOperations.getLedgerTransaction,
//   getLedgerBalance: ledgerOperations.getLedgerBalance,
//   getLedgerTransactionSearch: ledgerOperations.getLedgerTransactionSearch,
//   downloadLedger: ledgerOperations.downloadLedger,
// };

// export default connect(mapStateToProps, mapDispatchToProps)(LedgerDetails);

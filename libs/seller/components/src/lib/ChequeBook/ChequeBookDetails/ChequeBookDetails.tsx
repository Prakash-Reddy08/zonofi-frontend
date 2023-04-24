import React, { useEffect, useState, useRef } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  BackHandler,
  Animated,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import { connect } from 'react-redux';
import moment from 'moment';
import _groupBy from 'lodash/groupBy';
import EStyleSheet from 'react-native-extended-stylesheet';
import { DatePickerModal } from 'react-native-paper-dates';

// removed seller store

// import {
//   chequeBookOperations,
//   userOperations,
//   workspacesOperations,
//   linkedWorkspacesOperations,
//   downloadsOperations,
// } from '@zonofi/seller-store';
import _ from 'lodash';
import DateRangeTab from './DateRangeTab';
import Header from './header';
import SearchView from './SearchView';
import ListView from './ListView';
import { AnalyticsService } from '@zonofi/seller-helpers';

export const statusType = [
  { name: 'Active', type: 'A' },
  { name: 'Banked', type: 'B' },
  { name: 'Voided', type: 'V' },
  { name: 'Bounced', type: 'BD' },
];

const ChequeBookDetails = (props) => {
  const [openDateRange, setOpenDateRange] = useState(false);
  const [searchResultExist, setSearchResultExist] = useState(false);

  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  // const {
  //   workspaceData,
  //   linkedWorkSpaceData,
  //   downloadChequeBookReports,
  //   pendingLedgerDownloadTasks,
  //   chequeItems,
  //   getChequeBookReports,
  //   searchChequeBookReports,
  // } = props;

  const getInitialStartDate = moment().subtract(29, 'days').toDate();

  const getInitialEndDate = new Date();

  let monthStartDate = new Date();
  monthStartDate.setDate(monthStartDate.getDate() - 29);

  const [tabIndex, setTabIndex] = useState(0);

  const [startDatePicker, setStartDatePicker] = useState(false);
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDatePicker, setEndDatePicker] = useState(false);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [range, setRange] = useState({ startDate, endDate });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(new Map());
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const [showExpandView, setShowExpandView] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);

  const partyWorkspaceId = props.route?.params?.id ?? '';
  const partyType = props.route?.params?.partyType ?? 'P';

  const filterArray = Array.from(selectedFilter.keys());
  const flatListRef = useRef(null);

  // useEffect(() => {
  //   console.log('useEffect 1', 12345);
  //   if (!isSearchOpen || filterArray.length) {
  //     buildData();
  //   }
  // }, [startDate, endDate, selectedFilter, isSearchOpen]);

  useEffect(() => {
    setEndDate(getInitialEndDate);
    setStartDate(getInitialStartDate);
  }, [tabIndex]);

  // useEffect(() => {
  //   if (searchText.length > 2) onSearchCheque();
  // }, [searchText]);

  // const buildData = () => {
  //   console.log('buildData', 12345);
  //   handleChequeTransactions();
  // };

  // const onSearchCheque = async () => {
  //   setPageNo(1);
  //   const body = {
  //     workspaceId: workspaceData.id,
  //     // chequeNo: `${searchText}`,
  //     searchKey: searchText,
  //     partyWorkspaceId,
  //     partyType,
  //     pageNo: 1,
  //     pageSize: 10,
  //   };
  //   AnalyticsService.logEvent({
  //     category: 'ChequeBook',
  //     action: 'cheque_search_go_clicked',
  //   });
  //   console.log('onSearchCheque', body);
  //   try {
  //     const response = await searchChequeBookReports(body);
  //     setStopFetching(false);
  //     setIsLoading(false);
  //   } catch (error) {
  //     setIsLoading(false);
  //   }
  // };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [isSearchOpen]);

  const hardwareBackPress = () => {
    if (isSearchOpen) {
      setSearchText('');
      setIsSearchOpen(false);
      setSelectedFilter(new Map());
    } else {
      props.navigation.goBack();
    }
    return true;
  };

  // const handleDownload = () => {
  //   downloadChequeBookReports({
  //     workspaceId: workspaceData.id,
  //     downloadContentType: 'csv',
  //     partyWorkspaceId,
  //     partyType,
  //     fromDate: moment(startDate).format('DD/MM/YYYY'),
  //     toDate: moment(endDate).format('DD/MM/YYYY'),
  //   });
  // };

  const onChangeText = (text) => {
    setSearchText(text);
  };

  // const onFilterSelection = (item) => {
  //   console.log('onFilterSelection', item);
  //   let oldSelectedFilter = new Map(selectedFilter);
  //   if (oldSelectedFilter.get(`${item.type}`)) {
  //     oldSelectedFilter.delete(`${item.type}`);
  //   } else {
  //     oldSelectedFilter.set(`${item.type}`, item.name);
  //   }
  //   console.log('oldSelectedFilter', oldSelectedFilter);
  //   setPageNo(1);
  //   setSelectedFilter(oldSelectedFilter);
  //   AnalyticsService.logEvent({
  //     category: 'ChequeBook',
  //     action: 'cheque_filter_selected',
  //   });
  // };

  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  useEffect(() => {
    console.log(openDateRange);
    if (openDateRange) {
      setData([]);
    }
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      console.log('onConfirm', startDate, endDate);
      setPageNo(1);
      setOpenDateRange(false);
      setRange({ startDate, endDate });
      setStartDate(startDate);
      setEndDate(endDate);
      AnalyticsService.logEvent({
        category: 'Chequebook',
        action: 'cheque_daterange_selected',
      });
      flatListRef.current.scrollToOffset({ animated: false, offset: 0 });
    },
    [setOpenDateRange, setRange]
  );

  // const handleChequeTransactions = async () => {
  //   try {
  //     let payloadObj = {
  //       workspaceId: workspaceData.id,
  //       pageNo,
  //       pageSize: 10,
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
  //     if (tabIndex === 0) {
  //       //@ts-ignore
  //       payloadObj.fromDate = moment(monthStartDate).format('DD/MM/YYYY');
  //       //@ts-ignore
  //       payloadObj.toDate = moment(new Date()).format('DD/MM/YYYY');
  //     } else {
  //       //@ts-ignore
  //       payloadObj.fromDate = moment(startDate).format('DD/MM/YYYY');
  //       //@ts-ignore
  //       payloadObj.toDate = moment(endDate).format('DD/MM/YYYY');
  //     }

  //     const response = await getChequeBookReports(payloadObj);

  //     if (response) {
  //       if (response.data.records.length) {
  //         setStopFetching(true);
  //       } else {
  //         setStopFetching(false);
  //       }
  //       setIsLoading(false);
  //     } else {
  //       setStopFetching(false);
  //       setIsLoading(false);
  //     }
  //   } catch (error) {
  //     setIsLoading(false);
  //   }
  // };

  // const onPagination = () => {
  //   console.log('onPagination', stopFetching);
  //   if (stopFetching) {
  //     setIsLoading(true);
  //     setPageNo(pageNo + 1);
  //     handleChequeTransactions();
  //   }
  // };

  const dateTab = () => {
    return (
      <DateRangeTab
        setOpenDateRange={setOpenDateRange}
        onShowStartDatePicker={() => setStartDatePicker(true)}
        onShowEndDatePicker={() => setEndDatePicker(true)}
        isSearchOpen={isSearchOpen}
        startDate={startDate}
        endDate={endDate}
      />
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {/* {!isSearchOpen ? (
        <Header
          searchOpen={() => {
            setIsSearchOpen(true);
          }}
          linkedWorkSpaceData={linkedWorkSpaceData}
          goBack={() => {
            if (showExpandView) {
              setShowExpandView(false);
            } else {
              props.navigation.goBack();
            }
          }}
          isSearchView={true}
          showExpandView={showExpandView}
          onCloseExpandView={() => setShowExpandView(false)}
          onDownload={handleDownload}
          isDownloadInProgress={pendingLedgerDownloadTasks.length}
        />
      ) : (
        <SearchView
          onChangeText={onChangeText}
          searchText={searchText}
          onSearchCheque={onSearchCheque}
          onCloseSearch={() => {
            setIsSearchOpen(false);
            setSearchText('');
          }}
          filterData={statusType}
          onFilterSelection={onFilterSelection}
          selectedFilter={selectedFilter}
          searchOpen={() => {
            setIsSearchOpen(true);
          }}
          linkedWorkSpaceData={linkedWorkSpaceData}
          goBack={() => {
            if (showExpandView || isSearchOpen) {
              setShowExpandView(false);
              setSearchText('');
              setSelectedFilter(new Map());
              setIsSearchOpen(false);
            } else {
              props.navigation.goBack();
            }
          }}
          triggerSearch={() => console.log('search triggered')}
          showExpandView={showExpandView}
          onCloseExpandView={() => setShowExpandView(false)}
        />
      )}
      <View style={{ flex: 1 }}>
        {!showExpandView && (
          <Animated.View
            style={{
              backgroundColor: '#020203',
            }}
          >
            {!showExpandView && !isSearchOpen && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 25,
                  marginBottom: 0,
                }}
              >
                <View style={styles.tabView}>
                  <TouchableOpacity
                    onPress={() => {
                      setPageNo(1);
                      setTabIndex(0);
                      AnalyticsService.logEvent({
                        category: 'ChequeBook',
                        action: 'cheque_last30days_selected',
                      });
                    }}
                  >
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        {
                          //@ts-ignore
                          color: tabIndex === 0 ? colors.white : '#676768',
                          textTransform: 'capitalize',
                          paddingBottom: 6,
                        },
                      ]}
                    >
                      Last 30 Days
                    </Text>
                    {tabIndex === 0 && (
                      <View
                        style={{
                          width: '100%',
                          height: 3,
                          backgroundColor: '#e85b49',
                          borderRadius: 3,
                        }}
                      />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setPageNo(1);
                      setTabIndex(1);
                      AnalyticsService.logEvent({
                        category: 'ChequeBook',
                        action: 'cheque_daterange_tab_clicked',
                      });
                    }}
                  >
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        {
                          //@ts-ignore
                          color: tabIndex === 1 ? colors.white : '#676768',
                          textTransform: 'capitalize',
                          paddingLeft: 20,
                          paddingBottom: 6,
                        },
                      ]}
                    >
                      Date Range
                    </Text>
                    {tabIndex === 1 && (
                      <View
                        style={{
                          width: '100%',
                          height: 3,
                          backgroundColor: '#e85b49',
                          borderRadius: 3,
                          marginLeft: 10,
                        }}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {tabIndex === 0 ? null : dateTab()}
            <View style={[styles.dividerLine]} />
          </Animated.View>
        )}
        {
          <View style={{ flex: 1 }}>
            <ListView
              chequeItems={chequeItems}
              isLoading={isLoading}
              onPagination={onPagination}
              flatListRef={flatListRef}
            />
          </View>
        }
      </View> */}
      {/* {!chequeItems.length && (
        <Text
          style={[
            fonts.regular,
            //@ts-ignore
            { color: colors.white, flex: 1, textAlign: 'center' },
          ]}
        >
          There are no cheques present
        </Text>
      )} */}

      {
        //Todo
        /* <DatePickerModal
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={range.startDate}
        endDate={range.endDate}
        onConfirm={onConfirm}
        // saveLabel="Save" // optional
        // label="Select period" // optional
        // startLabel="From" // optional
        // endLabel="To" // optional
        // animationType="slide" // optional, default is slide on ios/android and none on web
      /> */
      }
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
  dividerLine: {
    marginTop: 15,
    backgroundColor: '#1f2023',
    height: 0.8,
  },
});

const mapStateToProps = (state, props) => {
  // console.log('Testing complete state', state);
  // const id = props.route?.params?.id ?? '';
  // const user = userOperations.getUser();
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // const linkedWorkSpaceData =
  //   //@ts-ignore
  //   linkedWorkspacesOperations.getLinkedWorkspaceById(id);
  // const pendingLedgerDownloadTasks =
  //   downloadsOperations.getPendingChequeDownloadTasks(id);
  // const chequeItems = chequeBookOperations.getChequeBookGroupBy({});
  // console.log(chequeItems, 'chequeDataSearch');
  // return {
  //   workspaceData,
  //   linkedWorkSpaceData,
  //   pendingLedgerDownloadTasks,
  //   chequeItems,
  // };
};

const mapDispatchToProps = {
  // getChequeBookReports: chequeBookOperations.getChequeBookReports,
  // searchChequeBookReports: chequeBookOperations.searchChequeBookReports,
  // downloadChequeBookReports: chequeBookOperations.downloadChequeBookReports,
};

export default connect(mapStateToProps, mapDispatchToProps)(ChequeBookDetails);

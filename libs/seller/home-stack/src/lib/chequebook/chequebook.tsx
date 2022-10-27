import React, { useEffect, useRef, useState } from 'react';
import { fontConfig, colors } from '@zonofi/seller-design-system';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  BackHandler,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { DatePickerModal } from 'react-native-paper-dates';
import {
  getSelectedPrincipal,
  Record,
  useLazyGetChequeBookReportsQuery,
} from '@zonofi/seller-rtk-store';
import { ChequeBookListItem } from '../chequebook-list-item/chequebook-list-item';
import moment from 'moment';
import ChequeBookHeader from '../cheque-book-header/cheque-book-header';
import ChequeBookSearchView from '../cheque-book-search-view/cheque-book-search-view';
import ChequeBookDateRangeTab from '../chequebook-date-range-tab/chequebook-date-range-tab';
import { ChequeBookListView } from '../cheque-book-list-view/cheque-book-list-view';
import { areNil, useAppSelector } from '@zonofi/zono-money-helpers';

export const statusType = [
  { name: 'Active', type: 'A' },
  { name: 'Banked', type: 'B' },
  { name: 'Voided', type: 'V' },
  { name: 'Bounced', type: 'BD' },
];

export interface ChequeBookProps {
  workspaceData: any;
  linkedWorkSpaceData: any;
  downloadChequeBookReports: any;
  pendingLedgerDownloadTasks: any;
  chequeItems: any;
  getChequeBookReports: any;
  searchChequeBookReports: any;
}
export const ChequeBook: React.FC<ChequeBookProps> = ({
  workspaceData,
  linkedWorkSpaceData,
  downloadChequeBookReports,
  pendingLedgerDownloadTasks,
  getChequeBookReports,
  searchChequeBookReports,
}) => {
  let chequeItems = [
    {
      id: '5b477a81-4fc4-4302-ae9d-3ee8fce3517e',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1180',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '0dd6c348-b629-4d3f-8157-60b3892881f2',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1179',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: 'd6103043-e9a7-4026-b856-ea82faa8a152',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1178',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '47522882-623a-496c-ae8a-90aab4860dba',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1177',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: 'cc2bd0aa-bc93-42fb-849d-193ec9acc693',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1176',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '4a056e87-702e-4602-acbe-0e7962798edb',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1175',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '0817b297-3692-41df-a235-54785f5f91dd',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1174',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '18f3ad58-d9f2-405d-9372-44cff8a0c45e',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1173',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '3f2259f3-3c68-4879-8f44-174d89bb673e',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1172',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
    {
      id: '56b2c3f8-53d6-42ce-b81d-a042823e06e6',
      paymentMode: 'CHQ',
      paymentInstrumentNumber: '1171',
      bankName: null,
      payeeAccountNumber: null,
      paymentStatus: 'A',
      paymentType: 'R',
      amount: 0,
      currency: null,
      entryDate: '2022-08-12T00:00:00.000Z',
      drawnAt: null,
      instrumentDate: null,
      clearingDate: null,
      createdDate: null,
      updatedDate: null,
      updatedBy: null,
      workspaceId: null,
      linkedWorkspacesId: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
      inviteId: null,
      voucherTransactionsId: null,
    },
  ];
  const [openDateRange, setOpenDateRange] = useState(false);
  const [range, setRange] = useState({ startDate, endDate });
  const [searchResultExist, setSearchResultExist] = useState(false);
  const getInitialStartDate = moment().subtract(29, 'days').toDate();

  const getInitialEndDate = new Date();

  let monthStartDate = new Date();
  monthStartDate.setDate(monthStartDate.getDate() - 29);

  const [tabIndex, setTabIndex] = useState(0);

  const [startDatePicker, setStartDatePicker] = useState(false);
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDatePicker, setEndDatePicker] = useState(false);
  const [endDate, setEndDate] = useState(getInitialEndDate);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(new Map());
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const [showExpandView, setShowExpandView] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const partyType = 'P';
  const [fetchCheque, fetchCheckResponse] = useLazyGetChequeBookReportsQuery();

  const filterArray = Array.from(selectedFilter.keys());
  const flatListRef = useRef(null);

  useEffect(() => {
    // console.log('useEffect 1', 12345);
    if (
      !isSearchOpen ||
      (filterArray?.length && selectedPrincipal?.clientWorkspaceId)
    ) {
      // fetchCheque({
      //   workspaceId: selectedPrincipal?.clientWorkspaceId,
      //   params:payload;
      // })
      buildData();
    }
  }, [startDate, endDate, selectedFilter, isSearchOpen, selectedPrincipal]);

  useEffect(() => {
    setEndDate(getInitialEndDate);
    setStartDate(getInitialStartDate);
  }, [tabIndex]);

  useEffect(() => {
    if (searchText?.length > 2) onSearchCheque();
  }, [searchText]);

  const buildData = () => {
    // console.log('buildData', 12345);
    handleChequeTransactions();
  };

  const onSearchCheque = async () => {
    setPageNo(1);
    const body = {
      workspaceId: workspaceData.id,
      // chequeNo: `${searchText}`,
      searchKey: searchText,
      // partyWorkspaceId: selectedPrincipal?.id,
      // partyType,
      pageNo: 1,
      pageSize: 10,
    };
    // AnalyticsService.logEvent({
    //   category: 'ChequeBook',
    //   action: 'cheque_search_go_clicked',
    // });
    // console.log('onSearchCheque', body);
    try {
      const response = await searchChequeBookReports(body);
      setStopFetching(false);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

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
      // props.navigation.goBack();
    }
    return true;
  };

  const handleDownload = () => {
    // downloadChequeBookReports({
    //   workspaceId: workspaceData.id,
    //   downloadContentType: 'csv',
    //   // partyWorkspaceId: selectedPrincipal?.id,
    //   // partyType,
    //   fromDate: moment(startDate).format('DD/MM/YYYY'),
    //   toDate: moment(endDate).format('DD/MM/YYYY'),
    // });
  };

  const onChangeText = (text: React.SetStateAction<string>) => {
    setSearchText(text);
  };

  const onFilterSelection = (item: { type: any; name: any }) => {
    // console.log('onFilterSelection', item);
    let oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    // console.log('oldSelectedFilter', oldSelectedFilter);
    setPageNo(1);
    setSelectedFilter(oldSelectedFilter);
    // AnalyticsService.logEvent({
    //   category: 'ChequeBook',
    //   action: 'cheque_filter_selected',
    // });
  };

  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  useEffect(() => {
    // console.log(openDateRange);
    if (openDateRange) {
      setData([]);
    }
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      // console.log('onConfirm', startDate, endDate);
      setPageNo(1);
      setOpenDateRange(false);
      // setRange({ startDate, endDate });
      setStartDate(startDate);
      setEndDate(endDate);
      // AnalyticsService.logEvent({
      //   category: 'Chequebook',
      //   action: 'cheque_daterange_selected',
      // });
      // flatListRef.current.scrollToOffset({ animated: false, offset: 0 });
    },
    // [setOpenDateRange, setRange]
    [setOpenDateRange]
  );

  const handleChequeTransactions = async () => {
    try {
      console.log(workspaceData, 'pkokokoko 1');

      let payloadObj = {
        workspaceId: selectedPrincipal?.clientWorkspaceId,
        pageNo,
        pageSize: 10,
        partyWorkspaceId: selectedPrincipal?.id,
        partyType,
      };

      if (selectedFilter.size) {
        payloadObj.filter = JSON.stringify({
          PaymentStatus: Array.from(selectedFilter.keys()),
        });
      }

      if (tabIndex === 0) {
        payloadObj.fromDate = moment(monthStartDate).format('DD/MM/YYYY');
        payloadObj.toDate = moment(new Date()).format('DD/MM/YYYY');
      } else {
        payloadObj.fromDate = moment(startDate).format('DD/MM/YYYY');
        payloadObj.toDate = moment(endDate).format('DD/MM/YYYY');
      }

      if (true) {
        // console.log(fetchCheckResponse.data, 'fetchCheckResponse');
        // if (response?.data?.records?.length) {
        //   setStopFetching(true);
        // } else {
        //   setStopFetching(false);
        // }
        setIsLoading(false);
      } else {
        setStopFetching(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const onPagination = () => {
    // console.log('onPagination', stopFetching);
    if (stopFetching) {
      setIsLoading(true);
      setPageNo(pageNo + 1);
      handleChequeTransactions();
    }
  };

  const dateTab = () => {
    return (
      <ChequeBookDateRangeTab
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
      {!isSearchOpen ? (
        <ChequeBookHeader
          searchOpen={() => {
            setIsSearchOpen(true);
          }}
          goBack={() => {
            if (showExpandView) {
              setShowExpandView(false);
            } else {
              // props.navigation.goBack();
            }
          }}
          isSearchView={true}
          showExpandView={showExpandView}
          onCloseExpandView={() => setShowExpandView(false)}
          onDownload={handleDownload}
          isDownloadInProgress={0}
        />
      ) : (
        <ChequeBookSearchView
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
              // props.navigation.goBack();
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
                    }}
                  >
                    <Text
                      style={{
                        color: tabIndex === 0 ? 'white' : '#676768',
                        textTransform: 'capitalize',
                        paddingBottom: 6,
                      }}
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
                    }}
                  >
                    <Text
                      style={{
                        //@ts-ignore
                        color: tabIndex === 1 ? 'white' : '#676768',
                        textTransform: 'capitalize',
                        paddingLeft: 20,
                        paddingBottom: 6,
                      }}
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
        {chequeItems.length > 0 && (
          <View style={{ flex: 1 }}>
            <ChequeBookListView
              chequeItems={chequeItems}
              isLoading={false}
              onPagination={onPagination}
              flatListRef={flatListRef}
            />
          </View>
        )}

        {!chequeItems.length && (
          <View
            style={{
              backgroundColor: '#1a1b23',
              flex: 1,
              textAlign: 'center',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: 'white' }}>There are no cheques present</Text>
          </View>
        )}

        <DatePickerModal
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
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '3%',
  },
  topView: {
    marginRight: '15rem',
    backgroundColor: '#1a1b23',
    width: '100rem',
    height: '36rem',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconView: {
    width: '46rem',
    height: '30rem',
    marginHorizontal: '2rem',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerLine: {
    marginTop: 15,
    backgroundColor: '#1f2023',
    height: 0.8,
  },
});

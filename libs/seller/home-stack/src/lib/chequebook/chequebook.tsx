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
  ChequeBookRequest,
  getSelectedPrincipal,
  getToken,
  getWorkspaceId,
  QueryParams,
  Record,
  SearchChequeBookRequest,
  showToast,
  useDownloadChequeBookReportsMutation,
  useGetChequeDownloadQuery,
  useGetChequeSignUrlMutation,
  useLazyGetChequeBookReportsQuery,
  useLazyGetChequeDownloadQuery,
  useLazySearchChequeBookReportsQuery,
} from '@zonofi/seller-rtk-store';
import { ChequeBookListItem } from '../chequebook-list-item/chequebook-list-item';
import moment from 'moment';
import ChequeBookHeader from '../cheque-book-header/cheque-book-header';
import ChequeBookSearchView from '../cheque-book-search-view/cheque-book-search-view';
import ChequeBookDateRangeTab from '../chequebook-date-range-tab/chequebook-date-range-tab';
import { ChequeBookListView } from '../cheque-book-list-view/cheque-book-list-view';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getConfigValue, shareFile } from '@zonofi/shared';
//TO-DO
// import RNFetchBlob from 'rn-fetch-blob';
import RNFetchBlob from 'react-native-blob-util';
import { useDispatch } from 'react-redux';
import {
  ErrorVariants,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/zono-money-helpers';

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
  navigation: any;
}
export const ChequeBook: React.FC<ChequeBookProps> = ({ navigation }) => {
  const [openDateRange, setOpenDateRange] = useState(false);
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

  const [range, setRange] = useState({ startDate, endDate });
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
  const [fetchSearchCheque, fetchSearchCheckResponse] =
    useLazySearchChequeBookReportsQuery();
  const filterArray = Array.from(selectedFilter.keys());
  const flatListRef = useRef(null);
  const [listData, setListData] = useState([]);
  const token = useAppSelector(getToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const dispatch = useDispatch();

  const [downloadChequeBook, fetchDownloadChequeBook] =
    useDownloadChequeBookReportsMutation();

  useEffect(() => {
    if (
      (!isSearchOpen || filterArray?.length) &&
      selectedPrincipal?.clientWorkspaceId
    ) {
      handleChequeTransactions();
    }
  }, [startDate, endDate, selectedFilter, isSearchOpen, selectedPrincipal]);

  const baseUrl = getConfigValue('API_ENDPOINT');
  useEffect(() => {
    setEndDate(getInitialEndDate);
    setStartDate(getInitialStartDate);
  }, [tabIndex]);

  useEffect(() => {
    if (searchText?.length > 2) onSearchCheque();
  }, [searchText]);

  const onSearchCheque = async () => {
    setPageNo(1);

    try {
      if (selectedPrincipal && selectedPrincipal?.clientWorkspaceId) {
        const body: SearchChequeBookRequest = {
          workspaceId: selectedPrincipal?.clientWorkspaceId,
          chequeNo: `${searchText}`,
          searchKey: searchText,
          partyWorkspaceId: selectedPrincipal?.id,
          partyType,
          pageNo: 1,
          pageSize: 10,
        };

        fetchSearchCheque({
          workspaceId: selectedPrincipal?.clientWorkspaceId,
          params: body,
        });

        setStopFetching(false);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const [fetchSignedUrl, responseSignedUrl] = useGetChequeSignUrlMutation();
  const checkDownloadResponse = useGetChequeDownloadQuery({
    workspaceId: workspaceId,
    params: {
      partyWorkspaceId: selectedPrincipal?.id ?? '',
      partyType: partyType,
      fromDate: moment(startDate).format('DD/MM/YYYY'),
      toDate: moment(endDate).format('DD/MM/YYYY'),
      downloadContentType: 'csv',
    },
  });

  const download = () => {
    fetchSignedUrl({
      params: {
        destination: 'workspaces',
        workspaceId: workspaceId,
        fileName: `/${checkDownloadResponse?.data?.id}.csv`,
        method: 'get',
        contentType: 'text/plain',
      },
    });
  };

  useEffect(() => {
    if (responseSignedUrl.isSuccess && responseSignedUrl.data) {
      const url = responseSignedUrl?.data?.presignedUrl ?? '';
      const { config, fs } = RNFetchBlob;
      let RootDir = fs.dirs.DownloadDir;
      let options = {
        fileCache: true,
        addAndroidDownloads: {
          path: RootDir + '/' + checkDownloadResponse?.data?.id,
          description: 'downloading file...',
          notification: true,
          // useDownloadManager works with Android only
          useDownloadManager: true,
        },
      };
      config(options)
        .fetch('GET', url)
        .then(async (res: any) => {
          // console.log('res -> ', JSON.stringify(res));
        });
    }
  }, [responseSignedUrl]);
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
  React.useEffect(() => {
    if (fetchCheckResponse?.data?.records) {
      setListData(fetchCheckResponse?.data?.records);
    }
  }, [fetchCheckResponse]);

  React.useEffect(() => {
    if (fetchSearchCheckResponse?.data?.records) {
      setListData(fetchSearchCheckResponse?.data?.records);
    }
  }, [fetchSearchCheckResponse]);

  const onChangeText = (text: React.SetStateAction<string>) => {
    setSearchText(text);
  };

  const onFilterSelection = (item: { type: any; name: any }) => {
    let oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    setPageNo(1);
    setSelectedFilter(oldSelectedFilter);
  };

  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  useEffect(() => {
    if (openDateRange) {
      setData([]);
    }
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setPageNo(1);
      setOpenDateRange(false);
      setStartDate(startDate);
      setEndDate(endDate);
    },
    [setOpenDateRange]
  );

  const downloadEmpty = () => {
    return dispatch(
      showToast({
        canDisplay: true,
        message: 'No cheques to download',
        responseStatus: 'ERROR',
        type: ErrorVariants.DANGER,
      })
    );
  };
  const handleChequeTransactions = async () => {
    try {
      if (selectedPrincipal && selectedPrincipal?.clientWorkspaceId) {
        let payloadObj: ChequeBookRequest = {
          workspaceId: selectedPrincipal?.clientWorkspaceId,
          pageNo: pageNo,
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
        fetchCheque({
          workspaceId: selectedPrincipal?.clientWorkspaceId,
          params: payloadObj,
        });
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const onPagination = () => {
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
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOME_SCREEN);
            }
          }}
          linkedWorkSpaceData={selectedPrincipal}
          isSearchView={true}
          showExpandView={showExpandView}
          onCloseExpandView={() => setShowExpandView(false)}
          onDownload={listData.length > 0 ? download : downloadEmpty}
          isDownloadInProgress={fetchDownloadChequeBook?.isLoading}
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
          linkedWorkSpaceData={selectedPrincipal}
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
          onDownload={listData.length > 0 ? download : downloadEmpty}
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
        {listData.length > 0 ? (
          <View style={{ flex: 1 }}>
            <ChequeBookListView
              chequeItems={listData ?? []}
              isLoading={false}
              onPagination={onPagination}
              flatListRef={flatListRef}
            />
          </View>
        ) : (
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
          locale="en"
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

import React, { useEffect, useState } from 'react';
import { View, BackHandler } from 'react-native';
import {
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { connect } from 'react-redux';
import moment from 'moment';
import ChequeBookDetailsListView from './ChequeBookDetailsListView.web';
import {
  AnalyticsService,
  DocumentDownloader as DocumentDownloaderWeb,
} from '@zonofi/seller-helpers';
import HeaderWeb from './header.web';
import { PrincipalHeader } from '../../PrincipalHeader';
import {
  ChequeBookRequest,
  SearchChequeBookRequest,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
  useGetChequeDownloadQuery,
  useGetChequeSignUrlMutation,
  useLazyGetChequeBookReportsQuery,
  useLazySearchChequeBookReportsQuery,
} from '@zonofi/seller-rtk-store';
import { downloadFile } from '@zonofi/shared';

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

const ChequeBookDetails = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const route = useRoute() as any;
  const principalCheckbook = route.params.principal ?? false;
  const date = route?.params?.date ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaceData = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const customerName = route?.params?.customerName ?? '';
  const [fetchCheque, fetchCheckResponse] = useLazyGetChequeBookReportsQuery();
  const [chequeGroupItems, setChequeGroupItems] = useState<any[]>([]);
  const [fetchSearchCheque, fetchSearchCheckResponse] =
    useLazySearchChequeBookReportsQuery();

  const getInitialStartDate = date
    ? moment(date).startOf('month').toDate()
    : moment().subtract(29, 'days').toDate();

  const getInitialEndDate = date
    ? moment(date).endOf('month').toDate()
    : new Date();

  let monthStartDate = new Date();
  monthStartDate.setDate(monthStartDate.getDate() - 29);
  const [tabIndex, setTabIndex] = useState(date ? 1 : 0);
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(new Map());
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [downloadFileId, setDownloadFileId] = useState('');
  const [isDownload, setIsDownload] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [statuses, setStatuses] = useState(statusType);

  const partyWorkspaceId = route?.params?.id ?? '';
  const partyType = route?.params?.partyType ?? 'P';
  useEffect(() => {
    if (isFocused) {
      if (!selectedFilter.size) {
        setPageNo(1);
        setIsSearchOpen(false);
        setSearchText('');
      }
      buildData();
    }
  }, [tabIndex, startDate, endDate, isFocused, selectedFilter, pageNo]);

  useEffect(() => {
    if (searchText.length > 2) {
      setPageNo(1);
      onSearch();
    } else {
      handleChequeTransactions();
    }
  }, [searchText]);

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [isSearchOpen]);

  const [fetchSignedUrl, responseSignedUrl] = useGetChequeSignUrlMutation();

  const checkDownloadResponse = useGetChequeDownloadQuery({
    workspaceId: workspaceData.id,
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
        workspaceId: workspaceData.id,
        fileName: `/${checkDownloadResponse?.data?.id}.csv`,
        method: 'get',
        contentType: 'text/plain',
      },
    });
  };

  useEffect(() => {
    if (responseSignedUrl.isSuccess && responseSignedUrl.data) {
      downloadFile(
        responseSignedUrl.data?.presignedUrl,
        `${checkDownloadResponse.data?.id}.csv`
      );
    }
  }, [responseSignedUrl]);

  const hardwareBackPress = () => {
    if (isSearchOpen) {
      setPageNo(1);
      setSearchText('');
      setIsSearchOpen(false);
      setSelectedFilter(new Map());
    } else {
      navigation.goBack();
    }
    return true;
  };

  const buildData = () => {
    handleChequeTransactions();
  };

  const handleDownload = async (type) => {
    fetchSignedUrl({
      params: {
        destination: 'workspaces',
        workspaceId: workspaceData.id,
        fileName: `/${checkDownloadResponse?.data?.id}.csv`,
        method: 'get',
        contentType: 'text/plain',
      },
    });
    setIsDownload(false);
  };

  const handleCSV = async () => {
    // setDownloadFileId('');
    setIsDownload(true);
    await handleDownload('csv');
  };

  const handleChequeTransactions = async () => {
    try {
      if (selectedPrincipal && selectedPrincipal?.principalWorkspaceId) {
        let payloadObj: ChequeBookRequest = {
          workspaceId: selectedPrincipal?.principalWorkspaceId,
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
        payloadObj.fromDate = moment(monthStartDate).format('DD/MM/YYYY');
        payloadObj.toDate = moment(new Date()).format('DD/MM/YYYY');
        fetchCheque({
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          params: payloadObj,
        });
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (fetchCheckResponse?.data?.records) {
      setChequeGroupItems(fetchCheckResponse?.data?.records);
    }
  }, [fetchCheckResponse]);

  const onChangeText = (text) => {
    setSearchText(text);
  };

  const resetSearch = () => {
    setSearchText('');
    setIsSearchOpen(false);
  };

  const onSearch = async () => {
    setPageNo(1);

    try {
      if (selectedPrincipal && selectedPrincipal?.principalWorkspaceId) {
        const body: SearchChequeBookRequest = {
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          chequeNo: `${searchText}`,
          searchKey: searchText,
          partyWorkspaceId: selectedPrincipal?.id,
          partyType,
          pageNo: 1,
          pageSize: 10,
        };

        fetchSearchCheque({
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          params: body,
        });

        setStopFetching(false);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const onFilterSelection = (item) => {
    let oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    setPageNo(1);
    setSelectedFilter(oldSelectedFilter);
    AnalyticsService.logEvent({
      category: 'ChequeBook',
      action: 'cheque_filter_selected',
    });
  };

  const onStartDateChange = (e) => {
    setStartDate(e);
  };

  const onEndDateChange = (e) => {
    setEndDate(e);
  };

  const onNextPage = () => {
    setPageNo(pageNo + 1);
    if (searchText !== '') {
      onSearch();
    } else {
      handleChequeTransactions();
    }
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
    if (searchText !== '') {
      onSearch();
    } else {
      handleChequeTransactions();
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {
        <HeaderWeb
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
          handleCSV={handleCSV}
          filterData={statuses}
          onFilterSelection={onFilterSelection}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
          isFilterOpen={isFilterOpen}
          setIsFilterOpen={setIsFilterOpen}
          totalRecords={totalRecords}
          endRecord={endRecord}
          startRecord={startRecord}
          pageNo={pageNo}
          customerName={customerName}
          resetSearch={resetSearch}
          principalCheckbook={principalCheckbook}
        />
      }
      {
        <ChequeBookDetailsListView
          chequeItems={chequeGroupItems[0]}
          isFilterOpen={isFilterOpen}
        />
      }
    </View>
  );
};

export default ChequeBookDetails;

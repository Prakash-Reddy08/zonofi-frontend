import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs';
import Header from '../Header';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Details from '../CustomerDetails/Details';
import LedgerDetails from './customerDetails';

import {
  useAppSelector,
  getWorkspaceId,
  getCustomerState,
  useGetCustomerLedgerMutation,
  useLazyGetCustomerPartyAccountQuery,
  useLazyDownloadLedgerQuery,
} from '@zonofi/seller-rtk-store';

import moment from 'moment-timezone';
import _ from 'lodash';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';

const Ledger = () => {
  const customerState = useAppSelector(getCustomerState);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [summaryLoader, setSummaryLoader] = useState(false);
  const [tableLoader, setTableLoader] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('null');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchLedgerTableList, ledgerTableListRes] =
    useGetCustomerLedgerMutation();
  const [fetchCustomerPartyAccount, customerPartyAccountRes] =
    useLazyGetCustomerPartyAccountQuery();
  const [downloadLedger, downloadLedgerRes] = useLazyDownloadLedgerQuery();

  const [pagination, setPagination] = useState({
    pageNo: 1,
    startRecord: 0,
    endRecord: 0,
    totalCount: 0,
  });
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const lastPage = Math.ceil(pagination.totalCount / 10);
  const filterKey =
    selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null'
      ? JSON.stringify({
          transactionType: [selectedFilter],
        })
      : '';
  const searchKey = customerState?.ledgerSearchFilterInputs?.searchKey
    ? customerState?.ledgerSearchFilterInputs?.searchKey
    : '';

  const onNextPage = () => {
    if (pagination.pageNo < pagination.totalCount / lastPage) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo + 1,
      });
    }
  };

  const onPreviousPage = () => {
    if (pagination.pageNo > 1) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo - 1,
      });
    }
  };

  useEffect(() => {
    if (selectedFilter) {
      setTableLoader(true);
      const text =
        selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null'
          ? JSON.stringify({
              transactionType: [selectedFilter],
            })
          : '';

      const ledgerObj = searchKey
        ? {
            sellerWorkspaceId: workspaceId,
            inviteId: customerState.inviteId,
            startDate: '2022-04-01 00:00:00',
            endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
            searchKey: searchKey,
            filter: text,
            pageNo: pagination.pageNo,
            pageSize: 10,
          }
        : {
            sellerWorkspaceId: workspaceId,
            inviteId: customerState.inviteId,
            startDate: `${customerState?.ledgerSearchFilterInputs?.startDate} 00:00:00`,
            endDate: `${customerState?.ledgerSearchFilterInputs?.endDate} 23:59:59`,
            searchKey: searchKey,
            filter: text,
            pageNo: pagination.pageNo,
            pageSize: 10,
          };
      getLedgerTable(ledgerObj);
    }
  }, [
    selectedFilter,
    customerState?.ledgerSearchFilterInputs?.startDate,
    customerState?.ledgerSearchFilterInputs?.searchKey,
    pagination.pageNo,
  ]);

  const getLedgerSummary = async () => {
    setSummaryLoader(true);

    const ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    await fetchCustomerPartyAccount({
      sellerWorkspaceId: workspaceId,
      inviteId: customerState.inviteId,
      startDate: `${ledgerDate.startDate} 00:00:00`,
      endDate: `${ledgerDate.endDate} 23:59:59`,
      includeLastPayment: true,
      pageSize: 20,
      pageNo: 1,
      includeDueInvoice: true,
      includeOpeningBalance: true,
    });

    if (customerPartyAccountRes?.data) {
      setSummaryLoader(false);
    } else {
      setSummaryLoader(false);
    }
  };

  const getLedgerTable = async (ledgerObj) => {
    setTableLoader(true);

    await fetchLedgerTableList(ledgerObj);
    setTableLoader(false);
  };

  React.useEffect(() => {
    if (ledgerTableListRes?.data) {
      setPagination({
        ...pagination,
        startRecord: ledgerTableListRes?.data?.startRecord,
        endRecord: ledgerTableListRes?.data?.endRecord,
        totalCount: ledgerTableListRes?.data?.totalPartyAccountBook,
      });
    } else {
      setTableLoader(false);
    }
  }, [ledgerTableListRes?.data]);

  useEffect(() => {
    setSummaryLoader(true);
    getLedgerSummary();
  }, [
    customerState?.ledgerSearchFilterInputs?.type,
    customerState?.ledgerSearchFilterInputs?.searchKey,
  ]);

  const downloadLedgerPdf = async () => {
    const obj = {
      sellerWorkspaceId: workspaceId,
      inviteId: customerState.inviteId,
      startDate: `${customerState?.ledgerSearchFilterInputs?.startDate} 00:00:00`,
      endDate: `${customerState?.ledgerSearchFilterInputs?.endDate} 23:59:59`,
      searchKey: searchKey,
      filter: filterKey,
      pageNo: pagination.pageNo ?? 1,
      pageSize: 10,
    };
    setPdfDownloading(true);
    await downloadLedger(obj);
    const data = downloadLedgerRes?.data && downloadLedgerRes?.data;
    DocumentDownloaderWeb.downloadPdf(data, `${workspaceId}.pdf`);
    setPdfDownloading(false);
  };

  return (
    <View style={styles.ledgerContainer}>
      <View style={[styles.header, { borderRadius: 8, margin: 10 }]}>
        <Header screenName={'ledger'} />
      </View>
      <View style={styles.customerDetails}>
        <View style={styles.customerListStyle}>
          <CustomersListView />
        </View>
        <View style={styles.detailsStyle}>
          <Details />
          <View
            style={{
              width: '100%',
              overflow: 'hidden',
              height: '82%',
            }}
          >
            <View style={styles.header}>
              <CustomerTabs
                onNextPage={onNextPage}
                onPreviousPage={onPreviousPage}
                pagination={pagination}
                lastPage={lastPage}
                downloadLedgerPdf={downloadLedgerPdf}
                pdfDownloading={pdfDownloading}
                setSelectedFilter={setSelectedFilter}
                setPagination={setPagination}
              />
            </View>
            <View
              style={[
                styles.horizontalLine,
                { backgroundColor: theme.input.border },
              ]}
            />
            {!summaryLoader ? (
              <LedgerDetails
                selectedFilter={selectedFilter}
                tableLoader={ledgerTableListRes.isLoading}
                searchKey={searchKey}
                data={ledgerTableListRes.data?.partyAccountBook}
              />
            ) : (
              <View style={{ marginTop: '21%' }}>
                <ActivityIndicator size="large" color="#fff" />
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  ledgerContainer: {
    width: '100%',
    overflow: 'auto',
    height: '100%',
  },
  customerDetails: {
    width: '100%',
    height: '90%',
    display: 'flex',
    flexDirection: 'row',
  },
  customerListStyle: {
    width: '22%',
    height: '98%',
    display: 'flex',
    paddingLeft: 10,
    marginTop: 3,
  },
  detailsStyle: {
    width: '78%',
    height: '100%',
    paddingTop: 3,
    paddingLeft: 20,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'column',
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#292933',
    marginBottom: 20,
  },
  header: {
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '85%',
    paddingBottom: 10,
  },
});

export default Ledger;

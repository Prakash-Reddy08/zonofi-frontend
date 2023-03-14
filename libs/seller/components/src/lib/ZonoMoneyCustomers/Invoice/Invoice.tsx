import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../colors';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs';
import Header from '../Header';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Details from '../CustomerDetails/Details';
import {
  useAppSelector,
  getCustomerState,
  useLazyGetInvoicesTableListQuery,
  getPrincipalWorkspaceDetails,
  useLazyGetCustomerByIdQuery,
} from '@zonofi/seller-rtk-store'

import InvoicesScreen from './InvoicesScreen';

const Invoice = () => {
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [sortValue, setSortValue] = useState({
    sortDirection: 'DESC',
    sortBy: 'createdDate',
  });
  const [sortInvoiceDateTableHeader, setSortInvoiceDateTableHeader] =
    useState(false);
  const [sortInvoiceAmountTableHeader, setSortInvoiceAmountTableHeader] =
    useState(false);
  const [sortCreatedDateTableHeader, setSortCreatedDateTableHeader] =
    useState(false);
  const [searchDocNumber, setSearchDocNumber] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const customerData = useAppSelector(getCustomerState);
  const inviteId = customerData?.inviteId;
  const dates = customerData?.invoiceFilterInputs;
  const [fetchInvoicesTableList, invoicesTableListRes] = useLazyGetInvoicesTableListQuery()
  const [fetchCustomerDetails, customerDetailsRes] =  useLazyGetCustomerByIdQuery() 
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;

  useEffect(() => {
    setIsTableLoading(true);
    getInvoiceData();
  }, [inviteId, dates.type, sortValue, pageNo, searchDocNumber]);

  const getInvoiceData = async () => {
    setIsTableLoading(true);
    const requestObject = {
      endDate: `${dates?.endDate} 23:59:59`,
      startDate: `${dates?.startDate} 00:00:00`,
      pageNo: pageNo,
      pageSize: 10,
      sortBy: sortValue.sortBy,
      sortDirection: sortValue.sortDirection,
      workspaceId: workspaceId,
      inviteId: inviteId,
      docNumber: searchDocNumber,
    };
    await fetchInvoicesTableList(requestObject);
    if (invoicesTableListRes?.data) {
      setIsTableLoading(false);
      setStartRecord(invoicesTableListRes?.data?.startRecord ?? 0);
      setEndRecord(invoicesTableListRes?.data?.endRecord ?? 0);
      setTotalCount(invoicesTableListRes?.data?.totalInvoices ?? 0);
    } else {
      setIsTableLoading(false);
    }
  };

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const customerMobile = async (inviteId: string, workspaceId: string) => {
    await fetchCustomerDetails({inviteId, workspaceId});
    return customerDetailsRes?.data && customerDetailsRes?.data?.records[0].phone;
  };

  return (
    <View style={styles.invoiceContainer}>
      <View style={styles.header}>
        <Header screenName={'invoices'} />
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
                totalCount={totalCount}
                endRecord={endRecord}
                startRecord={startRecord}
                lastPage={lastPage}
                pageNo={pageNo}
                setPagination={() => {}}
                setPageNo={setPageNo}
                searchDocNumber={searchDocNumber}
                setSearchDocNumber={setSearchDocNumber}
                isSearchOpen={isSearchOpen}
                setIsSearchOpen={setIsSearchOpen}
              />
            </View>
            <View style={styles.horizontalLine} />
            {isTableLoading ? (
              <ActivityIndicator
                color={Colors.zonoDarkGrey}
                size={'large'}
                style={{
                  height: '9.25vh',
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
            ) : (
              <InvoicesScreen
                inviteId={inviteId}
                //date={dates}
                invoiceDetails={
                  customerData?.customers[inviteId]?.Invoices?.invoices
                }
                workspaceId={workspaceId}
                getPaymentInvoiceRecords={fetchInvoicesTableList}
                setStartRecord={setStartRecord}
                setEndRecord={setEndRecord}
                setTotalCount={setTotalCount}
                pageNo={pageNo}
                setIsTableLoading={setIsTableLoading}
                isTableLoading={isTableLoading}
                sortValue={sortValue}
                setSortValue={setSortValue}
                sortInvoiceDateTableHeader={sortInvoiceDateTableHeader}
                setSortInvoiceDateTableHeader={setSortInvoiceDateTableHeader}
                sortInvoiceAmountTableHeader={sortInvoiceAmountTableHeader}
                setSortInvoiceAmountTableHeader={
                  setSortInvoiceAmountTableHeader
                }
                sortCreatedDateTableHeader={sortCreatedDateTableHeader}
                setSortCreatedDateTableHeader={setSortCreatedDateTableHeader}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  invoiceContainer: {
    width: '100%',
    overflow: 'auto',
    height: '100%',
  },
  customerDetails: {
    width: '100%',
    height: '91%',
    display: 'flex',
    flexDirection: 'row',
  },
  customerListStyle: {
    width: '22%',
    height: '100%',
    display: 'flex',
  },
  detailsStyle: {
    width: '78%',
    height: '100%',
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
  },
  horizontalLine: {
    height: 2,
    backgroundColor: '#292933',
  },
  header: {
    height: '8.75%',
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


export default Invoice

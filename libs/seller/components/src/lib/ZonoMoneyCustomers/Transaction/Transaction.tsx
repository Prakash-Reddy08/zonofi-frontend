import React, { useState, useEffect, useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs';
import Header from '../Header';
import CustomersList from '../CustomerDetails/CustomersListView';
import Details from '../CustomerDetails/Details';
import TransactionsScreen from './TransactionsScreen';
import {
  getWorkspaceId,
  getCustomerState,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const Transaction = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme; 
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [searchPaymentId, setSearchPaymentId] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const lastPage = Math.ceil(totalCount / 10);
  const customerData = useAppSelector(getCustomerState);
  const inviteId = customerData?.inviteId;
  const dates = customerData?.paymentFilterInputs;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchPaymentsTableList, paymentsTableListRes] =
    useGetCustomerPaymentsMutation();

  useEffect(() => {
    getPaymentsData();
  }, [inviteId, dates?.type, pageNo, searchPaymentId]);

  const getPaymentsData = async () => {
    const requestObject = {

      endDate: `${dates?.endDate} 23:59:59`,
      startDate: `${dates?.startDate} 00:00:00`,
      pageNo: pageNo,
      pageSize: 10,
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      includeSettlement: true,
    };
    const payloadObj = searchPaymentId.length > 2 && {
      ...requestObject,
      searchKey: searchPaymentId,
    };
    
    await fetchPaymentsTableList(
      searchPaymentId.length > 2 ? payloadObj : requestObject
    );
  };

  useEffect(() => {
    if (paymentsTableListRes?.isSuccess) {
      setStartRecord(paymentsTableListRes?.data?.startRecord ?? 0);
      setEndRecord(paymentsTableListRes?.data?.endRecord ?? 0);
      setTotalCount(paymentsTableListRes?.data?.total ?? 0);
    }
  }, [paymentsTableListRes]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  return (
    <View style={styles.transactionContainer}>
      <View style={[styles.header, {borderRadius: 8, margin: 10}]}>
        <Header screenName={'transactions'} />
      </View>
      <View style={styles.customerDetails}>
        <View style={styles.customerListStyle}>
          <CustomersList />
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
                setPageNo={setPageNo}
                setPagination={() => {}}
                searchPaymentId={searchPaymentId}
                setSearchPaymentId={setSearchPaymentId}
                isSearchOpen={isSearchOpen}
                setIsSearchOpen={setIsSearchOpen}
              />
            </View>
            <View style={[styles.horizontalLine, {backgroundColor: theme.input.border}]} />
            {paymentsTableListRes.isLoading ? (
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
              <TransactionsScreen
                inviteId={inviteId}
                paymentDetails={paymentsTableListRes?.data?.payments}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  transactionContainer: {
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

export default Transaction;

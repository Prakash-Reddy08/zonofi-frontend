import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs/CustomerTabs';
import Header from '../Header';
import CustomersList from '../CustomerDetails/CustomersListView';
import Details from '../CustomerDetails/Details';
import TransactionsScreen from './TransactionsScreen';
import { customerOperations } from '../../../State/Ducks/Customers';
import { getCustomerState } from 'State/Ducks/Customers/customersSlice';
import { useAppSelector } from '../../../Hooks/useReduxHook';

import { userOperations } from '../../../State/Ducks/User';
import { connect } from 'react-redux';

const Transaction = (props) => {
  const { workspaceId, getPaymentsTableList } = props;
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [searchPaymentId, setSearchPaymentId] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const lastPage = Math.ceil(totalCount / 10);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const customerData = useAppSelector(getCustomerState);
  const inviteId = customerData?.inviteId;
  const dates = customerData?.paymentFilterInputs;

  useEffect(() => {
    setIsTableLoading(true);
    getPaymentsData();
  }, [inviteId, dates?.type, pageNo, searchPaymentId]);

  const getPaymentsData = async () => {
    setIsTableLoading(true);
    let requestObject = {
      endDate: `${dates?.endDate} 23:59:59`,
      startDate: `${dates?.startDate} 00:00:00`,
      pageNo: pageNo,
      pageSize: 10,
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      includeSettlement: true,
    };
    let payloadObj = searchPaymentId.length > 2 && {
      ...requestObject,
      searchKey: searchPaymentId,
    };
    const response = await getPaymentsTableList(
      searchPaymentId.length > 2 ? payloadObj : requestObject,
    );
    if (response?.status === 200) {
      setIsTableLoading(false);
      setStartRecord(response?.data?.startRecord ?? 0);
      setEndRecord(response?.data?.endRecord ?? 0);
      setTotalCount(response?.data?.total ?? 0);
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

  return (
    <>
    <View style={styles.transactionContainer}>
      <View style={styles.header}>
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
            }}>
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
                searchPaymentId={searchPaymentId}
                setSearchPaymentId={setSearchPaymentId}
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
              <TransactionsScreen
                inviteId={inviteId}
                paymentDetails={
                  customerData?.data[inviteId]?.Payments?.payments
                }
              />
            )}
          </View>
        </View>
      </View>
    </View>
    </>
    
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

const mapStateToProps = (props) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId: workspaceId,
  };
};

const mapDispatchToProps = {
  getPaymentsTableList: customerOperations.getPaymentsTableList,
};

export default connect(mapStateToProps, mapDispatchToProps)(Transaction);

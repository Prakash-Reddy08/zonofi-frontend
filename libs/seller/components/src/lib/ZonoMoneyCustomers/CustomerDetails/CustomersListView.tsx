import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  dispatch,
  useAppSelector,
  getCustomerState,
  updateInviteId,
  getInviteId,
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
  getWorkspaceId,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  useLazyGetCustomerPartyAccountQuery,
} from '@zonofi/seller-rtk-store';
import CustomersItem from './CustomersItem';
import moment from 'moment-timezone';
import _ from 'lodash';
import { ALL_ROUTES, ThemeContext, getZonoMoneyRoute } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const CustomersList = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [customerSearch, setCustomerSearch] = useState('');
  const [isloading, setIsloading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageNumberCurrent, setPageNumberCurrent] = useState(1);
  const customerState = useAppSelector(getCustomerState);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedId = useAppSelector(getInviteId);
  const customerList = Object.values(customerState?.customers);
  const navigate = useNavigate();
  const searchList =
    customerState.searchedCustomer &&
    Object.values(customerState?.searchedCustomer);
  const [fetchCustomerList] = useLazyGetCustomerListQuery();
  const [fetchCustomerSearchList] = useLazyGetCustomerListSearchQuery();
  const [fetchCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();

  useEffect(() => {
    customerSearch?.length >= 3 &&
      buildSearchData({ workspaceId: workspaceId, searchKey: customerSearch });
  }, [customerSearch]);

  const currentPage = () => {
    const totalCustomers = Object.keys(customerState?.customers)?.length;
    return _.ceil(totalCustomers / 10);
  };

  useEffect(() => {
    if (pageNumberCurrent > currentPage()) {
      buildData({
        workspaceId: workspaceId,
        pageNo: pageNumberCurrent,
        pageSize: 10,
      });
    }
  }, [pageNumberCurrent]);

  useEffect(() => {
    setPageNumberCurrent(Math.floor(customerList?.length / 10));
    setTotalRecords(customerState?.totalCount);
  }, [customerState]);

  const buildSearchData = async (payloadObj) => {
    fetchCustomerSearchList(payloadObj);
  };

  const buildData = async (payloadObj) => {
    fetchCustomerList(payloadObj);
  };

  const handleKeyDown = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      setCustomerSearch(customerSearch);
    }
  };
  const renderFooter = () => {
    return (
      isloading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#1ebf7e" />
        </View>
      )
    );
  };
  const onCustomerPress = async (id) => {
    dispatch(updateInviteId(id));

    const ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: id,
      startDate: `${ledgerDate.startDate} 00:00:00`,
      endDate: `${ledgerDate.endDate} 23:59:59`,
      includeLastPayment: true,
      pageSize: 20,
      pageNo: 1,
      includeDueInvoice: true,
      includeOpeningBalance: true,
    };

    fetchCustomerPartyAccount(payloadObj);

    dispatch(
      ledgerInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
        searchKey: '',
      })
    );
    dispatch(
      invoiceInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      })
    );
    dispatch(
      paymentInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      })
    );
    navigate(
      getZonoMoneyRoute(
        ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
        ALL_ROUTES.CUSTOMER_PROFILE.path
      )
    );
  };
  const handleLoadMore = () => {
    if (customerList?.length < totalRecords) {
      setPageNumberCurrent(pageNumberCurrent + 1);
    }
  };

  const renderCustomers = ({ item, index }) => {
    return (
      item && (
        <View style={styles.mainContainer}>
          <CustomersItem
            key={item?.id}
            customerObj={item}
            selectedId={selectedId}
            onCustomerPress={onCustomerPress}
          />
          {item?.id === selectedId ? (
            <Text style={styles.selectedThreadShow} />
          ) : null}
        </View>
      )
    );
  };
  const headerSearchForWeb = () => {
    return (
      <View style={[styles.inputView, { borderColor: theme.header.secondary }]}>
        <TextInput
          style={[styles.textINputWithCustomer, { color: theme.text.primary }]}
          onChangeText={setCustomerSearch}
          value={customerSearch}
          placeholder={'Search Customer'}
          placeholderTextColor="#9295a5"
          onKeyPress={handleKeyDown}
        />
        {!customerSearch ? (
          <TouchableOpacity
            onPress={() => handleKeyDown}
            style={styles.searchButton}
          >
            <img src={SVGS.SearchIcon} alt="" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              setCustomerSearch('');
            }}
            style={styles.searchButton}
          >
            <img src={SVGS.CloseIconSVG} alt="" />
          </TouchableOpacity>
        )}
      </View>
    );
  };
  return (
    <View
      style={[
        styles.customersList,
        { backgroundColor: theme.dropDown.background },
      ]}
    >
      {
        <>
          <View
            style={{
              height: 65,
              alignItems: 'center',
            }}
          >
            {headerSearchForWeb()}
          </View>
          <FlatList
            data={customerSearch?.length >= 3 ? searchList : customerList}
            keyExtractor={(item, index) => `key-${item?.id}`}
            renderItem={renderCustomers}
            ListFooterComponent={renderFooter}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            showsHorizontalScrollIndicator={false}
          />
        </>
      }
    </View>
  );
};

const styles = EStyleSheet.create({
  customersList: {
    flex: 1,
    padding: '1rem',
    paddingLeft: 0,
    borderRadius: 6,
  },
  customerHeaderWeb: {
    color: '#ffffff',
    fontWeight: 600,
    fontSize: '20rem',
    fontFamily: 'Fira Sans',
    top: 20,
  },
  inputView: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    top: 20,
    borderWidth: 1,
    borderRadius: 6,
    width: '92%',
  },
  searchButton: {
    height: '18rem',
    width: '18rem',
    marginRight: '10rem',
  },
  mainContainer: {
    height: '60rem',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  selectedThreadShow: {
    backgroundColor: '#64C280',
    width: 3,
    height: '100%',
    position: 'relative',
  },
  textINputWithCustomer: {
    fontSize: '12rem',
    justifyContent: 'center',
    height: '35px',
    width: '100%',
    padding: 10,
  },
});

export default CustomersList;

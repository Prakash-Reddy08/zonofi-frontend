import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {Colors} from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import searchIcon from '../../../Assets/searchIcon.svg';
import closeIcon from '../../../Assets/closeIcon.svg';
import {useAppSelector} from '../../../Hooks/useReduxHook';
import {customerOperations} from '../../../State/Ducks/Customers';
import {userOperations} from '../../../State/Ducks/User';
import {useNavigation} from '@react-navigation/native';
import {connect} from 'react-redux';
import CustomersItem from './CustomersItem';
import {dispatch} from 'App';
import {
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
  getCustomerState,
} from 'State/Ducks/Customers/customersSlice';
import {updateInviteId, getInviteId} from 'State/Ducks/Customers/Operations';
import moment from 'moment-timezone';
import _ from 'lodash';
const CustomersList = props => {
  const {
    getCustomerList,
    workspaceId,
    getCustomerPartyAccount,
    getCustomerSearchList,
  } = props;
  const [customerSearch, setCustomerSearch] = useState('');
  const [isloading, setIsloading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageNumberCurrent, setPageNumberCurrent] = useState(1);
  const customerState = useAppSelector(getCustomerState);
  //const [selectedId, setSelectedId] = useState('');
  const selectedId = useAppSelector(getInviteId);
  const customerList = Object.values(customerState?.data);
  const navigation = useNavigation();
  const searchList =
    customerState.searchedCustomer &&
    Object.values(customerState?.searchedCustomer);
  //const customerId = customerData?.inviteId;
  console.log(selectedId, 'selectedID');
  useEffect(() => {
    customerSearch?.length >= 3 &&
      buildSearchData({workspaceId: workspaceId, searchKey: customerSearch});
  }, [customerSearch]);

  const currentPage = () => {
    const totalCustomers = Object.keys(customerState?.data)?.length;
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

  // useEffect(() => {
  //   setSelectedId(customerId);
  // }, [customerId]);

  const buildSearchData = async payloadObj => {
    getCustomerSearchList(payloadObj);
  };

  const buildData = async payloadObj => {
    getCustomerList(payloadObj);
  };

  const handleKeyDown = e => {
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
  const onCustomerPress = async id => {
    //setSelectedId(id);
    dispatch(updateInviteId(id));

    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      workspaceId: workspaceId,
      inviteId: id,
      dates: ledgerDate,
    };

    getCustomerPartyAccount(payloadObj);

    dispatch(
      ledgerInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
        searchKey: '',
      }),
    );
    dispatch(
      invoiceInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      }),
    );
    dispatch(
      paymentInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      }),
    );

    navigation.reset({
      //@ts-ignore
      routes: [{name: 'zonoCustomers'}],
    });
    //@ts-ignore
    navigation.navigate('profile');
  };
  const handleLoadMore = () => {
    if (customerList?.length < totalRecords) {
      setPageNumberCurrent(pageNumberCurrent + 1);
    }
  };

  const renderCustomers = ({item, index}) => {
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
      <>
        <View style={styles.inputView}>
          <TextInput
            style={styles.textINputWithCustomer}
            onChangeText={setCustomerSearch}
            value={customerSearch}
            placeholder={'Search Customer'}
            placeholderTextColor="#9295a5"
            onKeyPress={handleKeyDown}
          />
          {!customerSearch ? (
            <TouchableOpacity
              onPress={() => handleKeyDown}
              style={styles.searchButton}>
              <img src={searchIcon} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                setCustomerSearch('');
              }}
              style={styles.searchButton}>
              <img src={closeIcon} />
            </TouchableOpacity>
          )}
        </View>
      </>
    );
  };
  return (
    <>
      <View style={styles.customersList}>
        {
          <>
            <View
              style={{
                height: 65,
                alignItems: 'center',
              }}>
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
    </>
  );
};

const styles = EStyleSheet.create({
  customersList: {
    flex: 1,
    backgroundColor: '#21222B',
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
    borderWidth: 2,
    borderColor: '#34353E',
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
    color: Colors.zonoWhite,
    justifyContent: 'center',
    height: '35px',
    width: '100%',
    padding: 10,
  },
});

const mapStateToProps = state => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    getCustomers: customerOperations.getCustomerState(state),
    workspaceId,
  };
};

const mapDispatchToProps = {
  getCustomerList: customerOperations.getCustomerList,
  getCustomerSearchList: customerOperations.getCustomerSearchList,
  getCustomerPartyAccount: customerOperations.getCustomerPartyAccount,
};
export default connect(mapStateToProps, mapDispatchToProps)(CustomersList);

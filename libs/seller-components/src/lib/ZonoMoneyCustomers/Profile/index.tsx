import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Colors } from '../colors';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs/CustomerTabs';
import ZonoMoneyHeader from '../../ZonoMoney/ZonoMoneyHeader';
import { connect } from 'react-redux';
import CompanyDetails from './CompanyDetails';
import CheckInDetails from './CheckInDetails';
import MessagesHistory from './MessagesHistory';
import Details from '../CustomerDetails/Details';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Header from '../Header';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { customerOperations } from '../../../State/Ducks/Customers';
import { getCustomerState } from '../../../State/Ducks/Customers/customersSlice';

const Profile = (props) => {
  const customerData = useAppSelector(getCustomerState);
  const id = customerData?.inviteId;
  const customer = customerData?.data[id];

  return (
    <View style={styles.profileContainer}>
      <View style={styles.header}>
        <Header screenName={'profile'} />
      </View>
      <View style={styles.customerDetails}>
        <View style={styles.customerListStyle}>
          <CustomersListView />
        </View>
        {customerData?.customerUpdateState === 'LOADING' ? (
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
          <View style={styles.detailsStyle}>
            <Details />
            <View
              style={{
                width: '100%',
                overflow: 'hidden',
                height: '82%',
              }}>
              <View style={styles.header}>
                <CustomerTabs />
              </View>
              <View style={styles.horizontalLine} />
              <View style={styles.detailsContainer}>
                <View style={styles.addressSection}>
                  <CompanyDetails customer={customer} />
                </View>

                <View style={styles.detailsSection}>
                  <CheckInDetails />
                  <View style={styles.lineBreak} />
                  <MessagesHistory />
                </View>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  profileContainer: {
    width: '100%',
    overflow: 'auto',
    height: '100%',
  },
  customerDetails: {
    width: '100%',
    height: '91.25%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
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
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '88%',
    padding: 20,
    backgroundColor: Colors.zonoPrimaryDark,
    borderRadius: 6,
  },
  addressSection: {
    display: 'flex',
    flexDirection: 'column',
    width: '50%',
    padding: 20,
    height: '100%',
  },
  detailsSection: {
    display: 'flex',
    flexDirection: 'column',
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1A1B23',
    borderRadius: 6,
    height: '100%',
    width: '50%',
  },
  button: {
    width: '160rem',
    height: '40rem',
    borderRadius: '6px',
    fontFamily: 'Fira Sans',
    fontSize: '16rem',
    fontWeight: 600,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '20rem',
  },
  buttonText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  horizontalLine: {
    height: 2,
    backgroundColor: '#292933',
    marginBottom: 20,
  },
  lineBreak: {
    height: 2,
    width: '100%',
    backgroundColor: '#292933',
  },
});

const mapStateToProps = (state) => {
  return {
    getCustomers: customerOperations.getCustomerState(state),
  };
};

const mapDispatchToProps = {};
export default connect(mapStateToProps, mapDispatchToProps)(Profile);

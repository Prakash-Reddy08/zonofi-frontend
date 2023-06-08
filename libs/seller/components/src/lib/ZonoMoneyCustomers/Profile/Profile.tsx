import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs';
import CompanyDetails from './CompanyDetails';
import CheckInDetails from './CheckInDetails';
import { MessagesHistory } from './MessagesHistory';
import Details from '../CustomerDetails/Details';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Header from '../Header';
import { getCustomerState, useAppSelector } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const Profile = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const customerData = useAppSelector(getCustomerState);

  return (
    <View style={styles.profileContainer}>
      <View style={[styles.header, { borderRadius: 8, margin: 10 }]}>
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
              }}
            >
              <View style={styles.header}>
                <CustomerTabs />
              </View>
              <View
                style={[
                  styles.horizontalLine,
                  { backgroundColor: theme.input.border },
                ]}
              />
              <View
                style={[
                  styles.detailsContainer,
                  { backgroundColor: theme.dropDown.background },
                ]}
              >
                <View style={styles.addressSection}>
                  <CompanyDetails />
                </View>

                <View
                  style={[
                    styles.detailsSection,
                    { backgroundColor: theme.principalCard.background },
                  ]}
                >
                  <CheckInDetails />
                  <View style={[styles.lineBreak,{backgroundColor: theme.input.border}]} />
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
  header: {
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    padding: 20,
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
    height: 1,
    // backgroundColor: '#292933',
    marginBottom: 20,
  },
  lineBreak: {
    height: 1,
    width: '100%',
    backgroundColor: '#292933',
  },
});

export default Profile;

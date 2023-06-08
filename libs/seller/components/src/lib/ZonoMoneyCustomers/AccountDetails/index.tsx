import React, { useContext, useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs';
import Header from '../Header';
import Details from '../CustomerDetails/Details';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../Assets';
import {
  useAppSelector,
  getInviteId,
  getCustomerState,
  useGetAccountDetailsMutation
} from '@zonofi/seller-rtk-store';

import QRCode from '../QRCode';
//todo
import { useTheme } from 'react-native-paper';
import { EmptyStateView } from '../EmptyStateView';
import { ThemeContext } from '@zonofi/shared';

const AccountDetails = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme1: any = useTheme();
  const { fonts } = theme1;
  const inviteId = useAppSelector(getInviteId);
  const customerState = useAppSelector(getCustomerState);
  const accountDetails = customerState?.customers[inviteId]?.accountDetails;
  const [fetchAccountDetails] = useGetAccountDetailsMutation()
  useEffect(() => {
    if (inviteId) {
      fetchAccountDetails({ inviteId });
    }
  }, [inviteId]);

  return (
    <View style={styles.accountContainer}>
      <View style={[styles.header, { borderRadius: 8, margin: 10 }]}>
        <Header screenName={'account'} />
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
              <CustomerTabs />
            </View>
            <View style={[styles.horizontalLine, { backgroundColor: theme.input.border }]} />
            {accountDetails ? (
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor: theme.dropDown.background,
                    paddingVertical: 30,
                    borderRadius: 4,
                  },
                ]}
              >
                <View style={styles.qrStyle}>
                  <View
                    style={[
                      styles.row,
                      {
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                      },
                    ]}
                  >
                    <Text style={[styles.HeadingStyle, { color: theme.text.primary }]}>
                      {`${accountDetails?.virtualVpaId ?? ''}  `}
                    </Text>
                    {accountDetails?.virtualVpaId && (
                      <Icon
                        type="material"
                        name="check-circle"
                        color="#00C17F"
                        size={17}
                      />
                    )}
                  </View>
                  {accountDetails?.qrCode && (
                    <QRCode code={accountDetails?.qrCode} />
                  )}
                </View>
                <View style={styles.verticleLine} />
                <View>
                  <View>
                    <Text style={[[styles.underlinecolorStyle, fonts.medium], { color: theme.text.primary }]}>
                      Bank Details
                    </Text>
                    <View style={styles.highLight} />
                  </View>
                  <View style={styles.row}>
                    <View style={styles.elementContainer}>
                      <View>
                        <Text
                          style={[
                            styles.subColorStyle,
                            { paddingRight: '10rem' },
                          ]}
                        >
                          Account Name
                        </Text>
                        <Text style={[styles.subcolorStyle, { color: theme.text.primary }]}>
                          {accountDetails?.virtualVpaId ?? ''}
                        </Text>
                      </View>
                      <View>
                        <Text
                          style={[
                            styles.subColorStyle,
                            { paddingRight: '10rem' },
                          ]}
                        >
                          Account Number
                        </Text>
                        <View style={styles.row}>
                          <Text
                            style={[
                              styles.subcolorStyle,
                              { marginRight: '0.5rem', color: theme.text.primary },
                            ]}
                          >
                            {accountDetails?.accountNumber ?? ''}
                          </Text>
                          <TouchableOpacity>
                            <img src={SVGS.CopyLink} height={14} width={11} />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                    <View style={styles.elementContainer}>
                      <View>
                        <Text style={styles.subColorStyle}>Bank Name</Text>
                        <Text style={[styles.subcolorStyle, { color: theme.text.primary }]}>
                          State Bank of India
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.subColorStyle}>IFSC code</Text>
                        <View style={styles.row}>
                          <Text
                            style={[
                              styles.subcolorStyle,
                              { marginRight: '0.5rem', color: theme.text.primary },
                            ]}
                          >
                            {accountDetails?.ifsc ?? ''}
                          </Text>
                          <TouchableOpacity>
                            <img src={SVGS.CopyLink} height={14} width={11} />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            ) : (
              <>
                <View style={{ marginTop: '6%' }}>
                  <EmptyStateView
                    link={SVGS.WarningSymbol}
                    title={
                      'A QR code and UPI account for the customer has not yet been created.'
                    }
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  accountContainer: {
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
  verticleLine: {
    height: '100%',
    width: 1,
    backgroundColor: '#292933',
    marginLeft: '5%',
    marginRight: '3%',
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
  row: { flexDirection: 'row' },
  column: {
    flexDirection: 'column',
    width: '50%',
  },
  colorStyle: {
    color: Colors.zonoWhite,
    fontSize: 16,
    textAlign: 'left',
    marginBottom: '35rem',
  },
  underlinecolorStyle: {
    fontSize: 16,
    textAlign: 'left',
  },
  subColorStyle: {
    color: '#909195',
    fontSize: 12,
    fontFamily: 'Fira Sans',
    fontWeight: 'normal',
    marginBottom: '3rem',
  },
  elementContainer: { width: '90%', flexDirection: 'column' },
  qrStyle: {
    marginLeft: '5%',
    alignContent: 'center',
    justifyContent: 'center',
  },
  subcolorStyle: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    fontWeight: 'medium',
    textAlign: 'left',
    marginBottom: '35rem',
  },
  HeadingStyle: {
    fontFamily: 'Fira Sans',
    fontSize: 16,
    fontWeight: 'medium',
    textAlign: 'center',
    lineHeight: 25,
  },
  highLight: {
    height: 2,
    backgroundColor: '#00C17F',
    width: '90rem',
    marginBottom: '30rem',
    marginTop: '2rem',
  },
});

export default AccountDetails;

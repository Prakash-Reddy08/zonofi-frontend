import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment-timezone';
import {
  getCustomerState,
  getInviteId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ThemeContext, currencyFormat } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const Details = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const customerState = useAppSelector(getCustomerState);
  const selectedId = useAppSelector(getInviteId) ?? customerState?.inviteId;
  const customer = customerState?.customers[selectedId];

  const editProfile = () => {
    navigate(`${ALL_ROUTES.ADD_CUSTOMERS.path}?id=${selectedId}`);
  };
  const address = customer?.physicalAddress
    ? JSON.parse(customer?.physicalAddress)
    : {};

  const details = (title, value) => {
    return (
      <View style={styles.detailsText}>
        <Text style={[styles.titleText, { color: theme.header.secondary }]}>
          {title}
        </Text>
        <Text style={[styles.valueText, { color: theme.text.primary }]}>
          {value}
        </Text>
      </View>
    );
  };
  return (
    <View
      style={[
        styles.customerDetails,
        { backgroundColor: theme.dropDown.background },
      ]}
    >
      <View style={styles.profileContainer}>
        <View style={styles.titleContainer}>
          <View style={styles.address}>
            <Text style={[styles.name, { color: theme.text.primary }]}>
              {customer?.companyName ?? ''}
            </Text>
            <View style={styles.locationDetails}>
              <Text style={styles.location}>
                {address?.address1 ? `${address?.address1}, ` : ''}
                {address?.address2 ? `${address?.address2}, ` : ''}
                {customer?.cityName ? `${customer?.cityName} ` : ''}
                {customer?.postalCode ? `- ${customer?.postalCode}` : ''}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={() => editProfile()} style={styles.button}>
          <Text style={[styles.buttonText, { color: theme.text.primary }]}>
            Edit
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.detailsContainer}>
        {details('Customer Code', customer?.distributorCode ?? '-')}
        <View style={styles.detailsText}>
          <Text style={[styles.titleText, { color: theme.header.secondary }]}>
            Conatct Number
          </Text>
          <View style={styles.phoneNumber}>
            <Text style={[styles.valueText, { color: theme.text.primary }]}>
              {customer?.phone?.slice(3) ?? '-'}
            </Text>
          </View>
        </View>
        {details(
          'Total Outstanding',
          currencyFormat.format(
            customer?.partyAccountBook?.outStandingBalance ?? 0
          )
        )}
        {details(
          'Last Due Invoice',
          `${currencyFormat.format(
            customer?.partyAccountBook?.dueInvoice?.invoiceAmount ?? 0
          )} on ${moment(
            customer?.partyAccountBook?.dueInvoice?.createdDate
          ).format('Do MMM')}`
        )}
        {details(
          'Last Payment Amount & Date',
          `${currencyFormat.format(
            customer?.partyAccountBook?.lastPayment?.amountPaid ?? 0
          )} on ${moment(
            customer?.partyAccountBook?.lastPayment?.createdDate
          ).format('Do MMM')}`
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  customerDetails: {
    width: '100%',
    minHeight: '130rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '1.5%',
    marginBottom: '1%',
    borderRadius: 6,
  },
  profileContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '15rem',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  customAvatar: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    marginLeft: 10,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },
  detailsText: {
    display: 'flex',
    flexDirection: 'column',
  },
  titleText: {
    fontSize: '12rem',
    lineHeight: '25rem',
    fontFamily: 'Fira Sans',
  },
  valueText: {
    fontSize: '14rem',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    opacity: 1,
    marginRight: 5,
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '70%',
  },
  name: {
    fontSize: '20rem',
    fontFamily: 'Fira Sans',
    fontWeight: 600,
    marginBottom: '4rem',
  },
  address: {
    display: 'flex',
    flexDirection: 'column',
  },
  location: {
    fontSize: '16rem',
    lineHeight: '18rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
    marginRight: 10,
  },
  locationDetails: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  mapViewText: {
    fontSize: '12rem',
    color: '#99CFF6',
    fontFamily: 'Fira Sans',
    letterSpacing: 0,
  },
  phoneNumber: {
    display: 'flex',
    flexDirection: 'row',
  },
  button: {
    width: '88rem',
    height: '28rem',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(146,149,165,0.2)',
  },
  buttonText: {
    fontSize: '12rem',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    textTransform: 'capitalize',
  },
  status: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '28rem',
    backgroundColor: '#2F4445',
    padding: 10,
    borderRadius: 4,
    marginLeft: '20rem',
  },
  statusText: {
    fontSize: '10rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    color: '#00C17F',
    letterSpacing: 1,
  },
});

export default Details;

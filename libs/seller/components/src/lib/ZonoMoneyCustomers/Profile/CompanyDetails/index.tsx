import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  getCustomerState,
  getInviteId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const CompanyDetails = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const customerState = useAppSelector(getCustomerState);
  const selectedId = useAppSelector(getInviteId) ?? customerState?.inviteId;
  const customer = customerState?.customers[selectedId];
  const address = customer?.physicalAddress
    ? JSON.parse(customer?.physicalAddress)
    : {};
  const displayDetails = (title, value) => {
    return (
      <View style={styles.dataContainer}>
        <Text style={[styles.titleStyle, { color: theme.header.secondary }]}>
          {title}
        </Text>
        <Text style={[styles.valueStyle, { color: theme.text.primary }]}>
          {value}
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.companyDetails}>
      <Text
        style={[
          styles.title,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        Company Details
      </Text>
      <View style={styles.highLight} />
      <View style={styles.detailsContainer}>
        <View style={styles.section}>
          {displayDetails('Customer Code', customer?.distributorCode ?? '-')}
          {displayDetails('Contact Person', customer?.name ?? '-')}
        </View>
        <View style={styles.section}>
          {displayDetails('Contact No.', customer?.phone ?? '-')}
          {displayDetails('PAN Number', customer?.businessPAN ?? '-')}
        </View>
        <View style={styles.section}>
          {displayDetails('GSTIN Number', customer?.gstin ?? '-')}
          {displayDetails('Company Email ID', customer?.email ?? '-')}
        </View>
        <View style={styles.section}>
          {displayDetails(
            'Address',
            `${address?.address1 ? `${address?.address1}, ` : ''}${
              address?.address2 ? `${address?.address2}, ` : ''
            }${customer?.cityName ? `${customer?.cityName}, ` : ''}${
              customer?.postalCode ? `${customer?.postalCode}` : ''
            }`
          )}
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  companyDetails: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '16rem',
    lineHeight: '19rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: '10rem',
    paddingBottom: '10rem',
  },
  section: {
    display: 'flex',
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'space-between',
  },
  dataContainer: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '30rem',
    width: '50%',
  },
  titleStyle: {
    fontSize: '12rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
    marginBottom: '3rem',
  },
  valueStyle: {
    fontSize: '14rem',
    fontFamily: 'Fira Sans',
  },
  highLight: {
    height: 2,
    backgroundColor: '#00C17F',
    width: '118rem',
  },
});

export default CompanyDetails;

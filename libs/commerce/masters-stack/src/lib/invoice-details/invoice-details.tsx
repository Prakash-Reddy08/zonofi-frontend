/* eslint-disable-next-line */
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useContext, useState } from 'react';
import { Divider } from 'react-native-paper';
import { colors, DetailsItem, ThemeContext } from '@zonofi/shared';
import { CustomerInviteResponse, InvoiceLine } from '@zonofi/seller-rtk-store';
import InvoiceDetailsSection from '../invoice-details-section/invoice-details-section';
import moment from 'moment';
import { Z_SVGS } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { Loaders } from '../invoice-details-drawer/invoice-details-drawer';

export interface InvoiceDetailsProps {
  invoiceLine: InvoiceLine | undefined;
}

export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
  invoiceLine,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  function formatDate(dateString: any) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const period = date.getHours() >= 12 ? 'PM' : 'AM';

    return `${day}/${month}/${year}, ${hours}:${minutes} ${period}`;
  }

  const data = [
    {
      heading: 'Order Details',
      value: (
        <View style={styles.column}>
          <View style={[styles.row, { justifyContent: 'flex-start' }]}>
            <DetailsItem
              heading={'Product Title'}
              value={invoiceLine?.name ?? '-'}
            />
            <DetailsItem
              heading={'CO Number'}
              value={invoiceLine?.erpOrderNumber ?? '-'}
            />
          </View>
          <View style={[styles.row]}>
            <DetailsItem
              heading={'Invoiced Quantity'}
              value={invoiceLine?.invoicedQuantity ?? '-'}
            />
            <DetailsItem
              heading={'Ordered Qty'}
              value={invoiceLine?.orderedQuantity ?? '-'}
            />
          </View>
          <View style={[styles.row]}>
            <DetailsItem
              heading={'Ordered Date'}
              value={
                invoiceLine?.orderedDate
                  ? moment(invoiceLine?.orderedDate).format('Do MMM, YYYY')
                  : '-'
              }
            />
          </View>
        </View>
      ),
      divider: true,
    },

    {
      heading: 'Pricing & Tax',
      value: (
        <View style={styles.column}>
          <View style={styles.row}>
            <DetailsItem heading={'PTS'} value={invoiceLine?.PTS ?? '-'} />
            <DetailsItem heading={'PTR'} value={invoiceLine?.PTR ?? '-'} />
            <DetailsItem heading={'MRP'} value={invoiceLine?.MRP ?? '-'} />
          </View>
          <View style={[styles.row, { justifyContent: 'flex-start' }]}>
            <View style={{ width: '33.3%' }}>
              <DetailsItem
                heading={'Scheme Savings'}
                value={invoiceLine?.lineDiscount ?? '-'}
              />
            </View>
            <DetailsItem
              heading={'Tax Amount'}
              value={invoiceLine?.taxApplied ?? '-'}
            />
          </View>
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView style={styles.container}>
      {data.map((item) => (
        <InvoiceDetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '85vh',
    paddingTop: '20px',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  column: {
    flexDirection: 'column',
  },
  width: {
    width: '50%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
  border: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
    flexDirection: 'column',
    height: 'auto',
    width: '100%',
  },
  icon: {},
});
export default InvoiceDetails;

/* eslint-disable-next-line */
import { View, ScrollView } from 'react-native';
import React from 'react';
import { colors, DetailsItem, Environment } from '@zonofi/shared';
import { InvoiceLine } from '@zonofi/seller-rtk-store';
import InvoiceDetailsSection from '../invoice-details-section/invoice-details-section';
import moment from 'moment';

export interface InvoiceDetailsProps {
  invoiceLine: InvoiceLine | undefined;
}

export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
  invoiceLine,
}) => {
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const data = [
    {
      heading: 'Order Details',
      value: (
        <View style={styles.column}>
          <View style={[styles.row, { justifyContent: 'flex-start' }]}>
            <DetailsItem
              heading={'Product Title'}
              value={(invoiceLine?.productTitle || invoiceLine?.name) ?? '-'}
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
            <DetailsItem
              heading={isPharmConnect ? 'PTS' : 'Buying Price'}
              value={invoiceLine?.listPrice ?? '-'}
            />
            <DetailsItem
              heading={isPharmConnect ? 'PTR' : 'Selling Price'}
              value={invoiceLine?.InvoicePTR ?? '-'}
            />
            <DetailsItem
              heading={'MRP'}
              value={invoiceLine?.InvoiceMRP ?? '-'}
            />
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
import { getConfigValue } from '@zonofi/common';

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

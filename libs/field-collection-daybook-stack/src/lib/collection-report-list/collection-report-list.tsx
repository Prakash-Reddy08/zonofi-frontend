import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { ItemCollectionReportList } from '../item-collection-report-list/item-collection-report-list';

interface CollectionReportList {}
export const CollectionReportList: React.FC<CollectionReportList> = ({}) => {
  const [isLoading, setisLoading] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => {
      setisLoading(false);
    }, 300);
  }, []);

  const INVOICE_LIST = [
    {
      retailerName: 'Amaresh Interiors',
      invoiceNumber: 'INV00012',
      invoiceDate: '2022-07-17T07:20:43+00:00',
      amount: 15500,
      paymentType: 'online',
    },
    {
      retailerName: 'Mahesh Agencies',
      invoiceNumber: 'INV00013',
      invoiceDate: '2022-07-20T07:20:43+00:00',
      amount: 11500,
      paymentType: 'online',
    },
    {
      retailerName: 'Ganga Stores',
      invoiceNumber: 'INV00013',
      invoiceDate: '2022-06-20T07:20:43+00:00',
      amount: 10000,
      paymentType: 'cash',
    },
    {
      retailerName: 'Rupesh Brothers',
      invoiceNumber: 'INV00015',
      invoiceDate: '2022-06-27T07:20:43+00:00',
      amount: 15000,
      paymentType: 'cash',
    },
  ];

  return isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(INVOICE_LIST) ? (
    <FlatList
      data={INVOICE_LIST}
      renderItem={({ item }) => (
        <ItemCollectionReportList
          amount={item.amount}
          date={item.invoiceDate}
          invoiceNumber={item.invoiceNumber}
          name={item.retailerName}
          type={item.paymentType}
        />
      )}
    />
  ) : (
    <View style={styles.view}>
      <Text style={styles.text}>
        {Strings.NO_AT_MOMENT.replace('X', 'Payments')}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 20,
    color: colors.white.color,
  },
  view: {
    backgroundColor: colors.charlestonGrey.color,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(5),
  },
});

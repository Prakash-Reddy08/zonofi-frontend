import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  getSelectedInvoicesItems,
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  getFormattedDate,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import moment from 'moment';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CustomerInfoCardProps {
  displayInvoices?: boolean;
  displayoutStanding?: boolean;
}

const getInvoiceDetails = (
  docNumber: string,
  amount: number,
  date?: string
) => {
  return (
    <View style={styles.invoiceInfoContainer}>
      <View>
        <Text
          style={styles.boldText16}
        >{`${Strings.INVOICE_NUMBER} • ${docNumber}`}</Text>
        <Text style={styles.regularText14}>{getFormattedDate(date)}</Text>
      </View>
      <View style={styles.paddingV}>
        <Text style={styles.boldText18}>{getFormattedAmount(amount)}</Text>
      </View>
    </View>
  );
};

export const CustomerInfoCard: React.FC<CustomerInfoCardProps> = ({
  displayInvoices = true,
  displayoutStanding,
}) => {
  const selectedInvoices = useAppSelector(getSelectedInvoicesItems);
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const formattedOutstanding = Strings.AMOUNT_RUPPES.replace(
    'X',
    customer?.outStandingBalance?.toLocaleString()
  );
  return (
    // <View>
    <View style={styles.detailsContainer}>
      <Text style={styles.regularText18}>{customer.companyName}</Text>
      <Divider style={styles.divider} />
      {displayInvoices &&
        selectedInvoices?.map((invoice) => {
          return getInvoiceDetails(
            invoice?.docNumber,
            invoice?.invoiceAmount,
            invoice?.invoiceDate
          );
        })}
      {displayoutStanding && (
        <View style={styles.outstandingContainer}>
          <View style={{ paddingRight: 100 }}>
            <Text style={styles.boldText}>{Strings.TOTAL_OUTSTANDING}</Text>
          </View>
          <View style={{ width: wp(30) }}>
            <Text style={[styles.boldText]}>{formattedOutstanding}</Text>
          </View>
        </View>
      )}
    </View>
    // </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderColor: colors.mediumAquamarine.color,
    borderWidth: 1,
    borderRadius: 10,
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.manatee.color,
    height: 1,
    marginVertical: hp(2),
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  boldText16: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: hp(2.5),
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: hp(2.5),
  },
  paddingV: { paddingVertical: hp(0.5) },
  boldText18: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  outstandingContainer: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    paddingVertical: hp(1),
    borderRadius: 4,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
});

export default CustomerInfoCard;

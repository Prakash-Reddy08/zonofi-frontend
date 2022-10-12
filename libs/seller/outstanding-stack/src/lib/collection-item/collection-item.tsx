import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/seller-utilities';
import moment from 'moment';
import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CollectionItemDetails from '../collection-item-details/collection-item-details';

/* eslint-disable-next-line */
export interface CollectionItemProps {
  customerCode: string;
  customerName: string;
  amount: number;
  date: string;
  numberOfInvoices: number;
}

export const CollectionItem: React.FC<CollectionItemProps> = ({
  customerCode,
  customerName,
  amount,
  date,
  numberOfInvoices,
}) => {
  const formattedAmount = Strings.AMOUNT_RUPPES.replace(
    'X',
    amount.toLocaleString()
  );
  const formattedDate = moment(date).format(Strings.DATE_FORMAT_SHORT);

  return (
    <View style={styles.container}>
      <View style={styles.upperSection}>
        <View>
          <Text style={styles.regularText}>{customerCode}</Text>
          <Text style={styles.boldText}>{customerName}</Text>
        </View>
        <TouchableOpacity style={styles.button}>
          <Icon
            name="forward"
            type="entypo"
            color={colors.mayaBlue.color}
            size={25}
          />
          <Text style={styles.buttonText}>{Strings.PAYMENT_LINK}</Text>
        </TouchableOpacity>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.lowerSection}>
        <CollectionItemDetails
          heading={Strings.TOTAL_AMT}
          value={formattedAmount}
        />
        <CollectionItemDetails
          heading={Strings.DUE_DATE}
          value={formattedDate}
        />
        <CollectionItemDetails
          heading={Strings.NO_OF_INVOICES}
          value={numberOfInvoices.toString()}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    paddingTop: hp(1),
    paddingBottom: hp(2),
    marginVertical: hp(0.5),
  },
  upperSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: wp(4),
    paddingRight: wp(2),
  },
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.metallicSilver.color,
    letterSpacing: 1.2,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
  button: {
    backgroundColor: colors.arsenic.tertiary,
    paddingVertical: hp(0.5),
    paddingHorizontal: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.mayaBlue.color,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hp(1),
  },
  lowerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: wp(1),
    paddingRight: wp(5),
  },
});

export default CollectionItem;

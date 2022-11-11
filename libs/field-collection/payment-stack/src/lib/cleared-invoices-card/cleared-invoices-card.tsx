import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  currencyFormat,
  FIELD_COLLECTION_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '@zonofi/field-collection-design-system';
import { Divider } from 'react-native-paper';
import {
  getAmountPaid,
  getUnpaidInvoiceItemArray,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import { FlatList } from 'react-native-gesture-handler';

/* eslint-disable-next-line */
export interface ClearedInvoicesCardProps {
  containerStyle?: StyleProp<ViewStyle>;
  navigate?: () => void;
}

// eslint-disable-next-line no-empty-pattern
export const ClearedInvoicesCard: React.FC<ClearedInvoicesCardProps> = ({
  containerStyle,
  navigate,
}) => {
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const totalAmount = useAppSelector(getAmountPaid);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.row}>
        <View>
          <Text style={styles.boldText28}>
            {currencyFormat.format(totalAmount)}
          </Text>
          <Text style={styles.lightText14}>{Strings.ENTERED_AMOUNT}</Text>
        </View>
        {navigate && (
          <View>
            <Text onPress={navigate} style={styles.edit}>
              {Strings.EDIT_AMOUNT}
            </Text>
            <Divider style={styles.editDivider} />
          </View>
        )}
      </View>
      <Divider style={styles.divider} />
      <View style={{ flex: 1 }}>
        <Text style={styles.boldText}>{Strings.CLEARED_INVOICES}</Text>
        {clearedInvoices.map((item, index) => (
          <View key={index} style={styles.invoiceRow}>
            <Text style={styles.lightText}>
              {`Invoices • ${item.docNumber}`}
            </Text>
            <Text style={styles.lightText}>
              {currencyFormat.format(item.invoiceAmount)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderRadius: 10,
    marginBottom: wp(2),
  },
  boldText28: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  lightText14: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.independence.color,
    height: 1,
    marginVertical: hp(1),
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
  invoiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
  change: {
    backgroundColor: colors.arsenic.color,
    paddingHorizontal: wp(6.5),
    paddingVertical: hp(1.3),
    borderRadius: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  edit: {
    textAlign: 'right',
    paddingTop: hp(2),
    color: colors.VeryLightAzure.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
  },
  editDivider: {
    backgroundColor: colors.VeryLightAzure.color,
    height: 1,
  },
});

export default ClearedInvoicesCard;

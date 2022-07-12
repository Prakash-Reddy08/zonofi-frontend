import { fontConfig } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { PaymentMedium, Strings } from '@zonofi/helpers';
import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { List } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ItemSummaryCardProps {
  index: number;
  array: any[];
  type: PaymentMedium;
  amount: number;
}

export const ItemSummaryCard: React.FC<ItemSummaryCardProps> = ({
  index,
  amount,
  array,
  type,
}) => {
  return (
    <List.Item
      style={[
        styles.container,
        {
          borderBottomRightRadius: index === array.length - 1 ? 10 : 0,
          borderBottomLeftRadius: index === array.length - 1 ? 10 : 0,
        },
      ]}
      title={() => (
        <Text style={styles.header}>
          {type === PaymentMedium.CASH
            ? Strings.CASH_COLLECTION
            : Strings.CHEQUES_COLLECTION}
        </Text>
      )}
      left={(props) => (
        <View style={styles.leftContainer}>
          <Icon
            name={type === PaymentMedium.CASH ? 'coins' : 'note'}
            type={
              type === PaymentMedium.CASH ? 'font-awesome5' : 'simple-line-icon'
            }
            color={colors.white.color}
            size={15}
          />
        </View>
      )}
      right={() => (
        <Text style={styles.amount}>
          {Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())}
        </Text>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.charlestonGrey.color },
  header: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
  },
  leftContainer: {
    paddingHorizontal: hp(1.2),
    paddingVertical: hp(1.2),
    marginTop: hp(1),
    backgroundColor: colors.darkJungleBlack.color,
    borderRadius: 50,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
  },
  amount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
    marginTop: hp(1.3),
  },
});

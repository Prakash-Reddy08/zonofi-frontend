import { colors, currencyFormat, fontConfig } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface DrawerListItemProps {
  name: string
  price: number
  skuCode: string
  mdmCode: string,
  upcCode: string,
}

export const DrawerListItem: React.FC<DrawerListItemProps> = ({
  name,
  price,
  skuCode,
  mdmCode,
  upcCode
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.regular14}>
          {name}
        </Text>
        <Text style={styles.regular18}>{currencyFormat.format(price)}</Text>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.section}>
        <View>
          <Text style={styles.boldText}>SKU</Text>
          <Text style={styles.regular16}>{skuCode}</Text>
        </View>
        <View>
          <Text style={styles.boldText}>MDM CODE </Text>
          <Text style={styles.regular16}>{mdmCode}</Text>
        </View>
        <View>
          <Text style={styles.boldText}>UPC CODE </Text>
          <Text style={styles.regular16}>{upcCode}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.opacity50,
    borderRadius: 6,
    marginVertical: '2%',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '2%',
    paddingHorizontal: '5%',
  },
  divider: { backgroundColor: colors.manatee.opacity20, height: 1 },
  boldText: {
    ...fontConfig.default.medium,
    fontSize: 11,
    color: colors.manatee.color,
    letterSpacing: 1.1,
  },
  regular16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
  },
  regular14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  regular18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
});

export default DrawerListItem;

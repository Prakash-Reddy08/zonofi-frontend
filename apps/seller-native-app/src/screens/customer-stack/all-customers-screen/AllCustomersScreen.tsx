import { CustomerStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { CollectionListVariants, Strings } from '@zonofi/seller-utilities';
import { CollectionList } from '@zonofi/seller-customer-stack';

export const AllCustomersScreen: React.FC<
  CustomerStackNavProps<'AllCustomersScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <Text style={styles.regularText}>{Strings.ALL_CUSTOMERS}</Text>
      <CollectionList variant={CollectionListVariants.ALL} />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
});

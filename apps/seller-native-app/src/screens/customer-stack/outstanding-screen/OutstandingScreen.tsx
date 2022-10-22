import { CustomerStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { CollectionListVariants, Strings } from '@zonofi/seller-utilities';
import { CollectionList } from '@zonofi/seller-customer-stack';

export const OutstandingScreen: React.FC<
  CustomerStackNavProps<'OutstandingScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <Text style={styles.regularText}>{Strings.TO_COLLECT}</Text>
      <CollectionList variant={CollectionListVariants.OUTSTANDING} />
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

import { CustomerSideBarStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { CollectionListVariants, Strings } from '@zonofi/seller-utilities';
import { CollectionList } from '@zonofi/seller-customer-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const OutstandingScreen: React.FC<
CustomerSideBarStackNavProps<'OutstandingScreen'>
> = ({ navigation }) => {
  const navigate = () => {
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN);
  };
  return (
    <GradientView>
      <Text style={styles.regularText}>{Strings.TO_COLLECT}</Text>
      <CollectionList
        variant={CollectionListVariants.OUTSTANDING}
        onPress={navigate}
      />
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

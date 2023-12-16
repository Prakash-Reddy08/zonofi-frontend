import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  FCButtonVariants,
  fontConfig,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { emptyState } from '../product-details-drawer/product-details-drawer';

/* eslint-disable-next-line */
export interface CreateProductHeaderProps {
  enable?: boolean;
  create?: boolean;
  isValid?: boolean;
  setProductData: (emptyState: ProductDetailsInputData) => void;
  createProduct: () => void;
  setFacetEdit: (state: boolean) => void;
}

export const CreateProductHeader: React.FC<CreateProductHeaderProps> = ({
  enable,
  create,
  isValid,
  setProductData,
  createProduct,
  setFacetEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.header}>
      <View>
        <Text
          style={[
            styles.title,
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            },
          ]}
        >
          {create ? 'Create Product' : 'Product Details'}
        </Text>
      </View>
      <View style={{ width: '22%', paddingRight: 20 }}>
        <Button
          gradientColors={
            enable ? ['#49CCA0', '#00AA70'] : ['#9295A5', '#9295A5']
          }
          variant={FCButtonVariants.GRADIENT}
          style={[styles.container]}
          text={'Save'}
          onPress={() => {
            createProduct();
            // isValid && setProductData(emptyState);
          }}
        />
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '6.5%',
    marginTop: '4%',
    marginBottom: '3%',
  },
  title: {
    // ...fontConfig.default.regular,
    fontSize: 22,
    // color: colors.white.color,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  container: { paddingVertical: 10, borderRadius: 6 },
});

export default CreateProductHeader;

import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ProductDetailsHeaderProps {
  closeDrawer: () => void;
  setFacetEdit: (state: boolean) => void;
  setSelectedFacetName: (emptyState: { name: string; id: number }) => void;
}

export const ProductDetailsHeader: React.FC<ProductDetailsHeaderProps> = ({
  closeDrawer,
  setFacetEdit,
  setSelectedFacetName,
}) => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Product Details</Text>
      </View>
      <View style={styles.rightAlign}>
        <Icon
          type={'feather'}
          name={'share-2'}
          color={colors.manatee.color}
          size={20}
        />
        <Icon
          type={'feather'}
          name={'download'}
          color={colors.manatee.color}
          size={20}
        />
        <Icon
          type={'antdesign'}
          name={'close'}
          color={colors.manatee.color}
          size={20}
          onPress={
            () => {
              closeDrawer;
              setFacetEdit(false);
              setSelectedFacetName({ name: '', id: 0 });
            }
            // () => {
            // props.closeDrawer();
            // props.setFacetEdit(false);
            // }
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '6.5%',
    marginRight: '5%',
    marginTop: '4%',
    marginBottom: '3%',
  },
  title: {
    ...fontConfig.default.regular,
    fontSize: 22,
    color: colors.white.color,
  },
  rightAlign: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '20%',
  },
});
export default ProductDetailsHeader;

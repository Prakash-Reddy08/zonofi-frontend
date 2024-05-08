import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={[styles.header, { backgroundColor: theme.drawer.header }]}>
      <View>
        <Text style={[styles.title, { color: theme.text.primary }]}>
          Product Details
        </Text>
      </View>
      {/* <View style={styles.rightAlign}> */}
      {/* <Icon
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
        /> */}
      <Icon
        type={'antdesign'}
        name={'close'}
        color={colors.manatee.color}
        size={20}
        onPress={() => {
          closeDrawer();
          setFacetEdit(false);
          setSelectedFacetName({ name: '', id: 0 });
        }}
      />
      {/* </View> */}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '4%',
    width: '100%',
    paddingLeft: '6.5%',
    paddingRight: '5%',
  },
  title: {
    fontSize: 22,
    // color: colors.white.color,
    ...fontConfig.default.regular,
  },
  rightAlign: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '20%',
    alignSelf: 'flex-end',
  },
});
export default ProductDetailsHeader;

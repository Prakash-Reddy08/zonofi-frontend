import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';
import { Text, View, StyleSheet } from 'react-native';
export interface ProductDetailsItemInfoProps {
  title: any;
  value: any;
}
export const ProductDetailsItemInfo: React.FC<ProductDetailsItemInfoProps> = ({
  title,
  value,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.header}>
      <Text
        style={[
          styles.title,
          {
            fontFamily: theme.fontConfig.medium.fontFamily,
          },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.value,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'center',
  },
  title: {
    // ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.primaryShade,
    letterSpacing: 1,
    paddingBottom: 6,
  },
  value: {
    // ...fontConfig.default.regular,
    fontSize: 14,
    // color: colors.white.color,
  },
});

export default ProductDetailsItemInfo;

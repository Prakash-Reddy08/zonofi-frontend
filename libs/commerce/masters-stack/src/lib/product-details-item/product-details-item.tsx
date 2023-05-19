import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
/* eslint-disable-next-line */
export interface ProductDetailsItemProps {
  heading: string;
  value?: string;
  list?: JSX.Element;
}

export const ProductDetailsItem: React.FC<ProductDetailsItemProps> = ({
  heading,
  value,
  list,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            fontFamily: theme.fontConfig.bold.fontFamily,
            // color: theme.text.primary,
            color: '#1D1D2266',
          },
        ]}
      >
        {heading}
      </Text>
      {value && (
        <Text
          style={[
            styles.value,
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            },
          ]}
        >
          {value}
        </Text>
      )}
      {list && <View>{list}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 25,
  },
  heading: {
    fontSize: 12,
    paddingBottom: 12,
  },
  value: {
    fontSize: 16,
  },
});
export default ProductDetailsItem;

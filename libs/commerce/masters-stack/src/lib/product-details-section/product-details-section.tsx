/* eslint-disable-next-line */
import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
export interface ProductDetailsSectionProps {
  heading: string | JSX.Element;
  divider?: boolean;
  value?: JSX.Element | JSX.Element[];
}

export const ProductDetailsSection: React.FC<ProductDetailsSectionProps> = ({
  heading,
  divider,
  value,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View>
      {typeof(heading) === 'string' ? (
        <Text
          style={[
            styles.heading,
            {
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: theme.text.primary,
            },
          ]}
        >
          {heading}
        </Text>
      ) : 
         heading 
      }

      {value}
      {divider && (
        <Divider
          style={{
            // backgroundColor: theme.highlight.divider.primary,
            backgroundColor: '#DFE0E0',
            height: 1,
            marginVertical: 16,
          }}
        />
      )}
    </View>
  );
};
import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  heading: {
    fontSize: 16,
    paddingLeft: 10,
  },
});

export default ProductDetailsSection;

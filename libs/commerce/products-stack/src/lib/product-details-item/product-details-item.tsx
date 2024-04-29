import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export interface ProductDetailsItemProps {
  number?: number;
  heading: any;
  content: any;
}
export const ProductDetailsItem: React.FC<ProductDetailsItemProps> = ({
  number,
  heading,
  content,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.header}>
      <View style={styles.heading}>
        {/* <Text style={styles.text}>{number}</Text> */}
        <Text
          style={[
            styles.text,
            { fontFamily: theme.fontConfig.bold.fontFamily },
          ]}
        >{`${number}. ${heading}`}</Text>
      </View>
      <View style={styles.content}>{content}</View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'center',
    marginTop: '3%',
  },
  text: {
    // ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.metallicSilver.primaryShade,
  },
  heading: {
    // backgroundColor: colors.cornFlower.opacity10,
    // borderRadius: 4,
    flexDirection: 'row',
    marginLeft: '6.5%',
    marginBottom: '2%',
    // marginRight: '5%',
    // paddingLeft: '2%',
    // paddingVertical: '1%',
    // marginBottom: '3%',
  },
  content: {
    marginHorizontal: '5%',
    marginLeft: '6.5%',
    marginRight: '5%',
  },
});

export default ProductDetailsItem;

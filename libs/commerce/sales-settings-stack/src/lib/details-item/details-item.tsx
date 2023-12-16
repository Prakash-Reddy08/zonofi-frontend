import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface LocationDetailItemProps {
  heading: string;
  value: string;
}

export const DetailsItem: React.FC<LocationDetailItemProps> = ({
  heading,
  value,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.regularTextGrey,
          { fontFamily: theme.fontConfig.regular.fontFamily },
        ]}
      >
        {heading}
      </Text>
      <Text
        style={[
          styles.regularTextWhite,
          {
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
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
  container: { paddingVertical: '2%' },
  regularTextGrey: {
    // ...fontConfig.default.regular,
    color: colors.manatee.color,
    fontSize: 14,
    lineHeight: 25,
  },
  regularTextWhite: {
    // ...fontConfig.default.regular,
    // color: colors.white.color,
    fontSize: 20,
    lineHeight: 24,
  },
});

export default DetailsItem;

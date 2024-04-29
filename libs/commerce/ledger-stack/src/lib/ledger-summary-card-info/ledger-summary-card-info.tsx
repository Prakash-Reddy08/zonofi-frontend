import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface LedgerSummaryCardInfoProps {
  heading: string;
  value: string | number;
  color?: string;
  bold?: boolean;
}

export const LedgerSummaryCardInfo: React.FC<LedgerSummaryCardInfoProps> = ({
  heading,
  value,
  color = colors.white.color,
  bold = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.header,
          { fontFamily: theme.fontConfig.regular.fontFamily },
        ]}
      >
        {heading}
      </Text>
      <Text
        style={[
          styles.value,
          {
            color: color,
          },
          bold
            ? { fontFamily: theme.fontConfig.semiBold.fontFamily }
            : { fontFamily: theme.fontConfig.regular.fontFamily },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    alignItems: 'center',
  },
  header: {
    color: colors.manatee.color,
    // ...fontConfig.default.regular,
    fontSize: 12,
  },
  value: { fontSize: 18 },
});

export default LedgerSummaryCardInfo;

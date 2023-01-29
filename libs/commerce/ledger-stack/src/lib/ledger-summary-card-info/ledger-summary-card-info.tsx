import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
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
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{heading}</Text>
      <Text
        style={[
          styles.value,
          {
            color: color,
          },
          bold
            ? { ...fontConfig.default.semiBold }
            : { ...fontConfig.default.regular },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  header: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  value: { fontSize: 18 },
});

export default LedgerSummaryCardInfo;

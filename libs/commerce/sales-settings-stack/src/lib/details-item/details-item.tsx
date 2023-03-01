import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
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
  return (
    <View style={styles.container}>
      <Text style={styles.regularTextGrey}>{heading}</Text>
      <Text style={styles.regularTextWhite}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: '2%' },
  regularTextGrey: {
    ...fontConfig.default.regular,
    color: colors.manatee.color,
    fontSize: 14,
    lineHeight: 25,
  },
  regularTextWhite: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 20,
    lineHeight: 24,
  },
});

export default DetailsItem;

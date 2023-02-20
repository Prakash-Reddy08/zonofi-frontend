import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface LocationDetailItemProps {
  heading: string;
  value: string;
}

export const LocationDetailItem: React.FC<LocationDetailItemProps> = ({
  heading,
  value,
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.textStyle, styles.regularText]}>{heading}</Text>
      <Text style={[styles.textStyle, styles.boldText]}>
        {value.toLocaleUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: '1%' },
  textStyle: { fontSize: 16, paddingVertical: 5 },
  regularText: { ...fontConfig.default.regular, color: colors.manatee.color },
  boldText: { ...fontConfig.default.semiBold, color: colors.white.color },
});

export default LocationDetailItem;

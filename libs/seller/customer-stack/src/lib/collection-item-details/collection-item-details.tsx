import { colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CollectionItemDetailsProps {
  heading: string;
  value: string;
}

export const CollectionItemDetails: React.FC<CollectionItemDetailsProps> = ({
  heading,
  value,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.regularText}>{heading}</Text>
      <Text style={styles.boldText}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: wp(3) },
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.color,
    letterSpacing: 1,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
});

export default CollectionItemDetails;

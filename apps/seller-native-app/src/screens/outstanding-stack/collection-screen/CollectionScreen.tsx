import { OutstandingStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/seller-utilities';
import { CollectionList } from '@zonofi/seller-outstanding-stack';

export const CollectionScreen: React.FC<
  OutstandingStackNavProps<'CollectionScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <Text style={styles.regularText}>{Strings.TO_COLLECT}</Text>
      <CollectionList />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
});

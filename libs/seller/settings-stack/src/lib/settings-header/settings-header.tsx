import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Header } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface SettingsHeaderProps {}

export const SettingsHeader: React.FC<SettingsHeaderProps> = () => {
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <Text style={styles.boldText}>{Strings.PROFILE}</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 24,
    color: colors.white.color,
  },
});
export default SettingsHeader;

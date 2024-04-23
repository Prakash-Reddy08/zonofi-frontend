import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Header, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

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

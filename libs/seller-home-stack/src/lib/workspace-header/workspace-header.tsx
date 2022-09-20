/* eslint-disable-next-line */
import { Strings } from '@zonofi/helpers';
import { colors } from '@zonofi/seller-app-design-system';
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
export interface WorkspaceHeaderProps {}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.company}>{Strings.WIPRO}</Text>
      <Text style={styles.change} onPress={() => {}}>
        {Strings.CHANGE.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between' },
  company: {
    color: colors.white.color,
    fontSize: 18,
  },
  change: {
    lineHeight: 28,
    color: colors.PearlAqua.color,
    fontSize: 14,
  },
});

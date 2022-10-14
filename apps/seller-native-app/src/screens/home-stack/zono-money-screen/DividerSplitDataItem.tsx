import { fontConfig, colors } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from './responsive-dimensions-viewport';

interface DividerSplitDataItemProps {
  primaryHeader: string;
  primaryContent: string;
  secondaryHeader: string;
  secondaryContent: string;
  dividerColor: string;
}
export const DividerSplitDataItem: React.FC<DividerSplitDataItemProps> = ({
  dividerColor,
  primaryContent,
  primaryHeader,
  secondaryContent,
  secondaryHeader,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.paddingV}>
        <Text style={styles.header}>{primaryHeader}</Text>
        <Text style={styles.content} numberOfLines={1} ellipsizeMode="tail">
          {primaryContent}
        </Text>
      </View>
      <Divider
        style={[styles.verticalDivider, { backgroundColor: dividerColor }]}
      />
      <View style={styles.paddingV}>
        <Text style={styles.header}>{secondaryHeader}</Text>
        <Text style={styles.content} numberOfLines={1} ellipsizeMode="tail">
          {secondaryContent}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  content: {
    ...fontConfig.default.semiBold,
    fontSize: 18,
    color: colors.white.color,
    flexShrink: 1,
    marginHorizontal: wvp(12),
  },
  paddingV: {
    paddingVertical: hvp(15),
    alignItems: 'center',
    flex: 1,
  },
  verticalDivider: {
    width: 0.4,
    height: hvp(30),
  },
});

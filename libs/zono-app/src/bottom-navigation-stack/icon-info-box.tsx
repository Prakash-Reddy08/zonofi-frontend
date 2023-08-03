import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface IconInfoBoxProps {
  headerText: string;
  subText: string;
  subTextColor: string;
  Icon: React.ReactNode;
}

export const IconInfoBox: React.FC<IconInfoBoxProps> = ({
  headerText,
  Icon,
  subText,
  subTextColor,
}) => {
  return (
    <View style={[globalStyles.flexColumn, styles.container]}>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB18]}
      >
        <Text
          style={[styles.header, { color: colors['lightTheme'].textSecondary }]}
          ellipsizeMode="tail"
          numberOfLines={2}
        >
          {headerText}
        </Text>
        {Icon}
      </View>
      <Text
        style={[
          styles.subText,
          {
            color: subTextColor,
          },
        ]}
      >
        {subText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginLeft: 10,
  },
  header: {
    fontSize: 14,
    lineHeight: 18,
    ...fonts.poppinsMedium,
    marginRight: 40,
    flexWrap: 'wrap',
    flexShrink: 1,
    maxWidth: '40%',
  },
  subText: { ...fonts.poppinsBold, fontSize: 24 },
});

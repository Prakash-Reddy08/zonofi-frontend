import { isIos } from '@zonofi/common';
import { colors, globalStyles } from '../../../styles';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

interface Props {
  tagName: string;
}

export const OrderTagChip: React.FC<Props> = ({ tagName }) => {
  return (
    <View
      style={[
        styles.container,
        globalStyles.borderWidth1,
        globalStyles.borderRightRd16,
        globalStyles.alCentJcCenter,
        {
          borderColor: colors['lightTheme'].pineGreen,
          height: 18,
        },
      ]}
    >
      <LeftTail position="top" />
      <LeftTail position="bottom" />
      <Text
        style={[
          styles.textBox,
          globalStyles.ttHovesMedium10,
          globalStyles.pH10,
          globalStyles.pL16,
        ]}
      >
        {tagName}
      </Text>
    </View>
  );
};

const LeftTail = ({ position }: { position: string }) => {
  return (
    <View
      style={[
        position === 'top' ? styles.leftTailTop : styles.leftTailBottom,
        styles.leftTail,
        globalStyles.pH12,
        globalStyles.pV8,
        globalStyles.borderWidth1,
        globalStyles.posAbsolute,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  leftTail: {
    borderColor: colors['lightTheme'].pineGreen,
  },
  leftTailTop: {
    bottom: isIos() ? 14 : 14.5,
    left: 0,
    borderBottomWidth: 0,
    transform: [{ rotate: '-45deg' }],
  },
  leftTailBottom: {
    top: isIos() ? 14 : 14.5,
    left: 0,
    borderTopWidth: 0,
    transform: [{ rotate: '45deg' }],
  },
  textBox: {
    borderLeftWidth: -0.6,
    color: colors['lightTheme'].disabledGrey,
    borderColor: colors['lightTheme'].pineGreen,
    borderLeftColor: colors['lightTheme'].white,
  },
});

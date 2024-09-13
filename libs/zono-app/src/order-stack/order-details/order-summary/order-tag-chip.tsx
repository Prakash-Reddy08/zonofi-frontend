import { colors, globalStyles } from '../../../styles';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  tagName: string;
}

export const OrderTagChip: React.FC<Props> = ({ tagName }) => {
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

  return (
    <View style={[globalStyles.borderR45, styles.container]}>
      <LeftTail position="top" />
      <LeftTail position="bottom" />
      <Text
        style={[
          styles.textBox,
          globalStyles.ttHovesMedium10,
          globalStyles.borderWidth1,
          globalStyles.borderR45,
          globalStyles.pH12,
          globalStyles.pV2,
          globalStyles.pL16,
        ]}
      >
        {tagName}
      </Text>
    </View>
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
    top: -14,
    borderBottomWidth: 0,
    transform: [{ rotate: '-45deg' }],
  },
  leftTailBottom: {
    top: 16,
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

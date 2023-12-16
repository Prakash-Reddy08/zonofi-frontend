import React from 'react';
import { colors } from '@zonofi/shared';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface FloatingNavProps {
  onPress: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.innerCircle} onPress={onPress}>
        <Icon type="feather" name="plus" color={colors.white.color} size={40} />
      </TouchableOpacity>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.venetianRed.color,
    alignSelf: 'flex-end',
    bottom: 25,
    right: 25,
  },
});

export default FloatingNav;

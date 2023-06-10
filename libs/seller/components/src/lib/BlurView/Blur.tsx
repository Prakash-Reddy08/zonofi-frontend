import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

export default (props) => {
  const newTheme = useContext(ThemeContext)
  const {theme} = newTheme
  return <View style={[styles.blur,{backgroundColor:theme?.opacity1?.primary}]} />;
};

const styles = EStyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
  },
});

import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Events } from '../Events';

export default () => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradient}
    >
      {/* <Events timelineView={'month'} /> */}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    height: '100%',
  },
});

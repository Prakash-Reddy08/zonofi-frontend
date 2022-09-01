import React from 'react';
import { Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Reports from '../../../Features/Reports';

const ReportsLayout = () => {
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        flexDirection: 'row',
      }}>
      <Reports />
    </LinearGradient>
  );
};

export default ReportsLayout;

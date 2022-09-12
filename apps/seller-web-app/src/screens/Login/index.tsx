import React, { useState, useCallback, useEffect } from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from 'react-native-paper';
import { LoginContainer } from '@zonofi/seller-components';

export const LoginLayout = () => {
  const theme = useTheme();
  console.log(theme);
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
      end={{ y: 0.0, x: 1.0 }}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={styles.loginStyles}>
        <LoginContainer />
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  loginStyles: {
    width: '547rem',
    height: '560rem',
    backgroundColor: '#21222b',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '22rem',
  },
});

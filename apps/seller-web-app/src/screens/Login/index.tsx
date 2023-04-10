import React from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { LoginContainer } from '@zonofi/seller-components';

export const LoginLayout = () => {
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

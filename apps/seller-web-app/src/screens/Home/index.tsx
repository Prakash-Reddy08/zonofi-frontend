import React, { useEffect } from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Home } from '@zonofi/seller-components';
import { store as rtkStore } from '@zonofi/seller-rtk-store';
import { useRtkStoreSelector } from '@zonofi/shared';

export const HomeLayout = () => {
  const { width, height } = Dimensions.get('window');
  const storeState = useRtkStoreSelector((state) => state);
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  console.log(rtkStore.getState(), storeState, 'POPI13');
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        flexDirection: 'row',
      }}
    >
      <Home />
    </LinearGradient>
  );
};

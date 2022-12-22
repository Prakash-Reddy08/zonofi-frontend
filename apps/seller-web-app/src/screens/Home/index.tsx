import React, { useEffect } from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Home } from '@zonofi/seller-components';
import { getChannelById, store as rtkStore } from '@zonofi/seller-rtk-store';
import { useRtkStoreSelector } from '@zonofi/shared';

export const HomeLayout = () => {
  const { width, height } = Dimensions.get('window');
  const storeState = useRtkStoreSelector((state) => state);
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  //@ts-ignore
  console.log(
    rtkStore.getState(),
    storeState,
    //@ts-ignore
    storeState.channelsData.channels.entities,
    rtkStore.getState().channelsData.channels.entities[
      'b4ee7b2c-dce7-4131-8ccb-f02599152ceb'
    ],
    'POPI13'
  );

  React.useEffect(() => {
    //@ts-ignore
    const channelEntities =
      rtkStore.getState().channelsData.channels.entities[
        'b4ee7b2c-dce7-4131-8ccb-f02599152ceb'
      ];
    console.log(channelEntities);
  }, [rtkStore]);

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

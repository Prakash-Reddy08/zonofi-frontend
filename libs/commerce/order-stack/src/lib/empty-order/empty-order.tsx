import React from 'react';
import { View } from 'react-native';
import AddOrder from './add-order';
import EmptyScreenHeader from './header';

export const EmptyOrder = (props: any) => {
  return (
    <>
      <View
        style={{
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: '#21222b',
        }}
      >
        <EmptyScreenHeader />
      </View>
      <AddOrder />
    </>
  );
};

export default EmptyOrder;

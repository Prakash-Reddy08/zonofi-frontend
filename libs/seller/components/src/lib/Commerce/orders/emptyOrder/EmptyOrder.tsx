import React, { useState } from 'react';
import { View } from 'react-native';
import AddOrder from './AddOrder';
import EmptyScreenHeader from './header';

const EmptyOrder = (props: any) => {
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

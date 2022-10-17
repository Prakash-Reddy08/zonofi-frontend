import React from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { InviteCustomersContainer } from '@zonofi/seller-components';

export const InviteCustomerListLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <InviteCustomersContainer
        {...props}
        containerStyle={{ width: 560, alignSelf: 'center' }}
      />
    </LinearGradient>
  );
};

import React from 'react';
import { Text, View } from 'react-native';
import { UserDetails } from '@zonofi/seller-components';

export const UserDetailsLayout = () => {
  return (
    <View style={{ flex: 1 }}>
      <UserDetails />
    </View>
  );
};

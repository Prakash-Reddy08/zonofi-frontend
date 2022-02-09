import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const VendorHomeScreen: React.FC<
  VendorStackNavProps<'VendorHomeScreen'>
> = ({ navigation }) => {
  return (
    <View
      style={{
        flex: 1,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TouchableOpacity onPress={() => {}}>
        <Text>VendorHomeScreen</Text>
      </TouchableOpacity>
    </View>
  );
};

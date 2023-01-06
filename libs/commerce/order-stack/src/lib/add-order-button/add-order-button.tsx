import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@zonofi/shared';
import { OSVGS } from '../svg';

interface AddOrderButtonProps {
  navigate: () => void;
}
export const AddOrderButton: React.FC<AddOrderButtonProps> = ({ navigate }) => {
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: '85vh',   
        zIndex:-1 
      }}
    >
      <img
        src={OSVGS.cartIcon}
        alt=""
        style={{
          width: 110,
          height: 57,
        }}
      />
      <Text
        style={{
          color: '#9295A5',
          opacity: 1,
          fontSize: 20,
          marginTop: 5,
        }}
      >
        Add items to create orders
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: '#5BBE84',
          width: 184,
          height: 34,
          borderRadius: 4,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 25,
          flexDirection: 'row',
        }}
        onPress={navigate}
      >
        <Text style={[{ color: colors.white.color, paddingLeft: 8 }]}>ADD</Text>
      </TouchableOpacity>
    </View>
  );
};

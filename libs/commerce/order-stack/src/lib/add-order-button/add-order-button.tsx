import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@zonofi/shared';
import { SVGS } from '../../../../Assets';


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
        zIndex: -1
      }}
    >
      <img
        src={SVGS.cartIcon}
        alt=""
        style={{
          width: 110,
          height: 57,
        }}
      />
      <Text
        style={{
          color: colors.manatee.color,
          opacity: 1,
          fontSize: 20,
          marginTop: 5,
        }}
      >
        Add items to create orders
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: colors.emerald.color,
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

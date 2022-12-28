import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { OSVGS } from '../common/svg';

const AddOrder = (props: any) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: '40rem',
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
      >
        <Text
          style={[
            fonts.semiBold,
            fontSize.p0,
            { color: colors.white, paddingLeft: 8 },
          ]}
        >
          ADD
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddOrder;

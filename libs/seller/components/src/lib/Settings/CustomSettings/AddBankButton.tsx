import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
//todo
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';

interface AddBankButtonProps {}

export const AddBankButton: React.FC<AddBankButtonProps> = () => {
  return (
    <LinearGradient
      colors={['#50C9FF', '#007AB2']}
      style={{
        width: 148,
        height: 33,
        borderRadius: 6,
        justifyContent: 'center',
      }}
    >
      <Button
        uppercase={false}
        onPress={() => {}}
        style={{
          width: 148,
          height: 33,
          borderRadius: 6,
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontFamily: 'Fira Sans, SemiBold',
            color: '#FFFFFF',
          }}
        >
          Add Bank Account
        </Text>
      </Button>
    </LinearGradient>
  );
};

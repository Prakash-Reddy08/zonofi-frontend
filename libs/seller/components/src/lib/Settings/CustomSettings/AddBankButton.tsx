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
      colors={['#4481B4', '#22415A']}
      style={styles.gradientContainer}
    >
      <Button
        uppercase={false}
        onPress={() => {}}
        style={styles.buttonContainer}
      >
        <Text style={styles.text}>Add Bank Account</Text>
      </Button>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    height: 33,
    borderRadius: 6,
    justifyContent: 'center',
  },
  buttonContainer: {
    height: 33,
    borderRadius: 6,
    justifyContent: 'center',
  },
  text: {
    fontSize: 12,
    fontFamily: 'Fira Sans, SemiBold',
    color: '#FFFFFF',
  },
});

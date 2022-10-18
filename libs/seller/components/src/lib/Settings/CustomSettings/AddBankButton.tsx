import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
//todo
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';

interface AddBankButtonProps {
  showModal: boolean;
  setShowModal: (state: boolean) => void;
}

export const AddBankButton: React.FC<AddBankButtonProps> = ({
  showModal,
  setShowModal,
}) => {
  return (
    <LinearGradient
      colors={['#50C9FF', '#007AB2']}
      style={styles.gradientContainer}
    >
      <Button
        uppercase={false}
        onPress={() => {
          setShowModal(!showModal);
        }}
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

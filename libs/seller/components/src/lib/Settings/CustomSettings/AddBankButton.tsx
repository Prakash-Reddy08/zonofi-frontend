import React from 'react';
import { Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';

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

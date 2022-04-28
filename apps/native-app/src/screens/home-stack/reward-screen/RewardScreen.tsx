import React from 'react';
import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { InputForm, LinearBackgroundWrapper } from '@zonofi/design-system';
import { Rewards } from '@zonofi/reward-stack';
import { bankAccountNumberValidate, bankIFSCValidate, InputKeyboardType, Inputs, Strings, valueRequired } from '@zonofi/helpers';

enum InputFormKeys {
  BANK_ACCOUNT = 'bank-account',
  RE_ENTER_BANK_ACCOUNT = 're-enter-bank-account',
  IFSC = 'ifsc'
}

export const RewardScreen: React.FC<HomeStackNavProps<'RewardScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <Rewards /> 
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});

import { BankAccountLinkageStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/zono-money-helpers';
import { AccountOptionForm } from '@zonofi/zono-money-bank-stack';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const AddBankDetailsScreen: React.FC<
  BankAccountLinkageStackNavProps<'AddBankDetailsScreen'>
> = ({ navigation }) => {
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
      >
        <AccountOptionForm
          selectedOption={null}
          navigateToBankUPISuccessScreen={() => void {}}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

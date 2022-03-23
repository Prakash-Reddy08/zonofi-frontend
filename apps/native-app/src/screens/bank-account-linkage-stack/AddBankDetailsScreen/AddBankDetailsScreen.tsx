import { BankAccountLinkageStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AccountOptionForm } from '@zonofi/bank-stack';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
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

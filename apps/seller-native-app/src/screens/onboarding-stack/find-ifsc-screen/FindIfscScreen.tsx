import React from 'react';
import { DropDownInput, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';

export const FindIfscScreen: React.FC<
  OnboardingStackNavProps<'FindIfscScreen'>
> = ({ navigation, route }) => {
  const bankList = [
    { mainText: 'HDFC Bank', id: '1' },
    { mainText: 'Axis Bank', id: '2' },
    { mainText: 'Bank Of India', id: '3' },
    { mainText: 'Bank of Maharashtra', id: '4' },
    { mainText: 'AU Small Finance Bank', id: '5' },
  ];
  return (
    <GradientView>
      <DropDownInput label={'Bank Name'} optionList={bankList} />
    </GradientView>
  );
};

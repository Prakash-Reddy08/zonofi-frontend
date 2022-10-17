import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { AccountOptionForm } from '@zonofi/zono-money-bank-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/zono-money-helpers';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankDetailsProps {}

export const AddBankDetailsScreen: React.FC<AddBankDetailsProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const selectedOption = searchParams.get('selectedOption');
  const navigate = useNavigate();
  const navigateToBankUPISuccessScreen = () => {
    navigate(WEBROUTES.ADD_BANK_DETAILS_RESPONSE_SCREEN);
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={{ alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        <AccountOptionForm
          selectedOption={selectedOption}
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { AccountOptionForm } from '@zonofi/bank-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/helpers';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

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
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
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

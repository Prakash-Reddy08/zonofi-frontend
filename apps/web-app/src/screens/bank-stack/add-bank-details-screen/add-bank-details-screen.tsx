import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';

import { colors } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import { AccountOptionForm } from '@zonofi/bank-stack';

import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/helpers';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankDetailsProps {}

export const AddBankDetailsScreen: React.FC<AddBankDetailsProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const selectedOption  = searchParams.get('selectedOption');
  const navigate = useNavigate();
  const navigateToBankUPISuccessScreen = () => {
    navigate(WEBROUTES.ADD_BANK_DETAILS_RESPONSE_SCREEN);
  };

  return (
    <ScrollView>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', minHeight: hp(100) }}
      >
        <AccountOptionForm selectedOption={selectedOption} navigateToBankUPISuccessScreen={ navigateToBankUPISuccessScreen} />
      </LinearGradient>
    </ScrollView>
  );
};

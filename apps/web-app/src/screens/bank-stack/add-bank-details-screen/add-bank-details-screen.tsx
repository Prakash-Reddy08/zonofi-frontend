import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';

import { BackButton, colors, Header } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import { AccountOptionForm } from '@zonofi/bank-stack';

import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useSearchParams } from 'react-router-dom';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankDetailsProps {}

export const AddBankDetailsScreen: React.FC<AddBankDetailsProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const selectedOption = searchParams.get('selectedOption');

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', minHeight: hp(100) }}
    >
      <Header headerLeft={<BackButton />} />
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
      >
        <AccountOptionForm selectedOption={selectedOption} />
      </ScrollView>
    </LinearGradient>
  );
};

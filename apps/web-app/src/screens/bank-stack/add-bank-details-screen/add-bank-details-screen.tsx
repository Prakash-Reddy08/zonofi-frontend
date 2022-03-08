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

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankDetailsProps {}

export const AddBankDetailsScreen: React.FC<AddBankDetailsProps> = () => {
  const { width } = useWindowDimensions();

  return (
    <ScrollView contentContainerStyle={{ height: hp(100) }}>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', minHeight: hp(100) }}
      >
        <AccountOptionForm />
      </LinearGradient>
    </ScrollView>
  );
};

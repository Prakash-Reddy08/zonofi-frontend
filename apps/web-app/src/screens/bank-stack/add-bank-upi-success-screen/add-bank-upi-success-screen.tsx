import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import { RedeemNowCard } from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';
import { WEBROUTES } from '@zonofi/helpers';
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankUPISuccessScreenProps {}

export const AddBankUPISuccessScreen: React.FC<
  AddBankUPISuccessScreenProps
> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const navigateToOfferScreen = () => {
    navigate(WEBROUTES.OFFERS);
  };
  const navigateToVendorScreen = () => {
    navigate(WEBROUTES.VENDOR_SCREEN);
  };
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddBankUPISuccessCard />
        <RedeemNowCard
          triggerNavigation={() => {
            navigateToOfferScreen();
          }}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});

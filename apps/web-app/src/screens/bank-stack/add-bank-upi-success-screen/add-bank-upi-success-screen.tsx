import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  LinearBackgroundWrapper

} from '@zonofi/design-system';
import { RedeemNowCard, TripCard } from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';
import {WEBROUTES } from '@zonofi/helpers';
import {
  VacationCard
} from '@zonofi/payment-stack';
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankUPISuccessScreenProps {}

export const AddBankUPISuccessScreen: React.FC<
  AddBankUPISuccessScreenProps
> = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const navigateToOfferScreen = () => {
    navigate(WEBROUTES.OFFERS);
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

        <VacationCard/>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});

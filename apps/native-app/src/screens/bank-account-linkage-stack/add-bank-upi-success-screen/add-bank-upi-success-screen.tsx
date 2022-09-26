import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { RedeemNowCard, TripCard } from '@zonofi/zono-money-payment-stack';
import { AddBankUPISuccessCard } from '@zonofi/zono-money-bank-stack';
import { ROUTES } from '@zonofi/zono-money-helpers';
import { BankAccountLinkageStackNavProps } from '../../../navigation/stack-param-list';
// eslint-disable-next-line @typescript-eslint/no-empty-interface

export const AddBankUpiSuccessScreen: React.FC<
  BankAccountLinkageStackNavProps<'AddBankUpiSuccessScreen'>
> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.HOMESTACK, { screen: ROUTES.HOME_SCREEN });
  };
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddBankUPISuccessCard />
        {/* <DownloadCard /> */}
        <RedeemNowCard triggerNavigation={navigateToHomeScreen} />
        <TripCard />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});

import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  Button,
  ButtonVariants,
  colors,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import { RedeemNowCard, TripCard } from '@zonofi/payment-stack';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { BankAccountLinkageStackNavProps, HomeStackNavProps } from 'apps/native-app/src/navigation/stack-param-list';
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
        <RedeemNowCard triggerNavigation={navigateToHomeScreen}/>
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

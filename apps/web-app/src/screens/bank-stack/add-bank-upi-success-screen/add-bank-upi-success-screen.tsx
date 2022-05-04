import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { Button, ButtonVariants, colors, LinearBackgroundWrapper } from '@zonofi/design-system';
import { DownloadCard, RedeemNowCard, TripCard } from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';
import { Strings, WEBROUTES } from '@zonofi/helpers';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankUPISuccessScreenProps {}

export const AddBankUPISuccessScreen: React.FC<
  AddBankUPISuccessScreenProps
> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const navigateToHomeScreen = () => {
    navigate(WEBROUTES.HOME_SCREEN);
  };
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddBankUPISuccessCard />
        {/* <DownloadCard /> */}
        <RedeemNowCard
          buttonText={false}
          navigateToHomeScreen={() => {
            navigateToHomeScreen();
          }}
        />
        <TripCard />
        <Button
          text={Strings.EXPLORE_OFFERS}
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={
 [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]

          }
          onPress={() =>
            console.log('Explore More Offers')
          }
          style={{
            width: wp('85%'),
            alignItems: 'center',
            alignContent: 'center',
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

import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { getRefreshToken, getToken, getUserData, store } from '@zonofi/store';
import { useDispatch } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '@zonofi/design-system';
import { OutstandingPaymentCard, CardVariant } from '@zonofi/vendor-stack';
import { CombinedInvoiceList, HomeHeader } from '@zonofi/home-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
}) => {
  const dispatch = useDispatch();
  const user = getUserData(store.getState());
  const token = getToken(store.getState());
  const rtoken = getRefreshToken(store.getState());
  console.log(user, token, rtoken, 'VERIFYYOTP');

  const { width } = useWindowDimensions();

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={styles.container}
    >
      <HomeHeader />
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <OutstandingPaymentCard variant={CardVariant.without_button} />
        <CombinedInvoiceList />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  scrollContainer: {
    alignItems: 'center',
    minHeight: hp('100%'),
  },
});

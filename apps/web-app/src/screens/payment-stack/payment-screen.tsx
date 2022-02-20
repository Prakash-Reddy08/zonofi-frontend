import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { Strings } from '@zonofi/helpers';
import { ButtonVariants, colors, Button } from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { PaymentForm, PaymentInfoCards } from '@zonofi/payment-stack';
import LinearGradient from 'react-native-linear-gradient';
//import { ScrollView } from 'react-native-gesture-handler';

export const PaymentScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const distubutor = 'Maxima Electrical Distributors';
  const data = [
    {
      headerText: Strings.OVERDUE_AMOUNT,
      dataValue: 200,
    },
    {
      headerText: Strings.TOTAL_DUE,
      dataValue: 1000,
    },
  ];
  const info = [
    {
      message:
        'With 500 coins from this payment you are 10% near to free Goa trip.',
      progressBar: true,
    },
    {
      message:
        Strings.RUPEE_SIGN +
        '50 cashback will be credited to your bank account.',
      progressBar: false,
    },
  ];
  return (
    <ScrollView >
      {/* <View style={styles.container}> */}
      <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp(100) }}
    >
      <PaymentForm data={data} distributorName={distubutor} />
      <PaymentInfoCards info={info} />
      <View style={styles.buttonStyle}>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PAY_NOW.toLocaleUpperCase()}
          onPress={() => console.log('pay')}
          textStyle={styles.buttonTextStyle}
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
        />
      </View>
      </LinearGradient>
      {/* </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // parentScrollViewContainer: {
  //   backgroundColor: colors.background.color,
  //   height: hp(100),
  // },
  // container: {
  //   marginHorizontal: wp('5%'),
  //   marginVertical: hp('4%'),
  // },
  // infoCardsStyle: {
  //   marginHorizontal: wp('10%'),
  //   marginVertical: hp('2%'),
  // },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
    width: wp('90%'),
    alignSelf: 'center',
    // marginLeft:hp('4%')
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});

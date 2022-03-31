import React from 'react';
import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { VendorStackNavProps } from '../../../navigation/';
import { Strings } from '@zonofi/helpers';

export const InvoiceScreen: React.FC<VendorStackNavProps<'InvoiceScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();
  const customerInviteData = getCustomerInvite(store.getState());
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={[styles.container, { width: width }]}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <InvoiceCard />
        <OutstandingPaymentCard variant={CardVariant.without_overdue} />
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
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: hp('100%'),
  },
  scrollContainer: {
    alignItems: 'center',
  },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
    width: wp('90%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});

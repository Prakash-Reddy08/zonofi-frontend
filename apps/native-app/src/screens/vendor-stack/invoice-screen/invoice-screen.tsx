import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import { getCustomerInvite, persistor, store } from '@zonofi/store';
import {
  Button,
  ButtonVariants,
  colors,
  ZonoLogo,
} from '@zonofi/design-system';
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
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import { Strings } from '@zonofi/helpers';

interface InvoiceScreenProps {}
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
        <OutstandingPaymentCard
          buyerWorkspaceId={customerInviteData.buyer.workspaceId}
          sellerWorkspaceId={customerInviteData.seller.workspaceId}
          variant={CardVariant.without_button}
        />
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

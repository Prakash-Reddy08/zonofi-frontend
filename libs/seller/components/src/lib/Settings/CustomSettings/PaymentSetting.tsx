import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
//todo
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';
import { AddBankButton } from './AddBankButton';
import { PreferenceSelectionCard } from '@zonofi/seller-components';
interface PaymentSettingProps {}

export const PaymentSetting: React.FC<PaymentSettingProps> = () => {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.flexRow}>
          <img src={SVGS.PaymentsIcon} height={30} width={33} />
          <Text style={styles.text}>Payment receiving preferences</Text>
        </View>
        <Text style={styles.subText}>
          Configure Payment Receiving Methods For Your Firm
        </Text>
        <View
          style={{
            flexDirection: 'row',
            height: '10vw',
            marginVertical: '2%',
          }}
        >
          <PreferenceSelectionCard
            iconName={SVGS.Bank}
            paymentType={'Net Banking'}
          />
          <PreferenceSelectionCard iconName={SVGS.Upi} paymentType={'UPI'} />
          <PreferenceSelectionCard
            iconName={SVGS.UserLogo}
            paymentType={'Virtual Account'}
          />
          <PreferenceSelectionCard
            iconName={SVGS.CreditCard}
            paymentType={'Card Payment'}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <View style={styles.flexRow}>
              <img src={SVGS.BankIcon} height={30} width={33} />
              <Text
                style={[styles.text, { marginTop: '2%', paddingLeft: '1%' }]}
              >
                Manage Bank Accounts
              </Text>
            </View>
            <Text style={[styles.subText, { paddingLeft: '6%', width: '72%' }]}>
              All Payments Received Through Zono.Money Collection Infra Will Be
              Settled In Your Default Bank Account
            </Text>
          </View>
          <AddBankButton />
        </View>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  text: {
    fontSize: 25,
    fontFamily: 'Fira Sans, Bold',
    color: '#FFFFFF',
    lineHeight: 45,
    paddingLeft: '0.5%',
    marginTop: '1%',
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 14,
    fontFamily: 'Fira Sans, Regular',
    color: '#9295A5',
    paddingLeft: '2.7%',
  },
  flexRow: {
    // display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    // display: 'flex',
    // marginLeft: '5%',
    // width: '100%',
    // justifyContent: 'space-between',
    marginLeft: 24,
    marginRight: 'auto',
    borderRadius: 5,
    marginTop: isWeb() ? 30 : 10,
    width: '78vw',
  },
});

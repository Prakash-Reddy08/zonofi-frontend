import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
//todo
import { isWeb } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';
import { AddBankButton } from './AddBankButton';
import {
  AccountDetailsCard,
  PreferenceSelectionCard,
} from '@zonofi/seller-components';
import _ from 'lodash';
import { getPaymentPreference, useAppSelector } from '@zonofi/seller-store';
import { getPaymentMode } from '../../Home/helpers';

interface PaymentSettingProps {
  workspaceId: string;
  preferenceSettings: any;
}

export const PaymentSetting: React.FC<PaymentSettingProps> = ({
  workspaceId,
  preferenceSettings,
}) => {
  const paymentPreferences = useAppSelector(getPaymentPreference);
  const [settings, setSettings] = useState(paymentPreferences);
  enum PaymentType {
    UPI = 'UPI',
    NETBANKING = 'Net Banking',
    WALLET = 'Virtual Account',
    CREDITCARD = 'Credit Card',
    DEBITCARD = 'Debit Card',
  }

  const setPaymentPreferences = async (type: string, isSelected: boolean) => {
    if (!_.isEmpty(workspaceId)) {
      const response = await preferenceSettings({
        sellerWorkspaceId: workspaceId,
        expiry: 0,
        upi: type === PaymentType.UPI ? isSelected : paymentPreferences?.upi,
        netBanking:
          type === PaymentType.NETBANKING
            ? isSelected
            : paymentPreferences?.netBanking,
        wallet:
          type === PaymentType.WALLET ? isSelected : paymentPreferences?.wallet,
        creditCard:
          type === PaymentType.CREDITCARD
            ? isSelected
            : paymentPreferences?.creditCard,
        debitCard:
          type === PaymentType.DEBITCARD
            ? isSelected
            : paymentPreferences?.debitCard,
      });
    }
  };

  useEffect(() => {
    setSettings(paymentPreferences);
  }, [settings]);

  return (
    <View style={styles.container}>
      <View style={styles.flexRow}>
        <img src={SVGS.PaymentsIcon} height={30} width={33} />
        <Text style={styles.text}>Payment receiving preferences</Text>
      </View>
      <Text style={styles.subText}>
        Configure Payment Receiving Methods For Your Firm
      </Text>
      <View style={styles.preferenceView}>
        <PreferenceSelectionCard
          iconName={SVGS.Bank}
          paymentType={PaymentType.NETBANKING}
          isSelected={settings?.netBanking}
          onChange={setPaymentPreferences}
        />
        <PreferenceSelectionCard
          iconName={SVGS.Upi}
          paymentType={PaymentType.UPI}
          isSelected={settings?.upi}
          onChange={setPaymentPreferences}
        />
        <PreferenceSelectionCard
          iconName={SVGS.UserLogo}
          paymentType={PaymentType.WALLET}
          isSelected={settings?.wallet}
          onChange={setPaymentPreferences}
        />
        <PreferenceSelectionCard
          iconName={SVGS.CreditCard}
          paymentType={PaymentType.CREDITCARD}
          isSelected={settings?.creditCard}
          onChange={setPaymentPreferences}
        />
        <PreferenceSelectionCard
          iconName={SVGS.CreditCard}
          paymentType={PaymentType.DEBITCARD}
          isSelected={settings?.debitCard}
          onChange={setPaymentPreferences}
        />
      </View>
      <View style={styles.textView}>
        <View>
          <View style={styles.flexRow}>
            <img src={SVGS.BankIcon} height={30} width={33} />
            <Text style={[styles.text, { marginTop: '2%', paddingLeft: '1%' }]}>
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
      <View style={styles.detailsView}>
        <AccountDetailsCard
          accountHolderName={'Gopal Krishna'}
          bankName={'HDFC BANK'}
          accountNumber={'3388116529758'}
          ifsc={'HDFC0003569'}
          alias={'HDFC Bank'}
          accountType={true}
        />
        <AccountDetailsCard
          accountHolderName={'Gopal Krishna'}
          bankName={'ICICI BANK'}
          accountNumber={'881325839658'}
          ifsc={'ICICI0003569'}
          alias={'ICICI Bank'}
          accountType={false}
        />
      </View>
    </View>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    marginLeft: 24,
    marginRight: 'auto',
    borderRadius: 5,
    marginTop: isWeb() ? 30 : 10,
    width: '72vw',
  },
  preferenceView: {
    flexDirection: 'row',
    height: '32%',
    marginVertical: '2%',
  },
  detailsView: {
    flexDirection: 'row',
    height: '45%',
    marginVertical: '3%',
  },
  textView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '82%',
    alignItems: 'center',
  },
});

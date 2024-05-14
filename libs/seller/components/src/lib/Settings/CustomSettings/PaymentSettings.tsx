import React, { useContext, useEffect, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { SVGS } from '../../Assets';
import { AddBankButton } from './AddBankButton';
import _ from 'lodash';
import { ThemeContext, LinearGradientCard, isWeb } from '@zonofi/shared';
import { Payment, BankIcon, CreditCard, User, BhimUpi } from '../../Icons';
import {
  getUserPreferencesState,
  useAppSelector,
  getWorkspaceId,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentPreferencesQuery,
  useUpdatePaymentPreferencesMutation,
} from '@zonofi/seller-rtk-store';
import { PreferenceSelectionCard } from './PreferenceSelectionCard';
import { AccountDetailsCard } from './AccountDetailsCard';

const isWebPlatform = isWeb();

enum PaymentMode {
  UPI = 'UPI',
  Net_Banking = 'Net Banking',
  Wallet = 'Wallet',
  Credit_Card = 'Credit Card',
  Debit_Card = 'Debit Card',
}

export const PaymentSettings: React.FC = () => {
  const userData = useAppSelector(getUserPreferencesState);
  const paymentPreferences = userData.paymentPreferences;
  const [settings, setSettings] = useState(paymentPreferences);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [get, getResponse] = useLazyGetPaymentPreferencesQuery();
  const [update, updateResponse] = useUpdatePaymentPreferencesMutation();
  const [getBankDetails, bankDetails] = useLazyGetBankAccountsQuery();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId]);

  const getData = async () => {
    await getBankDetails({ id: workspaceId, isUsedForCashBack: true });
  };

  const setPaymentPreferences = async (type: string, isSelected: boolean) => {
    if (!_.isEmpty(workspaceId)) {
      await update({
        sellerWorkspaceId: workspaceId,
        expiry: 0,
        upi: type === PaymentMode.UPI ? isSelected : paymentPreferences?.upi,
        netBanking:
          type === PaymentMode.Net_Banking
            ? isSelected
            : paymentPreferences?.netBanking,
        wallet:
          type === PaymentMode.Wallet ? isSelected : paymentPreferences?.wallet,
        creditCard:
          type === PaymentMode.Credit_Card
            ? isSelected
            : paymentPreferences?.creditCard,
        debitCard:
          type === PaymentMode.Debit_Card
            ? isSelected
            : paymentPreferences?.debitCard,
      });
    }
  };

  useEffect(() => {
    get({
      workspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    setSettings(paymentPreferences);
  }, [paymentPreferences]);

  return (
    <LinearGradientCard cardStyle={styles.modalContent}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.flexRow}>
          <Payment height="30" width="33" />
          <Text
            style={[
              styles.text,
              {
                color: theme.enableEdit ? '#fff' : theme.input.label,
              },
            ]}
          >
            Payment receiving preferences
          </Text>
        </View>
        <Text
          style={[styles.subText, { color: theme.input.label, marginLeft: 7 }]}
        >
          Configure Payment Receiving Methods For Your Firm
        </Text>
        <View style={styles.preferenceView}>
          <PreferenceSelectionCard
            icon={<BhimUpi height="20" width="20" />}
            paymentType={PaymentMode.UPI}
            isSelected={settings?.upi}
            onChange={setPaymentPreferences}
            text={
              'Payment mode Unified Payment Interface (UPI) enables your customer to pay through various UPI apps like GPay, PhonePay, AmazonPay as well as through QR codes'
            }
          />
          <PreferenceSelectionCard
            icon={<BankIcon height="20" width="20" />}
            paymentType={PaymentMode.Net_Banking}
            isSelected={settings?.netBanking}
            onChange={setPaymentPreferences}
            text={
              "This payment mode enables your customer to pay through various banks integrated into ZONO's payment platform. Please be notified that transaction commission will be charged by the banks while settling money to you for this facility"
            }
          />
          <PreferenceSelectionCard
            icon={<CreditCard height="20" width="20" />}
            paymentType={PaymentMode.Credit_Card}
            isSelected={settings?.creditCard}
            onChange={setPaymentPreferences}
            text={
              'Enable this payment mode if you are looking to provide the option of credit card payments to your customer. Please be notified that transaction commission will be charged by the credit card platforms while settling money to you for this facility'
            }
          />
          <PreferenceSelectionCard
            icon={<CreditCard height="20" width="20" />}
            paymentType={PaymentMode.Debit_Card}
            isSelected={settings?.debitCard}
            onChange={setPaymentPreferences}
            text={
              'Enable this payment mode if you are looking to provide the option of debit card payments to your customer. Please be notified that transaction commission will be charged by the debit card platforms and banks while settling money to you for this facility'
            }
          />
          <PreferenceSelectionCard
            icon={<User height="20" width="20" />}
            paymentType={PaymentMode.Wallet}
            isSelected={settings?.wallet}
            onChange={setPaymentPreferences}
            text={
              'The payment mode enables your customer to pay using their existing wallets created with our integrated wallet partners e.g. Paytm, Mobiquick and the bank wallets'
            }
          />
        </View>
        {!_.isEmpty(userData?.customerBankDetails) && (
          <View style={styles.textView}>
            <View>
              <View style={styles.flexRow}>
                <BankIcon height="33" width="33" />
                {/* <img src={SVGS.BankIcon} height={30} width={33} /> */}
                <Text
                  style={[
                    styles.text,
                    {
                      marginTop: '2%',
                      paddingLeft: '1%',
                      color: theme.enableEdit ? '#fff' : theme.input.label,
                    },
                  ]}
                >
                  Manage Bank Accounts
                </Text>
              </View>
              <Text
                style={[
                  styles.subText,
                  { paddingLeft: '6%', width: '72%', color: theme.input.label },
                ]}
              >
                All Payments Received Through zono.money Collection Infra Will
                Be Settled In Your Default Bank Account
              </Text>
            </View>
            <AddBankButton />
          </View>
        )}
        <View style={styles.detailsView}>
          {userData?.customerBankDetails.map((item) => {
            return (
              <AccountDetailsCard
                accountHolderName={item?.accountHolderName}
                bankName={item?.bankName}
                accountNumber={item?.accountNumber}
                ifsc={item?.IFSCCode}
                alias={item?.bankName}
                accountType={true}
              />
            );
          })}
        </View>
      </ScrollView>
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: isWebPlatform ? 20 : 30,
    padding: 20,
    width: '120%',
    height: '94%',
    borderRadius: 5,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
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
    marginTop: isWeb() ? 25 : 10,
    // @ts-ignore
    width: '75vw',
    marginBottom: '2%',
  },
  preferenceView: {
    flexDirection: 'row',
    minHeight: '35%',
    // height: '63%',
    marginVertical: '2%',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
  },
  detailsView: {
    flexDirection: 'row',
    minHeight: '43%',
    marginVertical: '3%',
  },
  textView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '82%',
    alignItems: 'center',
  },
});

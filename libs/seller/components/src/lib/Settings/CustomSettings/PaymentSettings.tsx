import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { isWeb } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';
import { AddBankButton } from './AddBankButton';
import {
  AccountDetailsCard,
  PreferenceSelectionCard,
} from '@zonofi/seller-components';
import _ from 'lodash';
import {
  getPaymentPreferences,
  getUserPreferencesState,
  useAppSelector,
} from '@zonofi/seller-store';
import AddBankModal from './AddBankModal';

interface PaymentSettingsProps {
  workspaceId: string;
  get: any;
  update: any;
  getBankDetails: any;
}

enum PaymentMode {
  UPI = 'UPI',
  Net_Banking = 'Net Banking',
  Wallet = 'Wallet',
  Credit_Card = 'Credit Card',
  Debit_Card = 'Debit Card',
}

export const PaymentSettings: React.FC<PaymentSettingsProps> = ({
  workspaceId,
  get,
  update,
  getBankDetails,
}) => {
  const paymentPreferences = useAppSelector(getPaymentPreferences);
  const [settings, setSettings] = useState(paymentPreferences);

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId]);
  const getData = async () => {
    const response = await getBankDetails({ workspaceId: workspaceId });
  };
  const userData = useAppSelector(getUserPreferencesState);
  const [showModal, setShowModal] = useState(false);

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
    <>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.flexRow}>
          <img src={SVGS.PaymentsIcon} height={30} width={33} />
          <Text style={styles.text}>Payment receiving preferences</Text>
        </View>
        <Text style={styles.subText}>
          Configure Payment Receiving Methods For Your Firm
        </Text>
        <View style={styles.preferenceView}>
          <PreferenceSelectionCard
            iconName={SVGS.Upi}
            paymentType={PaymentMode.UPI}
            isSelected={settings?.upi}
            onChange={setPaymentPreferences}
            text={
              'Payment mode Unified Payment Interface (UPI) enables your customer to pay through various UPI apps like GPay, PhonePay, AmazonPay as well as through QR codes'
            }
          />
          <PreferenceSelectionCard
            iconName={SVGS.Bank}
            paymentType={PaymentMode.Net_Banking}
            isSelected={settings?.netBanking}
            onChange={setPaymentPreferences}
            text={
              "This payment mode enables your customer to pay through various banks integrated into ZONO's payment platform. Please be notified that transaction commission will be charged by the banks while settling money to you for this facility"
            }
          />
          <PreferenceSelectionCard
            iconName={SVGS.CreditCard}
            paymentType={PaymentMode.Credit_Card}
            isSelected={settings?.creditCard}
            onChange={setPaymentPreferences}
            text={
              'Enable this payment mode if you are looking to provide the option of credit card payments to your customer. Please be notified that transaction commission will be charged by the credit card platforms while settling money to you for this facility'
            }
          />
          <PreferenceSelectionCard
            iconName={SVGS.CreditCard}
            paymentType={PaymentMode.Debit_Card}
            isSelected={settings?.debitCard}
            onChange={setPaymentPreferences}
            text={
              'Enable this payment mode if you are looking to provide the option of debit card payments to your customer. Please be notified that transaction commission will be charged by the debit card platforms and banks while settling money to you for this facility'
            }
          />
          <PreferenceSelectionCard
            iconName={SVGS.UserLogo}
            paymentType={PaymentMode.Wallet}
            isSelected={settings?.wallet}
            onChange={setPaymentPreferences}
            text={
              'The payment mode enables your customer to pay using their existing wallets created with our integrated wallet partners e.g. Paytm, Mobiquick and the bank wallets'
            }
          />
        </View>
        {userData?.customerBankDetails.length !== 0 && (
          <View style={styles.textView}>
            <View>
              <View style={styles.flexRow}>
                <img src={SVGS.BankIcon} height={30} width={33} />
                <Text
                  style={[styles.text, { marginTop: '2%', paddingLeft: '1%' }]}
                >
                  Manage Bank Accounts
                </Text>
              </View>
              <Text
                style={[styles.subText, { paddingLeft: '6%', width: '72%' }]}
              >
                All Payments Received Through zono.money Collection Infra Will
                Be Settled In Your Default Bank Account
              </Text>
            </View>
            {/* <AddBankButton showModal={showModal} setShowModal={setShowModal} /> */}
          </View>
        )}

        <View style={styles.detailsView}>
          {userData?.customerBankDetails.map((item, index) => {
            return (
              <AccountDetailsCard
                key={index}
                accountHolderName={item?.accountHolderName}
                bankName={item?.bankName}
                accountNumber={item?.accountNumber}
                ifsc={item?.IFSCCode}
                alias={item?.bankName}
                accountType={index === 0}
                showModal={showModal}
                setShowModal={setShowModal}
              />
            );
          })}
        </View>
      </ScrollView>
      {showModal && (
        <AddBankModal showModal={showModal} setShowModal={setShowModal} />
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    marginLeft: 24,
    marginRight: 'auto',
    borderRadius: 5,
    marginTop: isWeb() ? 25 : 10,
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
    minHeight: '40%',
    marginVertical: '3%',
  },
  textView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '82%',
    alignItems: 'center',
  },
});

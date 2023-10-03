import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { AddBankButton } from './AddBankButton';
import { PreferenceSelectionCard } from './PreferenceSelectionCard';
import { AddBankAccountModal } from './AddBankAccount';
import _ from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  isWeb,
  colors,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { BhimUpi } from '../../Icons';
import { BankAccountList } from './BankAccountList';
import { UPIIdList } from './UPIIdList';
import { Button } from 'react-native-paper';
import {
  getUserPreferencesState,
  useAppSelector,
  getWorkspaceId,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentPreferencesQuery,
  useUpdatePaymentPreferencesMutation,
  getConfigByTableKey,
  getKycStatus,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import GetStarted from './GetStarted';

const isWebPlatform = isWeb();

enum PaymentMode {
  UPI = 'UPI',
  Net_Banking = 'Net Banking',
  Wallet = 'Wallet',
  Credit_Card = 'Credit Card',
  Debit_Card = 'Debit Card',
}

enum AccountType {
  BANK_ACCOUNT = 'Bank Account',
  UPI_ID = 'UPI Id',
}

export const PaymentSettingsWeb: React.FC = () => {
  const userData = useAppSelector(getUserPreferencesState);
  const paymentPreferences = userData.paymentPreferences;
  const [settings, setSettings] = useState(paymentPreferences);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [get, getResponse] = useLazyGetPaymentPreferencesQuery();
  const [update, updateResponse] = useUpdatePaymentPreferencesMutation();
  const [getBankDetails, bankDetails] = useLazyGetBankAccountsQuery();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedAccountType, setSelectedAccountType] = useState<AccountType>();
  const [open, setOpen] = useState(false);
  const [isSaveActive, setIsSaveActive] = useState(false);
  const kycStatus = useAppSelector(getKycStatus);

  const [openModal, setOpenModal] = useState(false);

  const columnConfig = useAppSelector(getConfigByTableKey('bankAccounts'));
  const upiColumnConfig = useAppSelector(getConfigByTableKey('upiIds'));

  console.log('status', kycStatus);

  const isApproved = kycStatus === 'APPROVED';

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId]);

  const getData = async () => {
    await getBankDetails({ id: workspaceId, isUsedForCashBack: true });
  };

  const setPaymentPreferences = async (type: string, isSelected: boolean) => {
    setIsSaveActive(true);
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

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={() => {}}
        >
          <Text
            style={[
              {
                color: colors.white.color,
                letterSpacing: 0,
                fontSize: 16,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  return (
    <LinearGradientCard cardStyle={styles.modalContent}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        scrollEnabled={!open}
      >
        {isApproved ? (
          <>
            <Text
              style={{
                fontSize: 16,
                color: theme.enableEdit ? '#9295A5' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                marginBottom: 3,
              }}
            >
              Payments Settings
            </Text>
            <Text
              style={[
                styles.text2,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
              ]}
            >
              Configure payment receiving methods for your firm
            </Text>
            <View
              style={[
                styles.preferenceView,
                {
                  borderColor: theme.enableEdit
                    ? theme.input.border
                    : '#DFE0E0',
                },
              ]}
            >
              <PreferenceSelectionCard
                icon={<BhimUpi height="32" width="32" />}
                paymentType={PaymentMode.UPI}
                isSelected={settings?.upi}
                onChange={setPaymentPreferences}
                text={
                  'Payment mode Unified Payment Interface (UPI) enables your customer to pay through various UPI apps like GPay, PhonePay, AmazonPay as well as through QR codes'
                }
              />
              <PreferenceSelectionCard
                icon={
                  <Image
                    source={{ uri: Z_SVGS.NetBankingIcon }}
                    style={{ height: 32, width: 32 }}
                  />
                }
                paymentType={PaymentMode.Net_Banking}
                isSelected={settings?.netBanking}
                onChange={setPaymentPreferences}
                text={
                  "This payment mode enables your customer to pay through various banks integrated into ZONO's payment platform. Please be notified that transaction commission will be charged by the banks while settling money to you for this facility"
                }
              />
              <PreferenceSelectionCard
                icon={
                  <Image
                    source={{ uri: Z_SVGS.CreditCardIcon }}
                    style={{ height: 32, width: 32 }}
                  />
                }
                paymentType={PaymentMode.Credit_Card}
                isSelected={settings?.creditCard}
                onChange={setPaymentPreferences}
                text={
                  'Enable this payment mode if you are looking to provide the option of credit card payments to your customer. Please be notified that transaction commission will be charged by the credit card platforms while settling money to you for this facility'
                }
              />
              <PreferenceSelectionCard
                icon={
                  <Image
                    source={{ uri: Z_SVGS.DebitCardIcon }}
                    style={{ height: 32, width: 32 }}
                  />
                }
                paymentType={PaymentMode.Debit_Card}
                isSelected={settings?.debitCard}
                onChange={setPaymentPreferences}
                text={
                  'Enable this payment mode if you are looking to provide the option of debit card payments to your customer. Please be notified that transaction commission will be charged by the debit card platforms and banks while settling money to you for this facility'
                }
              />
              <PreferenceSelectionCard
                icon={
                  <Image
                    source={{ uri: Z_SVGS.WalletIcon }}
                    style={{ height: 32, width: 32 }}
                  />
                }
                paymentType={PaymentMode.Wallet}
                isSelected={settings?.wallet}
                onChange={setPaymentPreferences}
                text={
                  'The payment mode enables your customer to pay using their existing wallets created with our integrated wallet partners e.g. Paytm, Mobiquick and the bank wallets'
                }
              />
            </View>
            {!_.isEmpty(userData?.customerBankDetails) && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View>
                  <Text
                    style={{
                      fontSize: 16,
                      color: theme.enableEdit ? '#9295A5' : theme.text.primary,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      marginBottom: 3,
                      marginTop: 20,
                    }}
                  >
                    Manage My Accounts
                  </Text>
                  <Text
                    style={[
                      styles.text2,
                      {
                        fontFamily: theme.fontConfig.semiBold.fontFamily,
                      },
                    ]}
                  >
                    All payments received through payment collection infra will
                    be settled to your default bank account
                  </Text>
                </View>
                <Popup
                  trigger={
                    <View
                      style={[
                        styles.buttonStyle,
                        {
                          backgroundColor: theme.enableEdit
                            ? 'rgb(33, 34, 43)'
                            : '#4481B41A',
                          borderColor: theme.enableEdit
                            ? '#474747'
                            : '#4481B480',
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: theme.enableEdit
                            ? theme.input.label
                            : '#4481B4',
                          fontFamily: theme.fontConfig.medium.fontFamily,
                        }}
                      >
                        + Add Account
                      </Text>
                    </View>
                  }
                  onOpen={() => setOpen(true)}
                  onClose={() => setOpen(false)}
                  arrowStyle={{
                    color: theme.enableEdit ? '#808285' : 'transparent',
                  }}
                  position={['bottom left', 'bottom right', 'top center']}
                >
                  <View
                    style={[
                      styles.popupContainer,

                      {
                        borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
                        backgroundColor: theme.enableEdit
                          ? '#21222b'
                          : theme.primary,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      style={[
                        styles.subContainer,
                        {
                          backgroundColor:
                            selectedAccountType === AccountType.BANK_ACCOUNT
                              ? theme.enableEdit
                                ? theme.input.label
                                : '#4481B41A'
                              : 'transparent',
                        },
                      ]}
                      onPress={() => {
                        setSelectedAccountType(AccountType.BANK_ACCOUNT);
                        setOpenModal(true);
                      }}
                    >
                      <Text
                        style={{
                          color:
                            selectedAccountType === AccountType.BANK_ACCOUNT
                              ? theme.enableEdit
                                ? '#fff'
                                : '#4481B4'
                              : theme.enableEdit
                              ? theme.input.label
                              : '#1D1D22',
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                      >
                        Add Bank Account
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.subContainer,
                        {
                          backgroundColor:
                            selectedAccountType === AccountType.UPI_ID
                              ? theme.enableEdit
                                ? theme.input.label
                                : '#4481B41A'
                              : 'transparent',
                        },
                      ]}
                      onPress={() => setSelectedAccountType(AccountType.UPI_ID)}
                    >
                      <Text
                        style={{
                          color:
                            selectedAccountType === AccountType.UPI_ID
                              ? theme.enableEdit
                                ? '#fff'
                                : '#4481B4'
                              : theme.enableEdit
                              ? theme.input.label
                              : '#1D1D22',
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                      >
                        Add UPI ID
                      </Text>
                    </TouchableOpacity>
                  </View>
                </Popup>
              </View>
            )}
          </>
        ) : (
          <GetStarted />
        )}

        {bankDetails?.data?.bankAccounts.length > 0 ? (
          <View style={styles.detailsView}>
            <BankAccountList
              data={bankDetails?.data?.bankAccounts ?? []}
              columnConfig={columnConfig}
              editAccount={() => {}}
              removeAccount={() => {}}
            />
          </View>
        ) : (
          <View style={styles.detailsView}>
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                textAlign: 'center',
              }}
            >
              No Bank accounts Added
            </Text>
          </View>
        )}

        {/* <View style={styles.detailsView}>
          <UPIIdList
            data={upiDetails}
            removeUPI={() => {}}
            editUPI={() => {}}
            columnConfig={upiColumnConfig}
          />
        </View> */}
        {renderButton()}
      </ScrollView>
        <AddBankAccountModal
          openModal={openModal}
          setOpenModal={setOpenModal}
        />
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: isWebPlatform ? 20 : 30,
    paddingHorizontal: 30,
    width: '83.5%',
    height: '96%',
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
  text2: {
    fontSize: 12,
    color: '#808285',
    marginBottom: 20,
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
    borderRadius: 5,
    marginTop: isWeb() ? 25 : 10,
    width: '75vw',
    marginBottom: '2%',
  },
  preferenceView: {
    flexDirection: 'column',
    // height: '63%',
    width: '98%',
    display: 'flex',
    borderRadius: 4,
    borderColor: '#DFE0E0',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
  },
  detailsView: {
    marginTop: 10,
    marginBottom: 30,
  },
  textView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '82%',
    alignItems: 'center',
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 117,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  popupContainer: {
    height: 86,
    width: 191,
    borderRadius: 4,
    borderStyle: 'solid',
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    paddingVertical: 8,
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
  },
  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
});

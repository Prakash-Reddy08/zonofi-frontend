import {   
  getWorkspaceId,
  useAppSelector,
  useUpdateBankDetailsMutation } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import SelectDropDown from '../selectDropDown';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import React, { useEffect, useState, useContext } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { FloatingTextInput } from '../../FloatingTextInput';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface AddBankAccountModalProps {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface AccountDetails {
  accountHolderName: string;
  accountNumber: string;
  IFSCCode: string;
  bankName: string;
}

export const AddBankAccountModal: React.FC<AddBankAccountModalProps> = ({
  openModal,
  setOpenModal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateBankAccount, updateBankAccountResponse] =
  useUpdateBankDetailsMutation();
  const [errorMessage, setErrorMessage] = useState()
  const [accountDetails, setAccountDetails] = useState<AccountDetails>({
    accountHolderName: '',
    accountNumber: '',
    IFSCCode: '',
    bankName: '',
  }); 
  const [showbankAccounts, setShowbankAccounts] = useState(false)
  const bankAccountOptions = ['HDFC Bannk', 'Kotak Bank']

  const addBankAccount = () => {
    updateBankAccount({
      workspaceId,
      accountNumber: accountDetails.accountNumber,
      IFSCCode: accountDetails.IFSCCode,
      isUsedForSettlement: false
    })
  }

  return (
    <Modal
      animationType="fade"
      transparent
      visible={openModal}
      onDismiss={() => setOpenModal(false)}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(8px)',
        }}
      />
      <View style={styles.modalContainer}>
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.enableEdit
                ? colors.darkGunmetal.color
                : theme.primary,
            },
          ]}
        >
           <TouchableOpacity
              onPress={() => {
                setOpenModal(false);
              }}
              style={styles.iconView}
            >
              <Icon
                type={'antdesign'}
                name={'close'}
                color={colors.manatee.color}
                size={20}
              />
            </TouchableOpacity>
            <Text
              style={{
                ...fontConfig.default.regular,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.secondary,
                fontSize: 26,
                fontWeight: '600',
                textAlign: 'center',
              }}
            >
              Add Bank Account
            </Text>
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
              fontSize: 14,
              textAlign: 'center',
              marginBottom: 20
            }}
          >
            You'll need to link and confirm your bank account before you can
            receive payments with PharmConnect 2.0.
          </Text>
          <View
            style={{
              width: '88%',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignSelf: 'center',
              flex: 1,
            }}
          >
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,

                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[{ color: theme.input.placeHolder }]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                fontConfig.default.segoeRegular,
                { color: theme.text.primary, fontSize: 16 },
              ]}
              title="Account Holder Name*"
              value={accountDetails.accountHolderName}
              onChangeText={(v) =>
                setAccountDetails({ ...accountDetails, accountHolderName: v })
              }
            />
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[{ color: theme.input.placeHolder }]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                fontConfig.default.segoeRegular,
                { color: theme.text.primary, fontSize: 16 },
              ]}
              title="Account Number"
              keyboardType='numeric'
              value={accountDetails.accountNumber}
              onChangeText={(v) =>
                setAccountDetails({ ...accountDetails, accountNumber: v })
              }
            />
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[{ color: theme.input.placeHolder }]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                fontConfig.default.segoeRegular,
                { color: theme.text.primary, fontSize: 16 },
              ]}
              title="IFSC Code*"
              value={accountDetails.IFSCCode}
              onChangeText={(v) =>
                setAccountDetails({ ...accountDetails, IFSCCode: v })
              }
            />
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[{ color: theme.input.placeHolder }]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                fontConfig.default.segoeRegular,
                { color: theme.text.primary, fontSize: 16 },
              ]}
              title="Bank Name*"
              value={accountDetails.bankName}
              onChangeText={(v) =>
                setAccountDetails({...accountDetails, bankName: v})
              }
            />
            
            <TouchableOpacity onPress={() => addBankAccount()} disabled={false}>
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                style={{
                  width: '100%',
                  height: 56,
                  borderRadius: 6,
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: '#fff',
                    textAlign: 'center',
                    fontFamily: theme.fontConfig.medium.fontFamily
                  }}
                >
                  Add Account
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',

  },
  container: {
    width: '40%',
    minWidth: 480,
    maxWidth: 470,
    height: 490,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    display: 'flex',
    flexDirection: 'column'
    // backgroundColor: colors.darkGunmetal.color,
  },
  iconView: {
    width: 32,
    height: 22,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginLeft: 'auto',
  },
  image: {
    alignSelf: 'center',
    height: 20,
    width: 20,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: 6,
    marginBottom: 25,
    marginTop: -10,
    width: '100%',
    marginRight: 15,
    zIndex: 0,
  },
  dropDownContainerStyles: {
    width: '100%',
    borderColor: '#29346280',
  },
  selectContainerStyle: {
    height: 50,
    width: '100%',
    marginRight: 15,
  },
});

export default AddBankAccountModal;

import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  OptionsButton,
  SVGS,
} from '@zonofi/design-system';
import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import BankForm from '../bank-form/bank-form';
import UpiForm from '../upi-form/upi-form';
import { useCreateBankAccountMutation } from '@zonofi/store';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings, isWeb } from '@zonofi/helpers';
import { IconButton } from 'react-native-paper';

/* eslint-disable-next-line */
export interface AccountOptionFormProps {}

const options = [
  {
    dataValue: 'ADD BACK ACCOUNT',
    icon: (
      <IconButton
        icon="credit-card"
        color={colors.zonoWhite.color}
        size={50}
        style={{ alignSelf: 'center', padding: 0 }}
      />
    ),
  },
  {
    dataValue: 'UPI PAYMENT',
    // eslint-disable-next-line jsx-a11y/alt-text
    icon: isWeb() ? <img src={SVGS.UpiIcon} /> : <SVGS.UpiIcon />,
    // icon: (
    //   <IconButton
    //     icon={<SVGS.UpiIcon/>}
    //     color={colors.zonoWhite.color}
    //     size={50}
    //     style={{ alignSelf: 'center', padding: 0 }}
    //   />
    // ),
  },
];
// eslint-disable-next-line no-empty-pattern
export const AccountOptionForm: React.FC<AccountOptionFormProps> = ({}) => {
  const [userOption, setUserOption] = useState('bank');
  const [sendBankReq, setBankReq] = useCreateBankAccountMutation();

  const bankaccount = () => {
    sendBankReq({
      workspaceId: 'c344e764-b515-4a98-a167df-73e96f322be',
      accountNumber: '00011020001772',
      IFSCCode: 'HDFC0000001',
      isUsedForCashBack: true,
    });
  };
  return (
    <View>
      <Text style={styles.headingStyle}>
        {Strings.ADD_YOUR_BANK_ACCOUNT_DETAILS.toLocaleUpperCase()}
      </Text>
      <OptionsButton
        data={options}
        value={userOption}
        setValue={setUserOption}
        optionWidth={wp('45%')}
        optionHeight={150}
        optionStyle={{
          borderRadius: 10,
          alignItems: 'center',
        }}
        optionTextStyle={{ fontSize: 12 }}
      />
      <View style={styles.HDivider} />
      {userOption === 'ADD BACK ACCOUNT' ? <BankForm /> : <UpiForm />}
      <Button
        variant={ButtonVariants.gradient_filled_action}
        text={'Proceed'}
        onPress={() => {
          bankaccount();
        }}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
      />
    </View>
  );
};

export default AccountOptionForm;

const styles = StyleSheet.create({
  headingStyle: {
    color: colors.labelColor.grey,
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textTransform: 'uppercase',
    paddingVertical: 30,
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    height: 1,
    marginTop: 30,
    marginBottom: 20,
  },
});

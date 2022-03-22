import {
  Button,
  colors,
  fontConfig,
  OptionsButton,
  SVGS,
} from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import BankForm from '../bank-form/bank-form';
import UpiForm from '../upi-form/upi-form';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings, isWeb } from '@zonofi/helpers';
import { IconButton } from 'react-native-paper';

/* eslint-disable-next-line */
export interface AccountOptionFormProps {
  selectedOption: string | null;
  navigateToBankUPISuccessScreen : () => void;
}

const options = [
  {
    dataValue: Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase(),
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
    dataValue: Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase(),
    icon: isWeb() ? (
      // eslint-disable-next-line jsx-a11y/alt-text
      <img src={SVGS.UpiIcon} height={75} />
    ) : (
      //@ts-ignore
      <SVGS.UpiIcon height={50} />
    ),
  },
];
// eslint-disable-next-line no-empty-pattern
export const AccountOptionForm: React.FC<AccountOptionFormProps> = ({
  selectedOption,
  navigateToBankUPISuccessScreen
}) => {
  const [userOption, setUserOption] = useState(
    Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase()
  );

  useEffect(() => {
    if (selectedOption) {
      if (selectedOption === Strings.SELECTED_OPTION_UPI.toLocaleUpperCase())
        setUserOption(Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase());
    }
  }, [selectedOption]);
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
        optionHeight={hp('18%')}
        optionStyle={{
          borderRadius: 10,
          alignItems: 'center',
        }}
        optionTextStyle={{ fontSize: 12 }}
      />
      <View style={styles.HDivider} />
      {userOption === Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase() ? (
        <BankForm navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen} />
      ) : (
        <UpiForm navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen} />
      )}
    </View>
  );
};

export default AccountOptionForm;

const styles = StyleSheet.create({
  // container: { flex: 1, justifyContent: 'space-between' },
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
  buttonViewStyle: {
    marginVertical: hp('2%'),
  },
});

import {
  colors,
  fontConfig,
  OptionsButton,
  SvgAsset,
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
import { Strings } from '@zonofi/helpers';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

/* eslint-disable-next-line */
export interface AccountOptionFormProps {
  selectedOption: string | null;
  navigateToBankUPISuccessScreen: () => void;
}

const options = [
  {
    dataValue: Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase(),
    icon: (
      <Icon
        name="credit-card-outline"
        size={50}
        color={colors.zonoWhite.color}
      />
    ),
  },
  {
    dataValue: Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase(),
    icon: <SvgAsset SVGComponent={SVGS.UpiIcon} height={50} width={50} />,
  },
];
// eslint-disable-next-line no-empty-pattern
export const AccountOptionForm: React.FC<AccountOptionFormProps> = ({
  selectedOption,
  navigateToBankUPISuccessScreen,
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
        optionHeight={hp('15%')}
        optionTextStyle={{
          fontSize: 12,
          fontFamily: fontConfig.default.circularStdBold.fontFamily,
          fontWeight: fontConfig.default.circularStdBold.fontWeight,
        }}
      />
      <View style={styles.HDivider} />
      {userOption === Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase() ? (
        <BankForm
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
      ) : (
        <UpiForm navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen} />
      )}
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
    paddingVertical: 30,
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    height: 1,
    marginTop: 30,
    marginBottom: 20,
  },
  optionTextStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
});

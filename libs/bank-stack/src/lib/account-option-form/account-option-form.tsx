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
        size={64}
        color={colors.zonoWhite.color}
      />
    ),
    id: Math.random().toString(),
  },
  {
    dataValue: Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase(),
    icon: <SvgAsset SVGComponent={SVGS.UpiIcon} height={64} width={64} />,
    id: Math.random().toString(),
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
  const [value, setValue] = useState(options[0].id);

  useEffect(() => {
    if (value) {
      const selectedItem = options.find((x) => x.id === value);
      if (
        selectedItem?.dataValue ===
        Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase()
      )
        setUserOption(Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase());
      else setUserOption(Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase());
    }
  }, [value]);

  return (
    <View>
      <Text style={styles.headingStyle}>
        {Strings.ADD_YOUR_BANK_ACCOUNT_DETAILS.toLocaleUpperCase()}
      </Text>
      <OptionsButton
        data={options}
        value={value}
        setValue={setValue}
        optionWidth={45}
        optionHeight={18}
        optionTextStyle={{
          fontSize: 12,
          fontFamily: fontConfig.default.circularStdBold.fontFamily,
          fontWeight: fontConfig.default.circularStdBold.fontWeight,
        }}
        iconCenter={true}
      />
      <View style={styles.HDivider} />
      {userOption === Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase() ? (
        <BankForm
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
      ) : (
        <UpiForm
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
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
    paddingVertical: hp(3),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    height: 1,
    marginTop: hp(3),
    marginBottom: hp(2),
  },
  optionTextStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
});

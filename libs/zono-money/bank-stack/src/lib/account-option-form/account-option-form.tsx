import {
  colors,
  fontConfig,
  LoadingComponent,
  OptionsButton,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import BankForm from '../bank-form/bank-form';
import UpiForm from '../upi-form/upi-form';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import Icon from 'react-native-easy-icon';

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
        type="material-community"
        size={50}
        color={colors.zonoWhite.color}
      />
    ),
    id: Math.random().toString(),
  },
  {
    dataValue: Strings.ADD_UPI_PAYMENT_HEADER.toLocaleUpperCase(),
    icon: <SvgAsset SVGComponent={SVGS.UpiIcon} height={50} width={50} />,
    id: Math.random().toString(),
  },
];
// eslint-disable-next-line no-empty-pattern
export const AccountOptionForm: React.FC<AccountOptionFormProps> = ({
  navigateToBankUPISuccessScreen,
}) => {
  const [userOption, setUserOption] = useState(
    Strings.ADD_BANK_ACCOUNT_HEADER.toLocaleUpperCase()
  );
  const [value, setValue] = useState(options[0].id);
  const [isProcessing, setIsProcessing] = useState(false);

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
        optionHeight={13}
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
          setIsProcessing={setIsProcessing}
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
      ) : (
        <UpiForm
          setIsProcessing={setIsProcessing}
          navigateToBankUPISuccessScreen={navigateToBankUPISuccessScreen}
        />
      )}
      <LoadingComponent
        isVisible={isProcessing}
        text={Strings.VERIFYING_BANK_TEXT}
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

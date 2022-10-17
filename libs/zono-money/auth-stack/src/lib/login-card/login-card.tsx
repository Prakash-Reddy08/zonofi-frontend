import {
  ButtonVariants,
  colors,
  LinearGradientCard,
  Button,
  ZlabelInput,
} from '@zonofi/zono-money-design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { View, Text, StyleSheet } from 'react-native';

/* eslint-disable-next-line */
export interface LoginCardProps {}

export const LoginCard: React.FC<LoginCardProps> = ({}) => {
  return (
    <LinearGradientCard
      colors={[
        colors.lightvioletLineargradient.firstcolor,
        colors.lightvioletLineargradient.secondcolor,
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      cardStyle={styles.cardStyle}
    >
      <View style={styles.buttonContainer}>
        <ZlabelInput
          labelText={Strings.MOBILE_NUMBER}
          actionText={Strings.SEND_OTP}
          prefixText="+91"
          initialValue=""
          validationRules={[valueRequired, mobileNumberValidate]}
          mask={{
            mask: '9999999999',
          }}
          prefixTextStyle={styles.prefixTextStlye}
          inputStyle={styles.inputTextStyle}
          keyboardType={InputKeyboardType.PHONE}
          maxLength={10}
        />
      </View>
      <Button
        text={Strings.CONTINUE.toLocaleUpperCase()}
        variant={ButtonVariants.outlined_action}
        onPress={() => {}}
      />
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    margin: wp('5%'),
    paddingHorizontal: wp('7%'),
    paddingBottom: hp('6%'),
  },
  buttonContainer: { paddingTop: hp('7%'), marginBottom: hp('7%') },
  prefixTextStlye: { color: colors.zonoWhite.color },
  inputTextStyle: { color: colors.zonoWhite.color },
});

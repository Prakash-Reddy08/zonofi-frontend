import React, { useEffect, useContext } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { FloatingTextInput } from '../FloatingTextInput';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import { Styles } from './index.styles';

const MOBILE_DIGITS = 10;
export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const {
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerEmail,
    setCustomerEmail,
    setHeaderTitle,
    goForward,
    isEditable,
  } = props;

  useEffect(() => {
    setHeaderTitle('Contact Person');
  }, []);

  const formatPhone = (rawPhone) => {
    console.log('test phone', rawPhone);
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS)
      phone = phone.substring(0, MOBILE_DIGITS);
    setCustomerMobile(phone);
    console.log('test phone 1', phone);
  };

  // styles

  return (
    <View style={styles.container}>
      <View style={Styles.labelView}>
        <Text
          style={[
            Styles.number,
            fonts.semiBold,
            {
              color: theme.enableEdit ? 'rgb(52, 52, 60)' : theme.input.label,
              marginRight: 10,
            },
          ]}
        >
          2
        </Text>
        <Text
          style={[
            fonts.reglar,
            Styles.label,
            {
              color: theme.input.label,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          Who is the lead contact representing your customer’s company or trade
        </Text>
      </View>
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="Enter Representative Name"
        value={customerName}
        onChangeText={setCustomerName}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="* Enter Mobile Number"
        isMobileNumber
        countryCode={customerMobile ? customerMobile.slice(0, 3) : '091'}
        // @ts-ignore
        onChangeCountryCode={(v) => v}
        keyboardType="number-pad"
        value={customerMobile.slice(3)}
        onChangeText={formatPhone}
        editable={isEditable}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[
          Styles.inputContainerStyle,
          fonts.regular,
          { borderColor: theme.input.border },
        ]}
        placeholderTextstyle={[
          fonts.regular,
          { color: theme.input.placeHolder },
        ]}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary },
        ]}
        title="Enter Email Address"
        value={customerEmail}
        onChangeText={setCustomerEmail}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginTop: '-10rem',
  },
});

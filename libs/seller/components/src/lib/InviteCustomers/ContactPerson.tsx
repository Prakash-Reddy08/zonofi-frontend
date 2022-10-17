import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { FloatingTextInput } from '../FloatingTextInput';
import { Styles } from './index.styles';

const MOBILE_DIGITS = 10;
export default (props) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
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
        <Text style={[Styles.number, fonts.semiBold]}>2</Text>
        <Text style={[fonts.reglar, Styles.label]}>
          Who is the lead contact representing your customer’s company or trade
        </Text>
      </View>
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
        ]}
        title="Enter Representative Name"
        value={customerName}
        onChangeText={setCustomerName}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
        ]}
        title="* Enter Mobile Number"
        isMobileNumber
        countryCode={
          customerMobile && false
            ? customerMobile.slice(0, customerMobile.length - 11)
            : '091'
        }
        onChangeCountryCode={(v) => v}
        keyboardType="number-pad"
        value={customerMobile}
        onChangeText={formatPhone}
        editable={isEditable}
      />
      <FloatingTextInput
        //@ts-ignore
        containerStyle={[Styles.inputContainerStyle, fonts.regular]}
        placeholderTextstyle={fonts.regular}
        titleActiveColor="#9295a5"
        titleInactiveColor="#9295a5"
        textInputStyles={[
          Styles.textInputStyle,
          fonts.regular,
          { color: colors.white },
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

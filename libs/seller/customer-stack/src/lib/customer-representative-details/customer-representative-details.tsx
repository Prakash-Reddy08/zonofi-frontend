import {
  getAddCustomerData,
  updateAddCustomerData,
  updateMobileNumber,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  emailValidate,
  FloatingLabelInput,
  fontConfig,
  InputKeyboardType,
  mobileNumberValidate,
  nameValidate,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface CustomerRepresentativeDetailsProps {}

export const CustomerRepresentativeDetails: React.FC<
  CustomerRepresentativeDetailsProps
> = () => {
  const MASK_PATTERN = '9999999999';
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const customerDetails = useAppSelector(getAddCustomerData);
  const [mobileNo, setMobileNo] = useState('');
  const [email, setEmail] = useState('');
  return (
    <View>
      <View style={styles.detailsContainer}>
        <Text style={styles.count}>2</Text>
        <Text style={styles.companyText}>{Strings.BUSINESS_TEXT}</Text>
      </View>
      <FloatingLabelInput
        label={Strings.REPRESENTATIVE_NAME}
        initialValue={name}
        validationRules={[nameValidate]}
        labelStyle={styles.label}
        cursorHidden={false}
        onChangeText={(text) => {
          setName(text);
        }}
        onValidate={(isValid, text) => {
          if (isValid) {
            dispatch(updateAddCustomerData({ ...customerDetails, name: text }));
          }
        }}
      />
      <FloatingLabelInput
        mode="flat"
        label={Strings.REPRESENTATIVE_MOBILE_NUMBER}
        prefixText={Strings.MOBILE_PREFIX}
        outlineColor={colors.white.color}
        initialValue={mobileNo}
        maxLength={10}
        validationRules={[valueRequired, mobileNumberValidate]}
        labelStyle={styles.label}
        cursorHidden={false}
        mask={{
          mask: MASK_PATTERN,
        }}
        onChangeText={(value) => setMobileNo(value)}
        onValidate={(isValid, text) => {
          if (isValid) {
            dispatch(updateMobileNumber(text));
          }
        }}
        keyboardType={InputKeyboardType.PHONE}
      />
      <FloatingLabelInput
        label={Strings.REPRESENTATIVE_EMAIL_ADDERESS}
        initialValue={email}
        validationRules={[emailValidate]}
        labelStyle={styles.label}
        cursorHidden={false}
        onChangeText={(text) => setEmail(text)}
        onValidate={(isValid, text) => {
          if (isValid) {
            dispatch(
              updateAddCustomerData({ ...customerDetails, email: text })
            );
          }
        }}
        keyboardType={InputKeyboardType.EMAIL}
      />
    </View>
  );
};

export default CustomerRepresentativeDetails;

const styles = StyleSheet.create({
  label: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.manatee.color,
  },
  detailsContainer: {
    flexDirection: 'row',
    width: wp(85),
    marginHorizontal: wp(3),
  },
  count: {
    ...fontConfig.default.semiBold,
    fontSize: 72,
    color: colors.zonoWhite.opacity10,
  },
  companyText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.platinum.color,
    marginTop: wp(11),
    // width: wp(65),
  },
});

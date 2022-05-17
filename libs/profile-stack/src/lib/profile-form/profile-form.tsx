import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  InputForm,
} from '@zonofi/design-system';
import {
  addressValidate,
  emailValidate,
  FormValue,
  gstinValidate,
  InputKeyboardType,
  Inputs,
  mobileNumberValidate,
  nameValidate,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import {
  getUserData,
  store,
  useGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

/* eslint-disable-next-line */
export interface ProfileFormProps {}

const MASK_PATTERN_PHN = '9999999999';
const MASK_PATTERN_GSTIN = 'SSSSSSSSSSSSSSS';

enum InputFormKeys {
  FULL_NAME = 'full-name',
  PHONE = 'phone',
  EMAIL = 'email',
  ADDRESS = 'address',
  GST_NUMBER = 'gstin',
}

export const ProfileForm: React.FC<ProfileFormProps> = ({}) => {
  const userData = getUserData(store.getState());
  const { data } = useGetWorkSpaceDetailsByIdQuery(
    userData.workspace ? userData.workspace.id : ''
  );

  const [formValues, setFormValues] = useState<FormValue[]>([]);
  const [formValid, setFormValid] = useState(false);

  const InputFormValues: Inputs[] = [
    {
      key: InputFormKeys.FULL_NAME,
      label: Strings.FULL_NAME,
      initialValue: `${userData.firstName} ${userData.lastName}`,
      outlineColor: colors.containerColor.color,
      validationRules: [valueRequired, nameValidate],
    },
    {
      key: InputFormKeys.PHONE,
      label: Strings.PHONE,
      initialValue: userData.mobile.slice(3),
      outlineColor: colors.containerColor.color,
      validationRules: [valueRequired, mobileNumberValidate],
      prefixText: Strings.MOBILE_PREFIX,
      mask: MASK_PATTERN_PHN,
      inputKeyBoardType: InputKeyboardType.PHONE,
      maxLength: 10,
    },
    {
      key: InputFormKeys.EMAIL,
      label: Strings.EMAIL,
      initialValue: userData.email,
      outlineColor: colors.containerColor.color,
      validationRules: [emailValidate],
      inputKeyBoardType: InputKeyboardType.EMAIL,
    },
    {
      key: InputFormKeys.ADDRESS,
      label: Strings.ADDRESS,
      initialValue: userData.address,
      outlineColor: colors.containerColor.color,
      validationRules: [addressValidate],
    },
    {
      key: InputFormKeys.GST_NUMBER,
      label: Strings.GST_NUMBER,
      initialValue: data?.businessDetails ? data?.businessDetails.gstin : '',
      outlineColor: colors.containerColor.color,
      validationRules: [gstinValidate],
      mask: MASK_PATTERN_GSTIN,
      maxLength: 15,
    },
  ];
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.headingStyle}>{Strings.PROFILE}</Text>
        <KeyboardAwareScrollView
          extraScrollHeight={hp(30)}
          enableOnAndroid={true}
        >
          <InputForm
            inputs={InputFormValues}
            onValuesChanged={(values) => {
              setFormValues(values);
              setFormValid(
                values.every((element) => {
                  return element.isValid;
                })
              );
            }}
          />
        </KeyboardAwareScrollView>
      </View>
      <View>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.SAVE}
          onPress={() => void {}}
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
        />
      </View>
    </View>
  );
};

export default ProfileForm;

const styles = StyleSheet.create({
  container: { height: hp(90), width: wp(90), justifyContent: 'space-between' },
  headingStyle: {
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingVertical: hp(2),
    paddingLeft: wp(1),
  },
});

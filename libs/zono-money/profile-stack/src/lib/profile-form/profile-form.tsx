import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  InputForm,
} from '@zonofi/zono-money-design-system';
import {
  addressValidate,
  emailValidate,
  ErrorVariants,
  FormValue,
  getDefaultOnNull,
  getValueFromKey,
  gstinValidate,
  InputKeyboardType,
  Inputs,
  mobileNumberValidate,
  nameValidate,
  Strings,
  valueRequired,
} from '@zonofi/zono-money-helpers';
import {
  getUserData,
  store,
  useGetUserMutation,
  useWorkSpaceDetailsByIdMutation,
  useUpdateUserDetailsMutation,
  useUpdateWorkspaceDetailsMutation,
  workspaceDetails,
  getCustomerInvite,
  Toast,
  showToast,
} from '@zonofi/zono-money-store';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import _ from 'lodash';
import { useDispatch } from 'react-redux';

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
  COMPANY_NAME = 'company-name',
}

export const ProfileForm: React.FC<ProfileFormProps> = () => {
  const userData = getUserData(store.getState());
  const [getUser, getUserResponse] = useGetUserMutation();
  const customerInvite = getCustomerInvite(store.getState());

  const [getWorkSpaceDetails, getWorkSpaceDetailsResponse] =
    useWorkSpaceDetailsByIdMutation();

  useEffect(() => {
    if (customerInvite?.buyer?.workspaceId) {
      getWorkSpaceDetails(customerInvite?.buyer?.workspaceId);
    }
    if (userData?.id) {
      getUser(userData?.id);
    }
  }, [customerInvite, userData]);

  const [formValues, setFormValues] = useState<FormValue[]>([]);
  const [formValid, setFormValid] = useState(false);
  const [updateUser, updateUserResponse] = useUpdateUserDetailsMutation();
  const [workspaceDetails, setWorkWorkspaceDetails] =
    useState<workspaceDetails>();
  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      getWorkSpaceDetailsResponse?.isSuccess &&
      getWorkSpaceDetailsResponse?.data
    ) {
      setWorkWorkspaceDetails(getWorkSpaceDetailsResponse.data);
    }
  }, [getWorkSpaceDetailsResponse]);

  const InputFormValues: Inputs[] = [
    {
      key: InputFormKeys.FULL_NAME,
      label: Strings.FULL_NAME,
      initialValue:
        getUserResponse?.data?.firstName &&
        `${getUserResponse?.data?.firstName}`,
      outlineColor: colors.containerColor.color,
      validationRules: [valueRequired, nameValidate],
    },
    {
      key: InputFormKeys.PHONE,
      label: Strings.PHONE,
      initialValue:
        getUserResponse?.data?.mobile && getUserResponse?.data?.mobile.slice(3),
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
      initialValue:
        getUserResponse?.data?.email && getUserResponse?.data?.email,
      outlineColor: colors.containerColor.color,
      validationRules: [emailValidate],
      inputKeyBoardType: InputKeyboardType.EMAIL,
    },
    {
      key: InputFormKeys.ADDRESS,
      label: Strings.ADDRESS,
      initialValue: workspaceDetails?.address,
      outlineColor: colors.containerColor.color,
      validationRules: [addressValidate],
    },
    {
      key: InputFormKeys.GST_NUMBER,
      label: Strings.GST_NUMBER,
      initialValue:
        workspaceDetails?.businessDetails &&
        workspaceDetails?.businessDetails.gstin,
      outlineColor: colors.containerColor.color,
      validationRules: [gstinValidate],
      mask: MASK_PATTERN_GSTIN,
      maxLength: 15,
    },
    {
      key: InputFormKeys.COMPANY_NAME,
      label: Strings.COMPANY_NAME,
      initialValue:
        workspaceDetails?.businessDetails &&
        workspaceDetails?.businessDetails?.companyName,
      outlineColor: colors.containerColor.color,
      validationRules: [addressValidate],
    },
  ];

  useEffect(() => {
    if (
      updateUserResponse?.isSuccess &&
      updateWorkspaceDetailsResponse?.isSuccess
    ) {
      getUser(userData?.id);
      getWorkSpaceDetails(userData?.id);

      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_ERROR,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: Strings.UPDATED.toLocaleUpperCase(),
        })
      );
    } else if (
      updateUserResponse?.isError ||
      updateWorkspaceDetailsResponse?.isError
    ) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_ERROR,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: Strings.UPDATED.toLocaleUpperCase(),
        })
      );
    }
  }, [updateUserResponse, updateWorkspaceDetailsResponse]);

  const handleUpdate = () => {
    const fullName = getValueFromKey(
      InputFormKeys.FULL_NAME,
      formValues
    )?.value;

    const email = getValueFromKey(InputFormKeys.EMAIL, formValues)?.value;

    const phoneNumber = getValueFromKey(InputFormKeys.PHONE, formValues)?.value;

    const GST = getValueFromKey(InputFormKeys.GST_NUMBER, formValues)?.value;

    const companyName = getValueFromKey(
      InputFormKeys.COMPANY_NAME,
      formValues
    )?.value;

    const adddress = getValueFromKey(InputFormKeys.ADDRESS, formValues)?.value;

    if (!_.isUndefined(workspaceDetails)) {
      updateWorkspaceDetails({
        workspaceId: workspaceDetails?.id,
        companyName: companyName,
        companyEmail: getDefaultOnNull(
          workspaceDetails?.businessDetails?.companyEmail
        ),
        gstin: GST,
        businessPAN: getDefaultOnNull(
          workspaceDetails?.businessDetails?.businessPAN
        ),
        mobile: getDefaultOnNull(workspaceDetails?.businessDetails?.mobile),
        legalName: getDefaultOnNull(
          workspaceDetails?.businessDetails?.legalName
        ),
        communicationHierarchy: getDefaultOnNull(
          workspaceDetails?.businessDetails?.communicationHierarchy
        ),
        defaultCurrencyCode: getDefaultOnNull(
          workspaceDetails?.defaultCurrencyCode
        ),
        timeZone: getDefaultOnNull(workspaceDetails?.timeZone),
      });
    }

    updateUser({
      email: email,
      mobile: phoneNumber,
      firstName: fullName,
      lastName: fullName,
      city: getDefaultOnNull(userData.city),
      userType: getDefaultOnNull(userData.userType),
      id: userData.id,
      integrationToken: getDefaultOnNull(userData.integrationToken),
    });
  };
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
          onPress={() => handleUpdate()}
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

import React, { useContext, useState } from 'react';
import {
  TeamMember,
  UserType,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
  useUpdateTeamEmailMutation,
  useUpdateTeamMobileMutation,
  getUserId,
  useGetLoggedInUserType,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/seller-design-system';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  ThemeContext,
  imageTitle,
  Button,
  fontConfig,
  colors,
  imagePicker,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { SelectDropDown } from '../MyAccount/selectDropDown';
import FloatingTextInput from '../FloatingTextInput';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import {
  appendCountryCode,
  getPhoneMaxLength,
  mobileNumberValidate,
  splitPhoneNumber,
} from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';
interface TeamMembersDetails {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: (toastObj: ToastObj) => void;
  setToast: (val: boolean) => void;
  actionType: string;
}
interface TeamDetails {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
  roles: string[];
  type: UserType;
}
interface ToastObj {
  title: ToastType;
  message: string;
}

export const TeamMembersDetails: React.FC<TeamMembersDetails> = ({
  teamMember,
  closeDrawer,
  setToastMessage,
  setToast,
  actionType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [roleDropDownShown, setRoleDropDownShown] = useState(false);
  const [typeDropDownShown, setTypeDropDownShown] = useState(false);
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [updateEmail, updateEmailResponse] = useUpdateTeamEmailMutation();
  const [updateMobile, updateMobileResponse] = useUpdateTeamMobileMutation();
  const [saveActive, setSaveActive] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [roles, setRoles] = useState<string[]>();
  const [isEdit, setIsEdit] = useState(actionType ?? false);
  const workspace = useAppSelector(getWorkspace);
  const [emailTimeId, setEmailTimeId] = useState<NodeJS.Timeout>();
  const [phoneTimeId, setPhoneTimeId] = useState<NodeJS.Timeout>();
  const [emailStatus, setEmailStatus] = useState({
    message: '',
    isError: false,
  });
  const [phoneStatus, setPhoneStatus] = useState({
    message: '',
    isError: false,
  });
  const [emailError, setEmailError] = useState('');
  const [isDisable, setIsDisable] = useState(true);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [teamDetails, setTeamDetails] = useState<TeamDetails>({
    fullName: teamMember?.name,
    mobileNumber: splitPhoneNumber(teamMember?.mobile ?? '').phone ?? '',
    emailAdress: teamMember?.email,
    roles:
      teamMember?.teamMemberRole?.length > 0
        ? teamMember?.teamMemberRole
            ?.map((x) => (x?.title === 'CFA' ? 'Admin' : x?.title))
            ?.filter((y) => y?.length > 0)
        : ['Member'],
    type: teamMember?.userType as UserType,
  });
  const [isEmailEdit, setIsEmailEdit] = useState(false);
  const [isMobileEdit, setIsMobileEdit] = useState(false);
  const userId = useAppSelector(getUserId);

  const userTypeOptions = ['CFA', 'Member'];
  const loggedInUserType = useGetLoggedInUserType();
  const userTypesOpt = ['Member'];
  const userRoleOptions = ['Member', 'Admin'];
  if (loggedInUserType !== 'distributor') {
    userRoleOptions.push('Catalogue Manager');
    userRoleOptions.push('Order Manager');
    userRoleOptions.push('Finance Manager');

    userRoleOptions.push('Order Operator');
    userRoleOptions.push('CRM User');
  }
  const pickImage = async () => {
    const media = await imagePicker();
  };
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const getGradientColors = () => {
    return isDisable ? ['#999', '#999'] : Object.values(theme.gradientButton);
  };
  React.useEffect(() => {
    if (!_.isEmpty(emailStatus?.message)) {
      const emailTimerId = setTimeout(
        () => setEmailStatus({ message: '', isError: false }),
        15000
      );
      //@ts-ignore
      setEmailTimeId(emailTimerId);
    }
  }, [emailStatus]);

  React.useEffect(() => {
    if (!_.isEmpty(phoneStatus?.message)) {
      const phoneTimerId = setTimeout(
        () => setPhoneStatus({ message: '', isError: false }),
        15000
      );
      //@ts-ignore
      setPhoneTimeId(phoneTimerId);
    }
  }, [phoneStatus]);

  React.useEffect(() => {
    if (updateEmailResponse?.data && updateEmailResponse?.isSuccess) {
      setEmailStatus({
        message: 'email updated successfully.',
        isError: false,
      });
      setIsEmailEdit(false);
    } else if (updateEmailResponse?.isError) {
      if (
        teamMember?.email !== teamDetails?.emailAdress &&
        //@ts-ignore
        updateEmailResponse?.error?.data?.message?.includes('email')
      ) {
        setEmailStatus({ message: 'email ID already exist.', isError: true });
      } else if (
        //@ts-ignore
        updateEmailResponse?.error?.data?.message?.includes("doesn't exsist")
      ) {
        setEmailStatus({
          message: "Team details doesn't exsist.",
          isError: true,
        });
      }
    }
  }, [updateEmailResponse]);

  React.useEffect(() => {
    if (updateMobileResponse?.data && updateMobileResponse?.isSuccess) {
      setIsMobileEdit(false);
      setPhoneStatus({
        message: 'Phone number updated successfully.',
        isError: false,
      });
    } else if (updateMobileResponse?.isError) {
      if (
        (teamMember?.mobile ?? '').replace(/\D/g, '') !==
          appendCountryCode(teamDetails?.mobileNumber ?? '').replace(
            /\D/g,
            ''
          ) &&
        //@ts-ignore
        updateMobileResponse?.error?.data?.message?.includes('mobile')
      ) {
        setPhoneStatus({
          message: 'phone number already exist.',
          isError: true,
        });
      }
    }
  }, [updateMobileResponse]);

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const hasTwoAlphabets = (inputString) => {
    let alphabetCount = 0;
    for (let i = 0; i < inputString.length; i++) {
      if (/[a-zA-Z]/.test(inputString[i])) {
        alphabetCount++;
        if (alphabetCount >= 2) {
          return true;
        }
      }
    }
    return false;
  };

  const handleEmailValidation = () => {
    if (validateEmail(teamDetails.emailAdress)) {
      return true;
    } else {
      Alert.alert('Invalid Email', 'Please enter a valid email.');
      return false;
    }
  };

  const getEditStyles = (confirm) => (
    <TouchableOpacity
      onPress={() => confirm()}
      style={{
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 8,
        marginLeft: 20,
      }}
    >
      <Icon
        name="checkcircle"
        type="antdesign"
        size={20}
        color={theme?.enableEdit ? colors?.manatee.color : theme.secondary}
        style={{ marginLeft: 0 }}
      />
      <Text
        style={{
          color: theme?.enableEdit ? colors?.manatee.color : theme.secondary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 12,
          marginTop: 1,
        }}
      >
        Confirm
      </Text>
    </TouchableOpacity>
  );

  React.useEffect(() => {
    const obj = rolesResponse?.data?.roles
      ?.filter(
        (x) => x?.title?.toLowerCase() === teamMember?.userRole?.toLowerCase()
      )
      .map((y) => y.id);
    setRoles(obj);
  }, [rolesResponse]);

  const comapareArrays = (arr1, arr2) => {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) {
        return false;
      }
    }
    return true;
  };

  React.useEffect(() => {
    if (
      teamDetails?.fullName?.length > 1 &&
      !_.isEmpty(teamDetails?.roles) &&
      !_.isEmpty(teamDetails?.type)
    ) {
      setSaveActive(true);
    } else {
      setSaveActive(false);
    }
    if (
      (teamMember?.name === teamDetails?.fullName &&
        comapareArrays(
          teamMember?.teamMemberRole
            ?.map((x) => x?.title)
            ?.filter((y) => y?.length > 0),
          teamDetails?.roles
        ) &&
        teamMember?.userType === teamDetails?.type) ||
      teamDetails?.roles?.length === 0 ||
      !hasTwoAlphabets(teamDetails?.fullName)
    ) {
      setIsDisable(true);
    }
  }, [teamDetails]);

  React.useEffect(() => {
    getRoles({});
  }, []);

  const updateEmailId = () => {
    if (handleEmailValidation()) {
      updateEmail({
        workspaceId,
        inviteId: teamMember?.id,
        newEmail: teamDetails?.emailAdress,
      });
    } else {
      setEmailError('Please enter a valid email.');
    }
  };

  const updateMobileNumber = () => {
    const valid = mobileNumberValidate(teamDetails?.mobileNumber);
    if (valid.success) {
      updateMobile({
        workspaceId,
        inviteId: teamMember?.id,
        newMobile: appendCountryCode(teamDetails?.mobileNumber ?? ''),
      });
    } else {
      setPhoneStatus({
        message: 'Please enter a valid phone number.',
        isError: true,
      });
    }
  };

  const saveChanges = () => {
    if (saveActive) {
      updateTeamMember({
        workspaceId,
        userType: teamDetails?.type === 'Member' ? 'M' : teamDetails?.type,
        roleIds: roles,
        inviteId: teamMember?.id,
        teamMemberDetails: {
          employeeName: teamDetails?.fullName,
        },
      });
      if (teamDetails?.emailAdress !== teamMember?.email) {
        updateEmailId();
      }
      if (
        (teamDetails?.mobileNumber ?? '') &&
        (teamMember?.mobile ?? '').replace(/\D/g, '') !==
          appendCountryCode(teamDetails?.mobileNumber ?? '').replace(/\D/g, '')
      ) {
        updateMobileNumber();
      }
    }
  };

  React.useEffect(() => {
    if (updateTeamMemberResponse?.data?.status === 'updated') {
      setToastMessage({
        message: 'Team updated successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
      closeDrawer();
    } else if (updateTeamMemberResponse?.error) {
      setToastMessage({
        //@ts-ignore
        message: updateTeamMemberResponse?.error?.data?.message,
        title: ToastType.ERROR,
      });
      setToast(true);
      closeDrawer();
    }
  }, [updateTeamMemberResponse]);

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <TouchableOpacity
          style={styles.imageStyle}
          // onPress={() => {
          //   isUserAllowedToUpdateTeamMember && pickImage();
          // }}
        >
          {teamMember?.profilePic ? (
            <Image
              style={[
                styles.imageView,
                {
                  backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
                },
              ]}
              source={{
                uri: teamMember?.profilePic,
              }}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.imageView,
                {
                  backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
                },
              ]}
            >
              <Text
                style={{
                  color: '#000',
                  fontSize: 40,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                {imageTitle(teamMember.name, 2)}
              </Text>
            </View>
          )}
          {/* { isUserAllowedToUpdateTeamMember && (
              <View
              style={[
                styles.addImageStyle,
                { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
              ]}
            >
              <Z_SVGS.PencilIcon />
            </View>
          )} */}
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 16,
            marginTop: 10,
            marginBottom: 3,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          User Login ID
        </Text>
        <View style={styles.flexColumn}>
          <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  width: '89%',
                  borderColor: isMobileEdit
                    ? theme.input.border
                    : 'transparent',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: isMobileEdit ? theme.input.placeHolder : '#808285',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                { color: theme.text.primary },
              ]}
              title="Mobile Number*"
              disableFloating
              isMobileNumber
              isCopy
              disabled={!isMobileEdit}
              editable={true}
              keyboardType="numeric"
              maxLength={getPhoneMaxLength()}
              otherTextInputProps={{
                maxLength: getPhoneMaxLength(),
              }}
              value={
                teamDetails?.mobileNumber
                  ? appendCountryCode(teamDetails.mobileNumber)
                  : ''
              }
              onChangeText={(v) => {
                setPhoneStatus({ message: '', isError: false });
                const digitsOnly = (v ?? '').replace(/\D/g, '');
                const dialCodeDigits = (
                  i18nService.getCurrentDialCode() ?? ''
                ).replace(/\D/g, '');
                if (
                  digitsOnly === dialCodeDigits ||
                  digitsOnly.length < dialCodeDigits.length
                ) {
                  setTeamDetails({
                    ...teamDetails,
                    mobileNumber: '',
                  });
                  return;
                }
                const parsed = splitPhoneNumber(
                  digitsOnly ? `+${digitsOnly}` : ''
                );
                const national = (parsed.phone ?? '')
                  .replace(/\D/g, '')
                  .slice(0, getPhoneMaxLength());
                if (/^\d*$/.test(national)) {
                  setTeamDetails({
                    ...teamDetails,
                    mobileNumber: national,
                  });
                }
              }}
              titleActiveSize={14}
              titleInActiveSize={18}
            />
            {isUserAllowedToUpdateTeamMember &&
              teamMember?.userId !== userId &&
              teamMember.inviteType !== 'teamowner' &&
              (isMobileEdit ? (
                getEditStyles(updateMobileNumber)
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    setPhoneStatus({ message: '', isError: false });
                    !_.isUndefined(phoneTimeId) && clearTimeout(phoneTimeId);
                    setIsMobileEdit(true);
                  }}
                >
                  <Z_SVGS.PencilIcon />
                </TouchableOpacity>
              ))}
          </View>
          {!_.isEmpty(phoneStatus.message) && (
            <Text
              style={[
                styles.errorMessage,
                {
                  color: phoneStatus.isError
                    ? colors.redLinearGradient.firstColor
                    : '#6BBE4D',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  marginLeft: phoneStatus.isError ? 0 : 15,
                  marginTop: phoneStatus.isError ? -5 : -15,
                },
              ]}
            >
              {phoneStatus.message}
            </Text>
          )}
        </View>
        <View style={styles.flexColumn}>
          <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  width: '89%',
                  borderColor: isEmailEdit ? theme.input.border : 'transparent',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: isEmailEdit ? theme.input.placeHolder : '#808285',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                {
                  color: theme.text.primary,
                  paddingLeft: 0,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              title="Email Address"
              disableFloating
              isCopy
              value={teamDetails?.emailAdress ?? ''}
              setErrorMessage={setEmailError}
              isEmail
              disabled={!isEmailEdit}
              onChangeText={(v) => {
                setEmailError('');
                setEmailStatus({ message: '', isError: false });
                setTeamDetails({ ...teamDetails, emailAdress: v });
              }}
              titleActiveSize={14}
              titleInActiveSize={18}
            />
            {isUserAllowedToUpdateTeamMember &&
              teamMember?.userId !== userId &&
              teamMember.inviteType !== 'teamowner' &&
              (isEmailEdit ? (
                getEditStyles(updateEmailId)
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    setEmailStatus({ message: '', isError: false });
                    !_.isUndefined(emailTimeId) && clearTimeout(emailTimeId);
                    setIsEmailEdit(true);
                  }}
                >
                  <Z_SVGS.PencilIcon />
                </TouchableOpacity>
              ))}
          </View>
          <Text
            style={[
              styles.errorMessage,
              {
                color:
                  emailStatus.isError || emailError.length > 0
                    ? colors.redLinearGradient.firstColor
                    : '#6BBE4D',
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginLeft:
                  emailStatus.isError || emailError.length > 0 ? 0 : 15,
                marginTop:
                  emailStatus.isError || emailError.length > 0 ? -5 : -15,
              },
            ]}
          >
            {emailError.length > 0 ? emailError : emailStatus.message}
          </Text>
        </View>
        <View
          style={{
            width: '100%',
            height: 1,
            backgroundColor: theme.filter.divider,
            marginVertical: 20,
          }}
        />
        <Text
          style={{
            fontSize: 16,
            marginBottom: 3,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Details
        </Text>
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            {
              // borderColor: isEdit ? theme.input.border : 'transparent',
              borderColor: 'transparent',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            {
              color: isEdit ? theme.input.placeHolder : '#808285',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          textInputStyles={[
            styles.textInputStyle,
            {
              color: theme.text.primary,
              paddingLeft: 0,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          title="Full Name"
          disableFloating
          value={teamDetails?.fullName ?? ''}
          onChangeText={(v) => {
            setIsDisable(false);
            setTeamDetails({ ...teamDetails, fullName: v });
          }}
          disabled={!isEdit}
        />
        <View style={[styles.flexRow, { width: '100%' }]}>
          <View
            style={[
              { flexDirection: 'column', width: '50%', marginRight: '1%' },
            ]}
          >
            <SelectDropDown
              data={userRoleOptions}
              isEditTM={isEdit}
              title="Role*"
              containerOverrideStyle={{
                marginTop: 20,
                marginBottom: 0,
              }}
              containerStyles={[
                styles.selectContainerStyle,
                {
                  width: '98%',
                  marginTop: 0,
                  marginRight: 18,
                  paddingLeft: 13,
                  paddingTop: 0,
                  borderColor: isEdit ? theme.input.border : 'transparent',
                },
              ]}
              multiSelectStyle={{ width: '94%' }}
              optionItemStyle={{
                paddingHorizontal: 16,
                paddingVertical: 4,
              }}
              disabled={!isEdit}
              labelStyles={{
                marginLeft: -6,
                top: 20,
                left: 0,
                color: isEdit ? theme.input.placeHolder : '#808285',
              }}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={roleDropDownShown}
              setShowDropdown={setRoleDropDownShown}
              optionList={teamDetails?.roles}
              multiSelect={true}
              iconStyles={{ marginLeft: -10 }}
              multiOption
              changeSelectedOptions={(v) => {
                setIsDisable(false);
                const list = rolesResponse?.data?.roles
                  ?.filter((x) => v.includes(x?.title))
                  .map((y) => y.id);
                setRoles(list);
                setTeamDetails({ ...teamDetails, roles: v });
              }}
              onOpen={() => {}}
            />
          </View>
          <View style={{ width: '50%' }}>
            <SelectDropDown
              data={workspace?.isSeller ? userTypeOptions : userTypesOpt}
              title="Type"
              textStyles={{
                fontSize: 16,
                paddingLeft: 10,
                marginTop: 0,
              }}
              containerOverrideStyle={{
                marginTop: 20,
                marginBottom: 0,
              }}
              containerStyles={[
                styles.selectContainerStyle,
                {
                  borderColor: isEdit ? theme.input.border : 'transparent',
                  width: '98%',
                  paddingTop: 0,
                },
              ]}
              optionItemStyle={{
                paddingHorizontal: 16,
                paddingVertical: 4,
              }}
              disabled={!isEdit}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={typeDropDownShown}
              setShowDropdown={setTypeDropDownShown}
              selectedValue={teamDetails?.type === 'CFA' ? 'CFA' : 'Member'}
              labelStyles={{
                color: isEdit ? theme.input.placeHolder : '#808285',
              }}
              changeSelected={(v: UserType) => {
                setIsDisable(false);
                setTeamDetails({ ...teamDetails, type: v });
              }}
              onOpen={() => {}}
            />
          </View>
        </View>
      </View>
      {isUserAllowedToUpdateTeamMember &&
        teamMember?.userId !== userId &&
        teamMember.inviteType !== 'teamowner' && (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={isEdit ? 'Save Changes' : 'Edit Details'}
              onPress={() => {
                !isEdit ? setIsEdit(true) : saveChanges();
              }}
              disabled={isEdit ? isDisable : false}
              gradientColors={
                isEdit
                  ? getGradientColors()
                  : Object.values(theme.gradientButton)
              }
              textStyle={[
                styles.buttonText,
                { fontFamily: theme.fontConfig.regular.fontFamily },
              ]}
            />
          </View>
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // height: '83.5%',
    flex: 1,
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: 100,
    height: 100,
    marginBottom: 10,
    marginTop: 5,
  },
  imageView: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#E0D2F1',
    marginBottom: 5,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    // borderWidth: 1,
    height: 50,
    borderRadius: 8,
    marginTop: 12,
    width: '100%',
    paddingTop: 20,
    zIndex: 0,
    marginBottom: 20,
  },
  addImageStyle: {
    position: 'absolute',
    bottom: 4,
    right: -4,
    backgroundColor: '#DFE0E0',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderStyle: 'solid',
  },
  textInputStyle: {
    fontSize: 16,
  },
  placeholderTextstyle: {
    marginTop: -5,
  },
  selectContainerStyle: {
    height: 50,

    marginTop: 0,
    paddingRight: 6,
  },
  dropDownContainerStyles: {
    width: 215,
    borderColor: '#29346280',
    zIndex: 10,
  },
  flexRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  button: { height: 56, width: '100%' },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 12,
  },
});

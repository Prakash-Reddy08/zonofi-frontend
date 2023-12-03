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
  getUserData,
  useAddSupportUserMutation,
  useLazyGetUserSupportListQuery,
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
import { pickImagesWeb, useGetIsUserPermitted } from '@zonofi/seller-utilities';
import {
  ThemeContext,
  imageTitle,
  Button,
  fontConfig,
  colors,
} from '@zonofi/shared';

import { Z_SVGS } from '@zonofi/seller-design-system';
import _, { stubFalse } from 'lodash';
import Icon from 'react-native-easy-icon';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import SelectDropDown from 'libs/seller/components/src/lib/Settings/selectDropDown';
import { FloatingTextInput } from '@zonofi/seller-components';

interface SupportUserDetails {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
  actionType: string;
}
interface TeamDetails {
  fullName?: string;
  lastName?: string;
  mobileNumber: string;
  emailAdress: string;
  roles: string[];
  type: UserType;
}
interface ToastObj {
  title: ToastType;
  message: string;
}

enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
}

export const SupportUserDetails: React.FC<SupportUserDetails> = ({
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
    fullName: `${teamMember?.firstName ? teamMember?.firstName : ''} ${
      teamMember?.lastName ? teamMember?.lastName : ''
    }`,
    mobileNumber: teamMember?.mobile?.slice(3, teamMember?.mobile?.length),
    emailAdress: teamMember?.email,
    roles:
      teamMember?.teamMemberRole?.length > 0
        ? teamMember?.teamMemberRole
            ?.map((x) => x?.title)
            ?.filter((y) => y?.length > 0)
        : ['Member'],
    type: teamMember?.userType,
  });
  const [isEmailEdit, setIsEmailEdit] = useState(false);
  const [isMobileEdit, setIsMobileEdit] = useState(false);
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const [editUser, userEditedResponse] = useAddSupportUserMutation();
  const [fetchsupportList, userSupportListResponse] =
    useLazyGetUserSupportListQuery();

  // const userTypeOptions = ['CFA', 'Sales', 'Member'];
  const userTypeOptions = ['CFA', 'Member'];
  const userTypesOpt = ['Member'];
  const userRoleOptions = rolesResponse?.data?.roles?.map((x) => x?.title);
  const pickImage = async () => {
    const media = await pickImagesWeb();
  };
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const getGradientColors = () => {
    return isDisable ? ['#999', '#999'] : ['#4481B4', '#22415A'];
  };
  React.useEffect(() => {
    if (!_.isEmpty(emailStatus?.message)) {
      const emailTimerId = setTimeout(
        () => setEmailStatus({ message: '', isError: false }),
        15000
      );
      setEmailTimeId(emailTimerId);
    }
  }, [emailStatus]);

  React.useEffect(() => {
    if (!_.isEmpty(phoneStatus?.message)) {
      const phoneTimerId = setTimeout(
        () => setPhoneStatus({ message: '', isError: false }),
        15000
      );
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
        teamMember?.mobile?.slice(3, teamMember?.mobile?.length) !==
          teamDetails?.mobileNumber &&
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

  React.useEffect(() => {
    if (userEditedResponse?.data?.responseStatus === 'SUCCESS') {
      setIsEdit(false);
      fetchsupportList('');
    } else if (userEditedResponse?.error) {
      // setPopupActive(true);
      setToastMessage({
        title: ToastType.ERROR,
        //@ts-ignore
        message: userEditedResponse?.error?.data?.message,
      });
      //@ts-ignore
      if (userEditedResponse?.error?.data?.message?.includes('phone')) {
        // setPhoneError('phone number already exist');
      } else if (
        //@ts-ignore
        userEditedResponse?.error?.data?.message?.includes('email')
      )
        setEmailError('email ID already exist');
    }
  }, [userEditedResponse]);

  const onEdit = () => {
    const newWorkspaceRolesList = teamMember?.workspaceRoles.map((item) => {
      return {
        workspaceId: item.workspace?.id,
        endDate: item.endDate,
        roles: [item.workspaceRole?.slug],
        startDate: item.startDate,
        userType: item.userType,
        CFAId: item.CFAId,
      };
    });
    const body = {
      firstName: teamDetails?.fullName,
      mobile: teamMember?.mobile,
      role: 'support',
      email: teamMember?.email ? teamMember?.email : '',
      userId: teamMember?.id ? teamMember?.id : '',
      workspaceRoles: newWorkspaceRolesList,
    };
    editUser(body);
  };

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const hasTwoAlphabets = (inputString) => {
    let alphabetCount = 0;
    for (let i = 0; i < inputString?.length; i++) {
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

  const renderStatus = (inviteStatus: InviteStatus) => {
    switch (inviteStatus) {
      case InviteStatus.ACCEPT:
        return (
          <Image
            source={{ uri: Z_SVGS.Approval }}
            style={{ height: 12, width: 12 }}
          />
        );
      case InviteStatus.PENDING:
        return (
          <Image
            source={{ uri: Z_SVGS.SandTimer }}
            style={{ height: 12, width: 12 }}
          />
        );
      case InviteStatus.NOT_INVITED:
        return (
          <Image
            source={{ uri: Z_SVGS.PauseBotton }}
            style={{ height: 12, width: 12 }}
          />
        );
      default:
        return null;
    }
  };

  const renderMemberStatus = (inviteStatus: string) => {
    switch (inviteStatus) {
      case InviteStatus.ACCEPT:
        return 'Accepted';
      case InviteStatus.NOT_INVITED:
        return 'Not Invited';
      case InviteStatus.PENDING:
        return 'Pending';
      default:
        return '';
    }
  };

  const getEditStyles = (confirm) => (
    <TouchableOpacity
      onPress={() => confirm()}
      style={{
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 5,
      }}
    >
      <Icon
        name="checkcircle"
        type="antdesign"
        size={20}
        color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
        style={{ marginLeft: 0 }}
      />
      <Text
        style={{
          color: theme?.enableEdit ? colors?.manatee.color : '#4481B4',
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
    if (arr1?.length !== arr2?.length) {
      return false;
    }
    for (let i = 0; i < arr1?.length; i++) {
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
    if (teamDetails?.mobileNumber?.length === 10) {
      updateMobile({
        workspaceId,
        inviteId: teamMember?.id,
        newMobile: `${teamMember?.mobile?.slice(0, 3)}${
          teamDetails?.mobileNumber
        }`,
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
        userType: teamDetails?.type,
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
        teamDetails?.mobileNumber !==
        teamMember?.mobile?.slice(3, teamMember?.mobile?.length)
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
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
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
                  {imageTitle(teamMember.firstName, 2)}
                </Text>
              </View>
            )}
            {isUserAllowedToUpdateTeamMember && (
              <View
                style={[
                  styles.addImageStyle,
                  { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
                ]}
              >
                <Z_SVGS.PencilIcon />
              </View>
            )}
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 14,
              marginBottom: 14,
              color: theme.enableEdit ? '#9295A5' : theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
            }}
          >
            Details
          </Text>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: 32,
              justifyContent: 'space-between',
            }}
          >
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: isEdit ? theme.input.border : 'transparent',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontWeight: 800,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: isEdit ? theme.input.placeHolder : '#808285',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                },
              ]}
              // placeHolderText="Enter Full Name"
              title="Full Name*"
              value={teamDetails?.fullName ?? ''}
              onChangeText={(v) => {
                setIsDisable(false);
                setTeamDetails({ ...teamDetails, fullName: v });
              }}
              titleActiveSize={14}
              titleInActiveSize={18}
              disabled={!isEdit}
            />
            {isEdit ? (
              getEditStyles(onEdit)
            ) : (
              <TouchableOpacity
                onPress={() => {
                  !isEdit ? setIsEdit(true) : onEdit();
                }}
              >
                <Z_SVGS.PencilIcon />
              </TouchableOpacity>
            )}
          </div>

          <View style={[styles.flexRow, { width: '100%' }]}>
            <View
              style={[
                {
                  flexDirection: 'column',
                  width: '80%',
                  marginRight: '1%',
                  marginTop: 10,
                },
              ]}
            >
              <View>
                <Text
                  style={{
                    fontSize: 12,
                    color: '#808285',
                    width: 70,
                    backgroundColor: theme.enableEdit
                      ? '#1c1d27'
                      : theme.primary,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    paddingHorizontal: 2,
                    marginBottom: -20,
                    marginLeft: 14,
                    zIndex: 42000,
                  }}
                >
                  Invitation
                </Text>
              </View>
              <View>
                <Text
                  style={[
                    styles.statusText,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      marginTop: 20,
                      marginLeft: 16,
                      fontSize: 16,
                    },
                  ]}
                >
                  {renderMemberStatus(
                    teamMember?.inviteStatus ? teamMember?.inviteStatus : 'A'
                  )}
                  <Text style={{ marginLeft: 4, marginTop: 4 }}>
                    {renderStatus(
                      teamMember?.inviteStatus
                        ? teamMember?.inviteStatus
                        : InviteStatus.ACCEPT
                    )}
                  </Text>
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: theme.filter.divider,
              marginVertical: 20,
              marginTop: 30,
            }}
          />
          <Text
            style={{
              fontSize: 14,
              marginTop: 8,
              marginBottom: 14,
              color: theme.enableEdit ? '#9295A5' : theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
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
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    marginBottom: !_.isEmpty(phoneStatus.message) ? 20 : 15,
                  },
                ]}
                placeholderTextstyle={[
                  styles.placeholderTextstyle,
                  {
                    color: isMobileEdit ? theme.input.placeHolder : '#808285',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
                textInputStyles={[
                  styles.textInputStyle,
                  { color: ' #1D1D22', fontSize: 16 },
                ]}
                // placeHolderText="Enter Mobile Number"
                title="Mobile Number*"
                isMobileNumber
                countryCode={'+91 '}
                // isCopy
                disabled={!isMobileEdit}
                editable={true}
                keyboardType="numeric"
                value={teamDetails?.mobileNumber ?? ''}
                onChangeText={(v) => {
                  setPhoneStatus({ message: '', isError: false });
                  const phone = v.match(/\d+/g) || [];
                  let number = phone[0] || '';
                  if (number.length >= 10) {
                    number = number.substring(0, 10);
                  }
                  setTeamDetails({ ...teamDetails, mobileNumber: number });
                }}
                titleActiveSize={14}
                titleInActiveSize={18}
              />
              {/* {isMobileEdit ? (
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
            )} */}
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
                    borderColor: isEmailEdit
                      ? theme.input.border
                      : 'transparent',
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  },
                ]}
                placeholderTextstyle={[
                  styles.placeholderTextstyle,
                  {
                    color: isEmailEdit ? theme.input.placeHolder : '#808285',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
                textInputStyles={[
                  styles.textInputStyle,
                  { color: ' #1D1D22', fontSize: 16 },
                ]}
                // placeHolderText="Enter Email Address"
                title="Email Address"
                // isCopy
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
              {/* {isEmailEdit ? (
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
            )} */}
            </View>
            {/* <Text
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
          </Text> */}
          </View>
        </View>
      </View>
    </div>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: 100,
    height: 100,
    marginBottom: 25,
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
    borderWidth: 1,
    height: 50,
    borderRadius: 8,
    width: '80%',
    zIndex: 0,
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

    marginTop: 20,
    paddingRight: 6,
  },
  dropDownContainerStyles: {
    width: 215,
    borderColor: '#29346280',
    zIndex: 420000000,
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
  statusText: {
    color: '#1D1D22',
    fontSize: 16,
  },
});

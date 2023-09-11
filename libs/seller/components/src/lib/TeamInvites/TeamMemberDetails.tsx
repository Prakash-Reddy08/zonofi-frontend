import React, { useContext, useState } from 'react';
import {
  TeamMember,
  UserType,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';
import { ToastType } from '@zonofi/seller-design-system';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { pickImagesWeb } from '@zonofi/seller-utilities';
import {
  ThemeContext,
  imageTitle,
  Button,
  fontConfig,
  colors,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import SelectDropDown from '../Settings/selectDropDown';
import FloatingTextInput from '../FloatingTextInput';
import _ from 'lodash';
interface TeamMembersDetails {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [roleDropDownShown, setRoleDropDownShown] = useState(false);
  const [typeDropDownShown, setTypeDropDownShown] = useState(false);
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [isEdit, setIsEdit] = useState(false);
  const [saveActive, setSaveActive] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [roles, setRoles] = useState<string[]>();
  const workspace = useAppSelector(getWorkspace);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [teamDetails, setTeamDetails] = useState<TeamDetails>({
    fullName: teamMember?.name,
    mobileNumber: teamMember?.mobile,
    emailAdress: teamMember?.email,
    roles: [
      teamMember?.teamMemberRole?.length > 0
        ? teamMember?.teamMemberRole[0]?.title
        : 'Member',
    ],
    type: teamMember?.userType,
  });
  const [isEmailEdit, setIsEmailEdit] = useState(false);
  const [isMobileEdit, setIsMobileEdit] = useState(false);

  // const userTypeOptions = ['CFA', 'Sales', 'Member'];
  const userTypeOptions = ['CFA', 'Member'];
  const userTypesOpt = ['Member (Default)'];
  const userRoleOptions = rolesResponse?.data?.roles?.map((x) => x?.title);
  const pickImage = async () => {
    const media = await pickImagesWeb();
  };

  React.useEffect(() => {
    const obj = rolesResponse?.data?.roles
      ?.filter(
        (x) => x?.title?.toLowerCase() === teamMember?.userRole?.toLowerCase()
      )
      .map((y) => y.id);
    setRoles(obj);
  }, [rolesResponse]);

  React.useEffect(() => {
    if (
      teamDetails?.fullName?.length > 1 &&
      teamDetails.mobileNumber?.length >= 10 &&
      teamDetails.emailAdress?.length > 5 &&
      !_.isEmpty(teamDetails?.roles) &&
      !_.isEmpty(teamDetails?.type)
    ) {
      setSaveActive(true);
    } else {
      setSaveActive(false);
    }
  }, [teamDetails]);

  React.useEffect(() => {
    getRoles({});
  }, []);

  const saveChanges = () => {
    if (saveActive) {
      updateTeamMember({
        workspaceId,
        email: teamDetails?.emailAdress,
        phone: `${teamDetails?.mobileNumber}`,
        userType: teamDetails?.type,
        roleIds: roles,
        inviteId: teamMember?.id,
        teamMemberDetails: {
          employeeName: teamDetails?.fullName,
        },
      });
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
          onPress={() => {
            pickImage();
          }}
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

          <View
            style={[
              styles.addImageStyle,
              { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
            ]}
          >
            <Z_SVGS.PencilIcon />
          </View>
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 16,
            marginTop: 12,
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
              borderColor: isEdit ? theme.input.border : 'transparent',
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
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            { color: theme.text.primary },
          ]}
          // placeHolderText="Enter Full Name"
          title="Full Name"
          value={teamDetails?.fullName ?? ''}
          onChangeText={(v) => setTeamDetails({ ...teamDetails, fullName: v })}
          titleActiveSize={14}
          titleInActiveSize={18}
          disabled={!isEdit}
        />
        <View style={styles.flexRow}>
          <View style={{ flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 14,
                color: theme.text.primary,
                width: 40,
                backgroundColor: theme.enableEdit ? '#1c1d27' : theme.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingHorizontal: 2,
                marginBottom: -20,
                marginLeft: 14,
                zIndex: 42000,
              }}
            >
              Role*
            </Text>
            <SelectDropDown
              data={userRoleOptions}
              title=""
              containerStyles={[
                styles.selectContainerStyle,
                {
                  marginTop: 20,
                  marginRight: 18,
                  paddingLeft: 13,
                  borderColor: isEdit ? theme.input.border : 'transparent',
                },
              ]}
              disabled={!isEdit}
              labelStyles={{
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
                const list = rolesResponse?.data?.roles
                  ?.filter((x) => v.includes(x?.title))
                  .map((y) => y.id);
                setRoles(list);
                setTeamDetails({ ...teamDetails, roles: v });
              }}
              onOpen={() => {}}
            />
          </View>

          <SelectDropDown
            data={workspace?.isSeller ? userTypeOptions : userTypesOpt}
            title="Type"
            containerStyles={[
              styles.selectContainerStyle,
              { borderColor: isEdit ? theme.input.border : 'transparent' },
            ]}
            disabled={!isEdit}
            dropDownContainerStyles={[styles.dropDownContainerStyles]}
            showDropdown={typeDropDownShown}
            setShowDropdown={setTypeDropDownShown}
            selectedValue={teamDetails?.type}
            labelStyles={{
              color: isEdit ? theme.input.placeHolder : '#808285',
            }}
            changeSelected={(v: UserType) => {
              setTeamDetails({ ...teamDetails, type: v });
            }}
            onOpen={() => {}}
          />
        </View>
        <View
          style={{
            width: '100%',
            height: 1,
            backgroundColor: theme.filter.divider,
            marginVertical: 10,
          }}
        />
        <Text
          style={{
            fontSize: 16,
            marginTop: 12,
            marginBottom: 3,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          User Login ID
        </Text>
        <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              {
                width: '90%',
                borderColor: isMobileEdit ? theme.input.border : 'transparent',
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
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              { color: theme.text.primary },
            ]}
            // placeHolderText="Enter Mobile Number"
            title="Mobile Number"
            disabled={!isMobileEdit}
            editable={true}
            keyboardType="numeric"
            value={teamDetails?.mobileNumber ?? ''}
            onChangeText={(v) =>
              setTeamDetails({ ...teamDetails, mobileNumber: v })
            }
            titleActiveSize={14}
            titleInActiveSize={18}
          />
          <TouchableOpacity onPress={() => setIsMobileEdit(true)}>
            <Z_SVGS.PencilIcon />
          </TouchableOpacity>
        </View>
        <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              {
                width: '90%',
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
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              { color: theme.text.primary },
            ]}
            // placeHolderText="Enter Email Address"
            title="Email Address"
            value={teamDetails?.emailAdress ?? ''}
            disabled={!isEmailEdit}
            onChangeText={(v) =>
              setTeamDetails({ ...teamDetails, emailAdress: v })
            }
            titleActiveSize={14}
            titleInActiveSize={18}
          />
          <TouchableOpacity onPress={() => setIsEmailEdit(true)}>
            <Z_SVGS.PencilIcon />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={isEdit ? 'Save Changes' : 'Edit Details'}
          onPress={() => {
            !isEdit ? setIsEdit(true) : saveChanges();
          }}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '83.5%',
    width: '100%',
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
    borderWidth: 1,
    height: 50,
    borderRadius: 8,
    marginTop: 12,
    width: '100%',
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
    width: 215,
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
  button: { height: 56, width: '100%' },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});

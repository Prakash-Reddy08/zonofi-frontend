import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import Popup from 'reactjs-popup';
import FloatingTextInput from '../FloatingTextInput';
import SelectDropDown from '../Settings/selectDropDown';
import _ from 'lodash';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Toast } from '@zonofi/seller-design-system';
interface TeamInvitesHeaderProps {
  setSearchInput: (text: string) => void;
  userCount: number;
  handleKeyDown: () => void;
  handleSearchInput: () => void;
  searchInput: string;
  fetchTeams: () => void;
}
interface TeamDetails {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
  role: string;
  type: string;
  employeeCode: string;
}

export const TeamInvitesHeader: React.FC<TeamInvitesHeaderProps> = ({
  setSearchInput,
  handleKeyDown,
  userCount,
  handleSearchInput,
  searchInput,
  fetchTeams,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme2 = useTheme() as any;
  const [openModal, setOpenModal] = useState(false);
  const [saveActive, setSaveActive] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [teamDetails, setTeamDetails] = useState<TeamDetails>({
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
    role: 'Member',
    type: 'Member (Default)',
    employeeCode: '',
  });
  const [toast, setToast] = useState(false);
  const userTypeOptions = ['Member (Default)', 'CFA', 'Sales'];

  const [roleDropDownShown, setRoleDropDownShown] = useState(false);
  const [typeDropDownShown, setTypeDropDownShown] = useState(false);
  const inputRef = useRef(null) as any;
  const popupRef = useRef() as any;
  const [popupActive, setPopupActive] = useState(true);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [role, setRole] = useState('');
  const [isCreated, setIsCreated] = useState(false);

  const userRoleOptions = rolesResponse?.data?.roles?.map((x) => x?.title);

  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef?.current?.focus();
    getRoles({});
  }, []);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };


  const handleEmailValidation = () => {
    if (validateEmail(teamDetails.emailAdress)) {
      return true
    } else {
      Alert.alert('Invalid Email', 'Please enter a valid email.');
      return false
    }
  }

  useEffect(() => {
    if (
      teamDetails?.fullName?.length > 2 &&
      teamDetails.mobileNumber?.length === 10 &&
      handleEmailValidation() &&
      teamDetails?.employeeCode?.length > 3 &&
      !_.isEmpty(teamDetails?.role) &&
      !_.isEmpty(teamDetails?.type)
    ) {
      setSaveActive(true);
    } else {
      setSaveActive(false);
    }
  }, [teamDetails]);

  useEffect(() => {
    if (!roleDropDownShown && !typeDropDownShown) {
      setPopupActive(true);
    }
  }, [roleDropDownShown, typeDropDownShown]);

  const saveChanges = () => {
    if (saveActive) {
      updateTeamMember({
        workspaceId,
        email: teamDetails?.emailAdress,
        phone: `091${teamDetails?.mobileNumber}`,
        userType: teamDetails?.type === 'Member (Default)' ? 'Member' : teamDetails?.type,
        roleIds: [role],
        teamMemberDetails: {
          employeeName: teamDetails?.fullName,
          employeeCode: teamDetails?.employeeCode,
        },
      });
    }
  };

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
  };

  React.useEffect(() => {
    if (updateTeamMemberResponse?.data?.status === 'created') {
      fetchTeams();
      setPopupActive(true);
      setIsCreated(true);
      // setOpenModal(false);
    }
  }, [updateTeamMemberResponse]);

  const renderContent = (header: string, text: string, isIcon: boolean) => {
    return (
      <View style={[styles.flexColumn, { marginTop: 13 }]}>
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {header}
        </Text>
        <View style={[styles.flexRow]}>
          <Text
            style={{
              color: theme.enableEdit ? theme.text.primary : '#808285',
              fontSize: 12,
              marginTop: 2,
              marginRight: 6,
            }}
          >
            {text}
          </Text>
          <TouchableOpacity
            onPress={() => handleCopy(text)}
            style={{ height: 20, width: 20, marginTop: 5 }}
          >
            {isIcon && (
              <Image source={{ uri: Z_SVGS.Copy }} style={styles.iconStyles} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const inviteSuccessPopup = () => {
    return (
      <View
        style={[
          styles.modalContainer,
          {
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
            height: 330,
          },
        ]}
      >
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          You have successfully created member
        </Text>
        <Text
          style={{
            color: theme.enableEdit ? theme.text.primary : '#808285',
            fontSize: 12,
            marginTop: 2,
          }}
        >
          Share the below credentials with your team member to access the
          PharmConnect.
        </Text>
        {renderContent('Login URL', 'https://app.pharmconnect.com', true)}
        {renderContent(
          'Mobile Number (Login Id)',
          teamDetails.mobileNumber,
          true
        )}
        {renderContent(
          'Email Address (Login Id)',
          teamDetails.emailAdress,
          true
        )}
        {renderContent('Role', teamDetails.role, false)}
      </View>
    );
  };

  const renderButton = (text: string, height: number, width: number) => {
    const gradientColor = saveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={[styles.linearGradient, { height, width, marginTop: -10 }]}
      >
        <Button
          uppercase={false}
          style={[styles.button, { height, width, zIndex: 420000 }]}
          disabled={false}
          onPress={() => {
            saveChanges();
          }}
        >
          <Text style={{ color: '#fff', letterSpacing: 0 }}>{text}</Text>
        </Button>
      </LinearGradient>
    );
  };
  const renderTeamInvitesPopup = () => {
    return (
      <View
        style={[
          styles.modalContainer,
          {
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
          },
        ]}
      >
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          Add Team Member
        </Text>
        <Text
          style={{
            color: theme.enableEdit ? theme.text.primary : '#808285',
            fontSize: 12,
            marginTop: 2,
          }}
        >
          Get started by entering the team details you want to create.
        </Text>
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            {
              borderColor: theme.input.border,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            {
              color: theme.input.placeHolder,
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
          title="Full Name*"
          value={teamDetails?.fullName ?? ''}
          onChangeText={(v) => setTeamDetails({ ...teamDetails, fullName: v })}
          titleActiveSize={14}
          titleInActiveSize={18}
        />
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            {
              borderColor: theme.input.border,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            {
              color: theme.input.placeHolder,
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
          isMobileNumber
          title="Mobile Number*"
          disabled={false}
          countryCode={'+91 '}
          editable={true}
          keyboardType="numeric"
          value={teamDetails?.mobileNumber ?? ''}
          onChangeText={(v) => {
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
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            {
              borderColor: theme.input.border,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            {
              color: theme.input.placeHolder,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            theme2.fonts.regular,
            styles.textInputStyle,
            { color: theme.text.primary },
          ]}
          // placeHolderText="Enter Email Address"
          title="Email Address*"
          value={teamDetails?.emailAdress ?? ''}
          onChangeText={(v) =>
            setTeamDetails({ ...teamDetails, emailAdress: v })
          }
          titleActiveSize={14}
          titleInActiveSize={18}
        />
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            {
              borderColor: theme.input.border,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            {
              color: theme.input.placeHolder,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            theme2.fonts.regular,
            styles.textInputStyle,
            { color: theme.text.primary },
          ]}
          // placeHolderText="Enter Email Address"
          title="Employee Code*"
          value={teamDetails?.employeeCode ?? ''}
          onChangeText={(v) =>
            setTeamDetails({ ...teamDetails, employeeCode: v })
          }
          titleActiveSize={14}
          titleInActiveSize={18}
        />
        <SelectDropDown
          data={userRoleOptions}
          title="Role*"
          containerStyles={[styles.selectContainerStyle, { marginTop: 20 }]}
          disabled={false}
          dropDownContainerStyles={[styles.dropDownContainerStyles]}
          showDropdown={roleDropDownShown}
          setShowDropdown={setRoleDropDownShown}
          selectedValue={teamDetails?.role}
          changeSelected={(v) => {
            const obj = rolesResponse?.data?.roles?.find((x) => x?.title === v);
            setTeamDetails({ ...teamDetails, role: v });
            setRole(obj?.id);
          }}
          onOpen={() => setPopupActive(false)}
        />
        <SelectDropDown
          data={userTypeOptions}
          title="Type*"
          containerStyles={[styles.selectContainerStyle, { marginBottom: 0 }]}
          disabled={false}
          dropDownContainerStyles={[styles.dropDownContainerStyles]}
          showDropdown={typeDropDownShown}
          setShowDropdown={setTypeDropDownShown}
          selectedValue={teamDetails?.type}
          changeSelected={(v) => {
            setTeamDetails({ ...teamDetails, type: v });
          }}
          onOpen={() => setPopupActive(false)}
        />
        <TouchableOpacity style={{ height: 44, width: 298 }}>
          {renderButton('Create', 44, 298)}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.flexColumn}>
        <Text
          style={[
            styles.text,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          + Add Member
        </Text>
        <Text
          style={[
            styles.text2,
            {
              color: theme.enableEdit ? theme.text.primary : '#808285',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >{`${userCount} Users`}</Text>
      </View>
      <View style={styles.flexRow}>
        <View style={[styles.searchContainer]}>
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            style={{ marginRight: 10 }}
            color={colors.gray.primary}
          />
          <TextInput
            style={{
              width: '90%',
              fontSize: 14,
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
            }}
            value={searchInput}
            onKeyPress={(e) => e.nativeEvent.key === 'Enter' && handleKeyDown()}
            onChangeText={(text) => setSearchInput(text)}
            ref={inputRef}
            placeholder={'Search by name and mobile number'}
            placeholderTextColor={
              theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
            }
          />
          {searchInput?.length > 2 && (
            <TouchableOpacity
              style={styles.circle}
              onPress={() => {
                handleSearchInput();
              }}
            >
              <Icon
                type="entypo"
                name="cross"
                size={14}
                color={colors.white.color}
              />
            </TouchableOpacity>
          )}
        </View>
        <Popup
          ref={popupRef}
          trigger={
            <View style={{ marginRight: 30 }}>
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={[styles.linearGradient, { height: 36, width: 135 }]}
              >
                <View style={[styles.button2]}>
                  <Text style={{ color: '#fff', letterSpacing: 0 }}>
                    + Add Member
                  </Text>
                </View>
              </LinearGradient>
            </View>
          }
          open={openModal}
          onOpen={() => setOpenModal(true)}
          onClose={() => {
            setOpenModal(false);
            if (isCreated) {
              setIsCreated(false);
              setTeamDetails({
                fullName: '',
                mobileNumber: '',
                emailAdress: '',
                role: '',
                type: '',
                employeeCode: '',
              });
            }
          }}
          closeOnDocumentClick={popupActive}
          position={['bottom right', 'bottom left', 'top center']}
          contentStyle={{ zIndex: 420000 }}
        >
          {isCreated ? inviteSuccessPopup() : renderTeamInvitesPopup()}
        </Popup>
      </View>
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={'SUCCESS'}
        description={'Created memeber successfully'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 10,
  },
  flexColumn: {
    flexDirection: 'column',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
  },
  text2: {
    fontSize: 16,
  },
  searchContainer: {
    borderWidth: 1,
    borderColor: '#C9CCD680',
    flexDirection: 'row',
    borderRadius: 6,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 284,
    height: 36,
    marginRight: 20,
  },
  linearGradient: {
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    height: 36,
    borderRadius: 6,
    justifyContent: 'center',
  },
  button2: {
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    height: 36,
    width: 135,
  },
  modalContainer: {
    elevation: 3, // Android elevation
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    height: 533,
    width: 330,
    borderRadius: 8,
    flexDirection: 'column',
    padding: 20,
  },
  placeholderTextstyle: {
    marginTop: -5,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: 8,
    marginTop: 12,
    width: 298,
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: 16,
  },
  selectContainerStyle: {
    height: 50,
    width: 298,
    // marginTop: 16,
  },
  dropDownContainerStyles: {
    width: 298,
    borderColor: '#29346280',
    zIndex: 420000000,
  },
  circle: {
    marginHorizontal: 5,
    height: 15,
    width: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.manatee.color,
  },
  iconStyles: {
    width: 13,
    height: 16,
  },
});

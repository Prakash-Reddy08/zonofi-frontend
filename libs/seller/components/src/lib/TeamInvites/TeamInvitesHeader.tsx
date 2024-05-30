import {
  ThemeContext,
  colors,
  fontConfig,
  textInputValidate,
} from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import Popup from 'reactjs-popup';
import FloatingTextInput from '../FloatingTextInput';
import { SelectDropDown, getTag } from '../MyAccount/selectDropDown';
import _ from 'lodash';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ToastObj } from './TeamInviteList';
import {
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
  getWorkspaceId,
  useAppSelector,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { OutlinedInput, TextField } from '@mui/material';

interface TeamInvitesHeaderProps {
  setSearchInput: (text: string) => void;
  userCount: number;
  handleKeyDown: () => void;
  handleSearchInput: () => void;
  searchInput: string;
}
interface TeamDetails {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
  roles: string[];
  type: string;
  employeeCode: string;
}

export const TeamInvitesHeader: React.FC<TeamInvitesHeaderProps> = ({
  setSearchInput,
  handleKeyDown,
  userCount,
  handleSearchInput,
  searchInput,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const theme2 = useTheme() as any;
  const [openModal, setOpenModal] = useState(false);
  const [saveActive, setSaveActive] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspace = useAppSelector(getWorkspace);
  const userRole = workspace?.role;
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const [teamDetails, setTeamDetails] = useState<TeamDetails>({
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
    roles: ['Member'],
    type: workspace?.isSeller ? '' : 'Member (Default)',
    employeeCode: '',
  });
  const [toast, setToast] = useState(false);
  const userTypeOptions = ['CFA', 'Sales', 'Member'];
  // const userTypeOptions = ['CFA', 'Member'];
  const userTypesOpt = ['Member (Default)'];
  const [toastMessage, setToastMessage] = useState<ToastObj>();

  const [divisionsDropDownShown, setDivisionsDropDownShown] = useState(false);
  const [CFADropDownShown, setCFADropDownShown] = useState(false);
  const [roleDropDownShown, setRoleDropDownShown] = useState(false);
  const [typeDropDownShown, setTypeDropDownShown] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedCFA, setSelectedCFA] = useState('');
  const [divisionsList, setDivisionsList] = useState<string[]>([]);
  const [CFAList, setCFAList] = useState<string[]>([]);
  const [divisions, setDivisions] = useState([]);
  const [CFA, SetCFA] = useState([]);
  const [divisionSearchInput, setDivisionSearchInput] = useState('');
  const [CFASearchInput, setCFASearchInput] = useState('');
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [fetchCFA, CFAResponse] = useLazyGetAllLocationsQuery();
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const inputRef = useRef(null) as any;
  const popupRef = useRef() as any;
  const [popupActive, setPopupActive] = useState(true);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [roles, setRoles] = useState<string[]>([]);
  const [isCreated, setIsCreated] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const [selectedCFAS, setSelectedCFAS] = useState<string[]>([]);

  const userRoleOptions = rolesResponse?.data?.roles
    ?.map((x) => x?.title)
    ?.filter((y) => y === 'Member' || y === 'Admin');

  useEffect(() => {
    if (rolesResponse?.data?.roles) {
      const id = rolesResponse?.data?.roles?.find((x) =>
        teamDetails?.roles?.includes(x?.title)
      ).id;
      setRoles([id]);
    }
  }, [rolesResponse]);

  useEffect(() => {
    inputRef?.current?.focus();
    if (workspace?.isSeller !== null && workspace?.isBuyer !== null) {
      getRoles({ isSeller: workspace?.isSeller, isBuyer: workspace?.isBuyer });
    } else if (workspace?.isSeller !== null) {
      getRoles({ isSeller: workspace?.isSeller });
    } else if (workspace?.isBuyer !== null) {
      getRoles({ isBuyer: workspace?.isBuyer });
    }

    fetchDivisions({ workspaceId: workspaceId });
    fetchCFA({ workspaceId: workspaceId });
  }, []);

  React.useEffect(() => {
    if (divisionsResponse?.data?.divisions && divisionsResponse?.isSuccess) {
      setDivisionsList(divisionsResponse?.data?.divisions?.map((y) => y.name));
    }
  }, [divisionsResponse]);

  React.useEffect(() => {
    if (CFAResponse?.data?.cfas && CFAResponse?.isSuccess) {
      setCFAList(CFAResponse?.data?.cfas?.map((x) => x.supplierName));
    }
  }, [CFAResponse]);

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
      return true;
    } else {
      Alert.alert('Invalid Email', 'Please enter a valid email.');
      return false;
    }
  };

  const validateCFA = () => {
    const isCfa = teamDetails?.type === 'CFA' ? selectedCFAS?.length > 0 : true;
    return isCfa;
  };
  const validateDivision = () => {
    const isDivision =
      teamDetails?.type === 'Sales' ? selectedDivisions?.length > 0 : true;
    return isDivision;
  };

  useEffect(() => {
    console.log(
      'teamDetails I am changing too',
      teamDetails,
      saveActive,
      'Is Save Active'
    );
    if (
      teamDetails?.fullName?.length > 2 &&
      teamDetails.mobileNumber?.length === 10 &&
      handleEmailValidation() &&
      teamDetails?.employeeCode?.length > 3 &&
      !_.isEmpty(teamDetails?.roles) &&
      !_.isEmpty(teamDetails?.type) &&
      validateCFA() &&
      validateDivision()
    ) {
      setSaveActive(true);
    } else {
      setSaveActive(false);
    }
  }, [teamDetails, selectedCFAS, selectedDivisions]);

  useEffect(() => {
    if (
      !roleDropDownShown &&
      !typeDropDownShown &&
      !divisionsDropDownShown &&
      !CFADropDownShown
    ) {
      setPopupActive(true);
    }
  }, [
    roleDropDownShown,
    typeDropDownShown,
    divisionsDropDownShown,
    CFADropDownShown,
  ]);

  const saveChanges = () => {
    if (saveActive) {
      updateTeamMember({
        workspaceId,
        email: teamDetails?.emailAdress,
        phone: `091${teamDetails?.mobileNumber}`,
        userType:
          teamDetails?.type === 'Member (Default)'
            ? 'Member'
            : teamDetails?.type,
        roleIds: roles,
        divisionIds: teamDetails?.type === 'Sales' ? selectedDivisions : [],
        CFAIds: teamDetails?.type === 'CFA' ? selectedCFAS : [],
        teamMemberDetails: {
          employeeName: teamDetails?.fullName.trim(),
          employeeCode: teamDetails?.employeeCode,
        },
      });
    }
  };
  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
  };

  const onDelete = (
    id: string,
    itemList,
    setItemList,
    selectedItems,
    setSelectedItems
  ) => {
    const itemsList = itemList.filter((x) => x?.id !== id);
    setItemList(itemsList);
    setSelectedItems(selectedItems?.filter((x) => x !== id));
  };

  React.useEffect(() => {
    if (
      updateTeamMemberResponse?.data?.status === 'created' ||
      updateTeamMemberResponse?.isSuccess
    ) {
      setSelectedDivisions([]);
      setSelectedCFAS([]);
      setDivisions([]);
      SetCFA([]);
      setPopupActive(true);
      setIsCreated(true);
      setToastMessage({
        title: ToastType.SUCCESS,
        message: 'Created memeber successfully',
      });
    } else if (updateTeamMemberResponse?.error) {
      setPopupActive(true);
      setToastMessage({
        title: ToastType.ERROR,
        //@ts-ignore
        message: updateTeamMemberResponse?.error?.data?.message,
      });
      //@ts-ignore
      if (updateTeamMemberResponse?.error?.data?.message?.includes('phone')) {
        setPhoneError('phone number already exist');
      } else if (
        //@ts-ignore
        updateTeamMemberResponse?.error?.data?.message?.includes('email')
      )
        setEmailError('email ID already exist');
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

  const renderCFADivisionSelector = (
    title,
    itemList,
    setItemList,
    dropDownList_,
    setDropDownList,
    key,
    truncate,
    type,
    searchInput,
    setSearchInput,
    selectedItem,
    setSelectedItem,
    dropDownShown,
    setDropDownShown,
    selectedItems,
    setSelectedItems
  ) => {
    const setDropDown = (clear, list) => {
      const dropDownList =
        type === 'Division'
          ? searchInput.length > 0 && !clear
            ? divisionsResponse?.data?.divisions
                ?.filter((x) =>
                  x.name?.toLowerCase().includes(searchInput.toLowerCase())
                )
                .map((y) => y?.name)
            : divisionsResponse?.data?.divisions?.map((y) => y.name)
          : searchInput.length > 0 && !clear
          ? CFAResponse?.data?.cfas
              ?.filter((x) =>
                x.supplierName
                  ?.toLowerCase()
                  .includes(searchInput.toLowerCase())
              )
              .map((y) => y?.supplierName)
          : CFAResponse?.data?.cfas?.map((y) => y.supplierName);
      const names = clear
        ? list?.map((x) => x[key])
        : itemList?.map((x) => x[key]);

      setDropDownList(
        dropDownList?.map((y) => y).filter((y) => !names.includes(y))
      );
    };

    return (
      <View style={[styles.border, { borderColor: '#29346280' }]}>
        <Text
          style={{
            fontSize: 12,
            color: theme.enableEdit ? theme.text.primary : '#000000CC',
            marginTop: -12,
            position: 'absolute',
            backgroundColor: theme.enableEdit ? '#1c1d27' : theme.primary,
            top: 0,
            fontFamily: theme.fontConfig.regular.fontFamily,
            paddingHorizontal: 2,
            ...fontConfig.default.segoeBold,
          }}
        >
          {`${title}*`}
        </Text>
        <ScrollView
          showsHorizontalScrollIndicator={true}
          keyboardShouldPersistTaps="always"
          contentContainerStyle={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            height: 'auto',
            maxHeight: 50,
            width: 414,
          }}
          scrollEnabled={true}
        >
          {itemList.map((item) =>
            getTag(item[key], truncate, theme?.enableEdit, true, () =>
              onDelete(
                item?.id,
                itemList,
                setItemList,
                selectedItems,
                setSelectedItems
              )
            )
          )}
        </ScrollView>
        <SelectDropDown
          data={dropDownList_ ?? []}
          title={''}
          containerStyles={[
            styles.selectContainerStyle,
            {
              borderColor: 'transparent',
              width: 414,
              marginLeft: -14,
              marginBottom: -26,
            },
          ]}
          disabled={false}
          isSearchDropdown={true}
          dropDownContainerStyles={[
            styles.dropDownContainerStyles,
            { width: 414, height: 148 },
          ]}
          showDropdown={dropDownShown}
          multiOption
          setShowDropdown={setDropDownShown}
          selectedValue={searchInput?.length > 0 ? searchInput : ''}
          searchText={(x: string) => {
            setSearchInput(x);
            setSelectedItem(x);
            setDropDown(false, []);
          }}
          labelStyles={{
            marginTop: -46,
            zIndex: 2,
            top: 0,
            position: 'absolute',
          }}
          changeSelected={(v: string) => {
            setSelectedItem(v);
            const item =
              type === 'Division'
                ? divisionsResponse?.data?.divisions?.find((x) => x.name === v)
                : CFAResponse?.data?.cfas?.find((x) => x.supplierName === v);
            const isValueIncludes = itemList.some((x) => x[key] === v);
            if (!isValueIncludes) {
              type === 'Division' &&
                setItemList([...itemList, { id: item?.id, [key]: v }]); // use this line for multi cfa/division selection
              type !== 'Division' && setItemList([{ id: item?.id, [key]: v }]); // use this only for single selection
            }
            // use the below code for multi cfa/division selection
            type === 'Division' &&
              setSelectedItems(
                [...selectedItems, item.id].filter(
                  (each, index, array) => array.indexOf(each) === index
                )
              );

            type !== 'Division' && setSelectedItems([item.id]); // use this only for single selection
            const list = [...itemList, { id: item?.id, [key]: v }];
            setSearchInput('');
            setDropDown(true, list);
          }}
          onOpen={() => setPopupActive(false)}
        />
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
        {renderContent('Login URL', window.location.hostname, true)}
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
        {renderContent('Role', teamDetails?.roles.join(', '), false)}
      </View>
    );
  };

  const renderButton = (text: string, height: number, width: number) => {
    const gradientColor = saveActive
      ? Object.values(theme.gradientButton)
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
            height:
              teamDetails?.type === 'CFA' || teamDetails?.type === 'Sales'
                ? 583
                : 473,
          },
        ]}
      >
        <View>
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
          <View
            style={[
              styles.flexRow,
              { marginBottom: phoneError?.length > 0 ? 8 : 0, marginTop: 8 },
            ]}
          >
            <TextField
              variant="outlined"
              inputProps={{
                style: { fontSize: 13 },
                maxLength: 40,
              }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
                // startAdornment: startAdornment,
              }}
              label={'First Name'}
              name={'First Name'}
              // id={drawerInput?.name}
              // key={index}
              placeholder={'First Name'}
              required={true}
              onChange={(v) => {
                console.log('I am changing', v);
                setTeamDetails({ ...teamDetails, fullName: v.target.value });
              }}
              value={teamDetails?.fullName}
              // disabled={disabledInputs && disabledInputs[drawerInput?.name]}
              // style={{
              //   flex: 1,
              //   marginLeft: 5,
              //   marginRight: 5,
              //   fontFamily: theme.fontConfig.regular.fontFamily,
              // }}
              // error={errorInput === drawerInput?.name || false}
              // helperText={
              //   errorInput === drawerInput?.name
              //     ? errorType === ErrorTypes.REQUIRED
              //       ? 'Required field'
              //       : 'Invalid'
              //     : null
              // }
            />
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  marginRight: 18,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: theme.input.placeHolder,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                { color: theme.text.primary },
              ]}
              title="Full Name*"
              value={teamDetails?.fullName ?? ''}
              onChangeText={(v) =>
                setTeamDetails({ ...teamDetails, fullName: v })
              }
            /> */}
            <View
              style={[
                styles.flexColumn,
                {
                  height: 'auto',
                  marginBottom: phoneError?.length > 0 ? -10 : 0,
                },
              ]}
            >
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
                textInputStyles={[
                  styles.textInputStyle,
                  { color: theme.text.primary },
                ]}
                isMobileNumber
                title="Mobile Number*"
                disabled={false}
                countryCode={'+91 '}
                editable={true}
                keyboardType="numeric"
                value={teamDetails?.mobileNumber ?? ''}
                onChangeText={(v) => {
                  setPhoneError('');
                  const phone = v.match(/\d+/g) || [];
                  let number = phone[0] || '';
                  if (number.length >= 10) {
                    number = number.substring(0, 10);
                  }
                  setTeamDetails({ ...teamDetails, mobileNumber: number });
                }}
              />
              <Text
                style={[
                  styles.errorMessage,
                  {
                    color: colors.redLinearGradient.firstColor,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    marginTop: -5,
                  },
                ]}
              >
                {phoneError}
              </Text>
            </View>
          </View>
          <View style={styles.flexColumn}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  width: 414,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: theme.input.placeHolder,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
              textInputStyles={[
                theme2.fonts.regular,
                styles.textInputStyle,
                { color: theme.text.primary },
              ]}
              // placeHolderText="Enter Email Address"
              title="Email Address*"
              setErrorMessage={setEmailError}
              isEmail
              value={teamDetails?.emailAdress ?? ''}
              onChangeText={(v) => {
                setEmailError('');
                setTeamDetails({ ...teamDetails, emailAdress: v });
              }}
            />
            <Text
              style={[
                styles.errorMessage,
                {
                  color: colors.redLinearGradient.firstColor,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  marginTop: -5,
                },
              ]}
            >
              {emailError}
            </Text>
          </View>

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
            textInputStyles={[
              theme2.fonts.regular,
              styles.textInputStyle,
              { color: theme.text.primary },
            ]}
            title="Employee Code*"
            value={teamDetails?.employeeCode ?? ''}
            onChangeText={(v) =>
              setTeamDetails({ ...teamDetails, employeeCode: v })
            }
          />

          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                marginTop: 16,
                marginBottom: 8,
              },
            ]}
          >
            Access
          </Text>
          <View style={styles.flexRow}>
            <SelectDropDown
              data={userRoleOptions}
              title="Role*"
              containerStyles={[
                styles.selectContainerStyle,
                { marginTop: 20, marginRight: 18 },
              ]}
              isEditTM
              disabled={false}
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
              onOpen={() => setPopupActive(false)}
            />
            <SelectDropDown
              data={workspace?.isSeller ? userTypeOptions : userTypesOpt}
              title="Type*"
              containerStyles={[styles.selectContainerStyle, { marginTop: 20 }]}
              disabled={false}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={typeDropDownShown}
              setShowDropdown={setTypeDropDownShown}
              selectedValue={teamDetails?.type}
              iconStyles={{ marginLeft: -10 }}
              changeSelected={(v) => {
                setTeamDetails({ ...teamDetails, type: v });
              }}
              onOpen={() => setPopupActive(false)}
            />
          </View>
          {teamDetails?.type === 'Sales' &&
            renderCFADivisionSelector(
              'Select division name',
              divisions,
              setDivisions,
              divisionsList,
              setDivisionsList,
              'name',
              12,
              'Division',
              divisionSearchInput,
              setDivisionSearchInput,
              selectedDivision,
              setSelectedDivision,
              divisionsDropDownShown,
              setDivisionsDropDownShown,
              selectedDivisions,
              setSelectedDivisions
            )}

          {teamDetails?.type === 'CFA' &&
            renderCFADivisionSelector(
              'Select CFA Location',
              CFA,
              SetCFA,
              CFAList,
              setCFAList,
              'supplierName',
              18,
              'CFA',
              CFASearchInput,
              setCFASearchInput,
              selectedCFA,
              setSelectedCFA,
              CFADropDownShown,
              setCFADropDownShown,
              selectedCFAS,
              setSelectedCFAS
            )}
        </View>
        <TouchableOpacity style={{ height: 44, width: 414 }}>
          {renderButton('Create', 44, 414)}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.flexColumn, { margin: 10, marginTop: 20 }]}>
        <Text
          style={[
            styles.text,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {isUserAllowedToUpdateTeamMember ? 'Manage Teams' : 'Teams'}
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
            onChangeText={(text) => {
              if (textInputValidate(text).success) {
                setSearchInput(text);
              }
            }}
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
        {isUserAllowedToUpdateTeamMember && (
          <TouchableOpacity>
            <Popup
              ref={popupRef}
              trigger={
                <View style={{ marginRight: 30 }}>
                  <LinearGradient
                    colors={Object.values(theme.gradientButton)}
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
              on={['click']}
              onClose={() => {
                setOpenModal(false);
                setEmailError('');
                setPhoneError('');
                if (isCreated) {
                  setIsCreated(false);
                  setTeamDetails({
                    fullName: '',
                    mobileNumber: '',
                    emailAdress: '',
                    roles: ['Member'],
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
          </TouchableOpacity>
        )}
      </View>
      <Toast
        open={toastMessage?.title?.length > 0 && toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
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
    fontSize: 16,
  },
  text2: {
    fontSize: 14,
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
    height: 583,
    width: 460,
    borderRadius: 8,
    flexDirection: 'column',
    justifyContent: 'space-between',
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
    width: 198,
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: 16,
  },
  selectContainerStyle: {
    height: 50,
    width: 198,
  },
  dropDownContainerStyles: {
    width: 198,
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
  border: {
    borderStyle: 'solid',
    borderWidth: 1,
    height: 'auto',
    paddingHorizontal: 10,
    paddingTop: 10,
    borderRadius: 8,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  errorMessage: {
    fontSize: 12,
  },
});

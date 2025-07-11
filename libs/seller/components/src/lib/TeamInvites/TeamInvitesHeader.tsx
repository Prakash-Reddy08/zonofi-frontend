import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  fontConfig,
  getTagItem,
  Strings,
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
  CreateTeamMemberDropDown,
} from '@zonofi/seller-rtk-store';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import {
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  FormHelperText,
  MenuItem,
  ListItemText,
  Popover,
  Button as MuiButton,
  Typography,
  ListItemIcon,
} from '@mui/material';
import { Mode } from 'jsqr/dist/decoder/decodeData';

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
  const [modal, setModal] = useState({
    id: '',
    open: false,
  });
  const [dropDownFocus, setDropDownFocus] = useState(false);

  const teamDetailsInitialState = {
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
    roles: ['Member'],
    type: workspace?.isSeller ? '' : 'Member (Default)',
    employeeCode: '',
  };

  const [teamDetails, setTeamDetails] = useState<TeamDetails>(
    teamDetailsInitialState
  );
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
  const [firstNameError, setFirstNameError] = useState({
    error: false,
    type: '',
  });
  const [employeeCodeError, setEmployeeCodeError] = useState({
    error: false,
    type: '',
  });
  const [roleError, setRoleError] = useState({
    error: false,
    type: '',
  });
  const [typeError, setTypeError] = useState({
    error: false,
    type: '',
  });
  const [emailError, setEmailError] = useState({
    error: false,
    type: '',
  });
  const [phoneError, setPhoneError] = useState({
    error: false,
    type: '',
  });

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

  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  useEffect(() => {
    fetchCFA({
      workspaceId: workspaceId,
      disablePagination: true,
      searchKey: CFASearchInput,
    });
  }, [CFASearchInput]);

  const handleClose = () => {
    setAnchorEl(null);
  };
  const userRoleOptions = rolesResponse?.data?.roles
    ?.map((x) => x?.title)
    ?.filter(
      (y) =>
        y === 'Member' ||
        y === 'Admin' ||
        y === 'Catalogue Manager' ||
        y === 'Order Manager' ||
        y === 'Order Operator' ||
        y === 'CRM User' ||
        y === 'Finance Manager'
    );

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
    fetchCFA({ workspaceId: workspaceId, disablePagination: true });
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

  const createTeamMemberFileds: CreateTeamMemberDropDown = {
    firstName: {
      id: 1,
      name: 'firstName',
      label: 'First Name',
      placeholder: '',
      disabled: false,
      size: 0.5,
      required: true,
      inputType: 'textInput',
      onChange: (val) => {
        setTeamDetails({ ...teamDetails, fullName: val });
      },
    },
    mobileNumber: {
      id: 2,
      name: 'mobileNumber',
      label: 'Mobile Number',
      placeholder: '',
      size: 0.5,
      disabled: false,
      inputType: 'mobile',
      required: true,
      onChange: (val) => {
        setPhoneError({
          type: '',
          error: false,
        });
        const phone = val.match(/\d+/g) || [];
        let number = phone[0] || '';
        if (number.length >= 10) {
          number = number.substring(0, 10);
        }
        setTeamDetails({ ...teamDetails, mobileNumber: number });
      },
    },
    email: {
      id: 3,
      name: 'email',
      label: 'Email Address',
      placeholder: '',
      size: 1,
      disabled: false,
      inputType: 'textInput',
      required: true,
      onChange: (val) => {
        setTeamDetails({ ...teamDetails, emailAdress: val });
      },
    },
    employeeCode: {
      id: 4,
      name: 'employeeCode',
      label: 'Employee Code',
      placeholder: '',
      size: 0.5,
      disabled: false,
      inputType: 'textInput',
      required: false,
      onChange: (val) => {
        setTeamDetails({ ...teamDetails, employeeCode: val });
      },
    },
    role: {
      id: 5,
      name: 'role',
      label: 'Role',
      placeholder: '',
      size: 0.5,
      disabled: false,
      inputType: 'multiDropdown',
      required: true,
      onChange: (val: string[]) => {
        const list = rolesResponse?.data?.roles
          ?.filter((x) => val.includes(x?.title))
          .map((y) => y.id);
        setRoles(list);
        setTeamDetails({ ...teamDetails, roles: val });
      },
    },
    type: {
      id: 6,
      name: 'type',
      label: 'Type',
      placeholder: '',
      size: 0.5,
      disabled: false,
      inputType: 'dropdown',
      required: true,
      onChange: (val) => {
        setTeamDetails({ ...teamDetails, type: val });
      },
    },
  };

  useEffect(() => {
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
            ? 'M'
            : teamDetails?.type === 'Member'
            ? 'M'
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

  const inputItem = {
    firstName: {
      value: teamDetails?.fullName,
      error: firstNameError.error,
      errorType: firstNameError.type,
    },
    mobileNumber: {
      value: teamDetails?.mobileNumber,
      error: phoneError?.error,
      errorType: phoneError?.type,
    },
    email: {
      value: teamDetails?.emailAdress,
      error: emailError?.error,
      errorType: emailError?.type,
    },
    employeeCode: {
      value: teamDetails?.employeeCode,
      error: employeeCodeError?.error,
      errorType: employeeCodeError?.type,
    },
    role: {
      value: teamDetails?.roles,
      error: roleError?.error,
      errorType: roleError?.type,
    },
    type: {
      value: teamDetails?.type,
      error: typeError.error,
      errorType: typeError.type,
    },
  };

  const inputOptions = {
    role: userRoleOptions,
    type: workspace?.isSeller ? userTypeOptions : userTypesOpt,
  };

  const inputMethods = {
    firstName: setFirstNameError,
    mobileNumber: setPhoneError,
    email: setEmailError,
    employeeCode: setEmployeeCodeError,
    role: setRoleError,
    type: setTypeError,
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
        setPhoneError({
          type: 'phone number already exist',
          error: true,
        });
      } else if (
        //@ts-ignore
        updateTeamMemberResponse?.error?.data?.message?.includes('email')
      )
        setEmailError({
          error: true,
          type: 'email ID already exist',
        });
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
      <View
        style={[styles.border, { borderColor: '#29346280', marginBottom: 20 }]}
      >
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

  const getRoleMsg = (name) => {
    switch (name) {
      case 'Finance Manager':
        return Strings.FINANCE_MANAGER;
      case 'Order Operator':
        return Strings.ORDER_OPERATOR;
      case 'Admin':
        return Strings.ADMIN;
      case 'Catalogue Manager':
        return Strings.CATALOGUE_MANAGER;
      case 'Member':
        return Strings.MEMBER;
      case 'CRM User':
        return Strings.CRM_USER;
      case 'Order Manager':
        return Strings.ORDER_MANAGER;
      default:
        return '';
    }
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

  const renderInput = (item, inputType) => {
    let prefix = null;
    if (item?.inputType === 'mobile') {
      prefix = '+91';
    }
    const startAdornment = prefix ? (
      <InputAdornment position="start">
        <span style={{ fontSize: '13px' }}>{prefix}</span>
      </InputAdornment>
    ) : null;

    const onDelete_ = (val: string) => {
      const newList = inputItem[item?.name]?.value?.filter((x) => x !== val);
      item?.onChange(newList);
    };
    switch (inputType) {
      case 'textInput':
      case 'mobile':
        return (
          <TextField
            variant="outlined"
            inputProps={{
              style: { fontSize: 13 },
              maxLength: item?.inputType === 'mobile' ? 10 : 100,
            }}
            InputLabelProps={{ style: { fontSize: 13 } }}
            InputProps={{
              sx: { borderRadius: '10px' },
              startAdornment: startAdornment,
            }}
            label={item?.label}
            name={item?.name}
            id={item?.name}
            key={item?.id}
            placeholder={item?.placeholder}
            required={item?.required}
            onChange={(e) => item.onChange(e?.target?.value)}
            value={inputItem[item?.name]?.value}
            onBlur={() => {
              const isEmpty = _.isEmpty(inputItem[item?.name]?.value);
              const isInvalid = inputItem[item?.name]?.value?.length < 2;
              const error = isEmpty || isInvalid;
              const errorType = isEmpty
                ? 'required'
                : isInvalid
                ? 'invalid'
                : '';
              inputMethods[item?.name]({
                error,
                type: errorType,
              });
            }}
            disabled={item?.disabled}
            style={{
              flex: 1,
              marginLeft: 5,
              marginRight: 5,
              marginBottom: 15,
              borderRadius: 6,
              height:
                (phoneError?.error || firstNameError?.error) &&
                (item?.name === 'mobileNumber' || item?.name === 'firstName')
                  ? 72
                  : 'auto',
              minWidth: item?.size === 0.5 ? 198 : '88%',
              maxWidth: item?.size === 0.5 ? 198 : '100%',

              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            error={inputItem[item?.name]?.error}
            helperText={
              inputItem[item?.name]?.errorType === 'required'
                ? 'Required field'
                : inputItem[item?.name]?.errorType === 'invalid'
                ? 'Invalid'
                : !_.isEmpty(inputItem[item?.name]?.errorType)
                ? inputItem[item?.name]?.errorType
                : null
            }
          />
        );
      case 'multiDropdown':
      case 'dropdown':
        return (
          <FormControl
            style={{
              minWidth: item?.size === 0.5 ? 198 : '100%',
              marginLeft: 5,
              marginRight: 5,
              marginBottom: 22,
              fontFamily: theme.fontConfig.regular.fontFamily,
              height:
                (roleError?.error || typeError?.error) &&
                (item?.name === 'role' || item?.name === 'type')
                  ? 72
                  : 'auto',
            }}
            required={item?.required}
            error={inputItem[item?.name]?.error}
          >
            <InputLabel
              id="select-label"
              style={{
                fontSize: 13,
                ...((inputItem[item?.name] &&
                  inputItem[item?.name]?.value?.length > 0) ||
                dropDownFocus
                  ? {
                      transform: 'translate(14px, -6px) scale(0.75)',
                      backgroundColor: '#fff',
                      padding: '0 2px',
                      zIndex: 1,
                    }
                  : {}),
              }}
              shrink={
                (inputItem[item?.name] &&
                  inputItem[item?.name]?.value?.length > 0) ||
                dropDownFocus
                  ? true
                  : false
              }
            >
              {item?.label}
            </InputLabel>

            {item?.inputType === 'multiDropdown' && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  position: 'absolute',
                  top: 7,
                  display: 'flex',
                  left: 5,
                  flexWrap: 'wrap',
                  maxHeight: 50,
                  zIndex: 99,
                }}
              >
                {inputItem[item?.name] &&
                  inputItem[item?.name]?.value?.length > 0 &&
                  inputItem[item?.name]?.value?.map((x) =>
                    getTagItem(x, 12, theme?.enableEdit, true, () =>
                      onDelete_(x)
                    )
                  )}
              </View>
            )}

            <Select
              labelId="select-label"
              name={item?.name}
              id={item?.name}
              key={item?.id}
              required={item?.required}
              value={
                item?.inputType === 'multiDropdown'
                  ? ''
                  : inputItem[item?.name]?.value
              }
              onOpen={() => {}}
              onFocus={() => setDropDownFocus(true)}
              onBlur={() => {
                // setDropDownFocus(false);
                const isEmpty = _.isEmpty(inputItem[item?.name]?.value);

                const error = isEmpty;
                const errorType = isEmpty ? 'required' : '';
                inputMethods[item?.name]({
                  error,
                  type: errorType,
                });
              }}
              onChange={(e) => {
                if (
                  item?.inputType === 'multiDropdown' &&
                  !_.isUndefined(inputItem[item?.name]?.value)
                ) {
                  const val = inputItem[item?.name]?.value;
                  if (e?.target?.value === 'Admin') {
                    item?.onChange(['Admin']);
                  } else {
                    if (val?.includes(e?.target?.value)) {
                      item?.onChange(
                        val?.filter((x) => x !== e?.target?.value)
                      );
                    } else {
                      const value = val?.filter((x) => x !== 'Admin');
                      item?.onChange([...value, e?.target?.value]);
                    }
                  }
                } else {
                  item?.onChange(e?.target?.value);
                }

                setOpenModal(true);
              }}
              input={
                <OutlinedInput
                  label={item?.label}
                  sx={{ fontSize: 13 }}
                  placeholder={item?.placeholder || ''}
                />
              }
              MenuProps={{
                PaperProps: {
                  style: {
                    minWidth: item?.size === 0.5 ? 198 : '100%',
                    maxWidth: item?.size === 0.5 ? 198 : '100%',
                    fontSize: 13,
                    height: 'auto',
                    minHeight: 'auto',
                    maxHeight: 378,
                    marginBottom: 20,
                  },
                },
              }}
              onClick={() => {
                setOpenModal(true);
              }}
              style={{
                minWidth: item?.size === 0.5 ? 198 : '100%',
                maxWidth: item?.size === 0.5 ? 198 : '100%',
                borderRadius: '10px',
                // maxLength: 40,
              }}
            >
              {inputOptions[item?.name] &&
                inputOptions[item?.name]?.map((option) => (
                  <MenuItem key={option} value={option}>
                    <ListItemText
                      disableTypography
                      primary={option}
                      sx={{ fontSize: 13, margin: 0 }}
                    />
                    {item?.name === 'role' && (
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        {' '}
                        <Popup
                          ref={popupRef}
                          trigger={
                            <View
                              style={[
                                { marginTop: 5, marginLeft: 88, zIndex: 0 },
                              ]}
                            >
                              <Icon
                                name="info"
                                type="foundation"
                                size={16}
                                color={
                                  modal?.open && modal?.id === option
                                    ? colors.vividSkyBlue.color
                                    : '#707D92'
                                }
                              />
                            </View>
                          }
                          open={modal?.open && modal?.id === option}
                          onOpen={() =>
                            setModal({
                              open: true,
                              id: option,
                            })
                          }
                          on={['focus', 'hover']}
                          onClose={() => {
                            setModal({
                              open: false,
                              id: '',
                            });
                          }}
                          position={['bottom right', 'bottom right']}
                          contentStyle={{ zIndex: 99999 }}
                        >
                          <View
                            style={[
                              styles.createTeamMemberRoleInfoContainer,
                              {
                                backgroundColor: theme?.menu?.background,
                                borderColor: theme.enableEdit
                                  ? 'transparent'
                                  : '#DFE0E0',
                              },
                            ]}
                          >
                            <Text
                              style={[
                                {
                                  color: '#808285',
                                  fontSize: 14,
                                  marginTop: 3,
                                  fontFamily:
                                    theme.fontConfig.regular.fontFamily,
                                },
                              ]}
                            >
                              {getRoleMsg(option)}
                            </Text>
                          </View>
                        </Popup>
                      </ListItemIcon>
                    )}
                  </MenuItem>
                ))}
            </Select>
            {inputItem[item?.name]?.errorType === 'required' ? (
              <FormHelperText>Required field</FormHelperText>
            ) : inputItem[item?.name]?.errorType === 'invalid' ? (
              <FormHelperText>Invalid</FormHelperText>
            ) : !_.isEmpty(inputItem[item?.name]?.errorType) ? (
              <FormHelperText>
                {inputItem[item?.name]?.errorType}
              </FormHelperText>
            ) : null}
          </FormControl>
        );
      default:
        return null;
    }
  };
  const renderTeamInvitesPopup = () => {
    return (
      <View
        style={[
          styles.modalContainer,
          {
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
            height: 'auto',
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
            marginTop: 5,
            marginBottom: 20,
          }}
        >
          Get started by entering the team details you want to create.
        </Text>

        <View style={[styles.flexRow, { flexWrap: 'wrap' }]}>
          {Object.keys(createTeamMemberFileds)?.map((key, index) => {
            const item = createTeamMemberFileds[key];
            return (
              <>
                {item?.name === 'role' && (
                  <Text
                    style={[
                      {
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.semiBold.fontFamily,
                        marginBottom: 10,
                        width: '100%',
                      },
                    ]}
                  >
                    Access
                  </Text>
                )}

                {renderInput(item, item?.inputType)}
              </>
            );
          })}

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

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const onPopOverClose = () => {
    isCreated && setTeamDetails(teamDetailsInitialState);
    handleClose();
    setIsCreated(false);
  };

  return (
    <>
      {/* <View style={[styles.flexColumn, { margin: 10, marginTop: 20 }]}>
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
      </View> */}
      {/* <View style={styles.flexRow}> */}
      {/* <View style={[styles.searchContainer]}>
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
        </View> */}
      <>
        <MuiButton
          size="small"
          variant="text"
          onClick={handleClick}
          style={{
            ...theme.fontConfig.medium,
            fontSize: '16px',
            color: '#33A7E8',
            boxShadow: 'none',
            textTransform: 'none',
          }}
          sx={{
            backgroundColor: 'transparent',
            border: '1px solid transparent',
            '.MuiButton-startIcon, .MuiButton-endIcon': {
              marginLeft: 0,
            },
            '&:hover': {
              borderRadius: '40x',
              backgroundColor: '#e8f4fb',
              border: '1px solid #2c9ad9',
            },
          }}
          startIcon={
            <img
              alt="add-circle"
              src={SHARED_SVGS.AddCircle}
              width="12px"
              height="12px"
              style={{ marginTop: '2px' }}
            />
          }
        >
          Create Member
        </MuiButton>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={() => onPopOverClose()}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
          PaperProps={{
            sx: {
              // p: 2,
              marginTop: 0,
              backgroundColor: theme?.menu?.background,
            },
            elevation: 3, // Android elevation
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            backgroundColor: theme?.menu?.background,
            borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
            height: 'auto',
            shadowOpacity: 0.6,
            shadowRadius: 6,
            borderWidth: 1,
            borderStyle: 'solid',
            maxWidth: 460,
            borderRadius: 8,
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
        >
          {/* <Typography sx={{ p: 2 }}> */}
          {isCreated ? inviteSuccessPopup() : renderTeamInvitesPopup()}
          {/* </Typography> */}
        </Popover>
      </>
      {/* </View> */}
      {/* <Toast
        open={toastMessage?.title?.length > 0 && toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
      /> */}
    </>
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
    height: 'auto',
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
  createTeamMemberRoleInfoContainer: {
    height: 'auto',
    width: 'auto',
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    flexDirection: 'column',
    shadowOpacity: 0.6,
    shadowRadius: 6,
    padding: 10,
    borderRadius: 6,
    zIndex: 99999,
  },
});

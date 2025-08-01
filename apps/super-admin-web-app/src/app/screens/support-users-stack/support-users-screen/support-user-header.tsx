import {
  Button,
  DropDownOptions,
  InputField,
  SelectDropDown,
  ThemeContext,
  colors,
  CustomSvg,
  LoadingSpinner,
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
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
  useLazyGetDivisionsQuery,
  getWorkspaceId,
  useAppSelector,
  getWorkspace,
  useAddSupportUserMutation,
  getRolesList,
  useLazyGetCustomersQuery,
  useLazyGetUserSupportListQuery,
  useLazyGetAllCfaLocationsQuery,
  SellerDetailsAccountStatus,
} from '@zonofi/seller-rtk-store';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { ToastObj } from './supportUsersList';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import MuiModal from '@mui/material/Modal';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Popper } from '@mui/material';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import { getConfigValue } from '@zonofi/common';
import { ZoSelect } from '@zonofi/zo-components';

interface TeamInvitesHeaderProps {
  setSearchInput: (text: string) => void;
  userCount: number;
  handleKeyDown: () => void;
  handleSearchInput: () => void;
  searchInput: string;
}
interface CreateSupportUser {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
  roles: any;
  customer: any;
  employeeCode: string;
  expiryDate: any;
  accountStatus?: string;
}

export const SupportUserHeader: React.FC<TeamInvitesHeaderProps> = ({
  setSearchInput,
  handleKeyDown,
  userCount,
  handleSearchInput,
  searchInput,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openModal, setOpenModal] = useState(false);
  const [saveActive, setSaveActive] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspace = useAppSelector(getWorkspace);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const [userDetails, setuserDetails] = useState<CreateSupportUser>({
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
    roles: {},
    customer: {},
    employeeCode: '',
    expiryDate: '',
    accountStatus: '',
  });
  const [toast, setToast] = useState(false);
  // const userTypeOptions = ['CFA', 'Sales', 'Member'];
  const userTypeOptions = ['CFA', 'Member'];
  const userTypesOpt = ['Member (Default)'];
  const [toastMessage, setToastMessage] = useState<ToastObj>();

  const [divisionsDropDownShown, setDivisionsDropDownShown] = useState(false);
  const [CFADropDownShown, setCFADropDownShown] = useState(false);
  const [roleDropDownShown, setRoleDropDownShown] = useState(false);
  const [customerDropDown, setCustomerDropDown] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedCFA, setSelectedCFA] = useState('');
  const [divisionsList, setDivisionsList] = useState<string[]>([]);
  const [CFAList, setCFAList] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [CFA, SetCFA] = useState([]);
  const [divisionSearchInput, setDivisionSearchInput] = useState('');
  const [CFASearchInput, setCFASearchInput] = useState('');
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [fetchCFA, CFAResponse] = useLazyGetAllCfaLocationsQuery();
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState('');
  const [worspaceCFALocationMap, setWorkspaceCFALocationMap] = useState({});
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const appUrl = getConfigValue('LOGIN');

  const inputRef = useRef(null) as any;
  const popupRef = useRef() as any;
  const [popupActive, setPopupActive] = useState(true);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [roles, setRoles] = useState<DropDownOptions[]>([]);
  const [isCreated, setIsCreated] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const [selectedCFAS, setSelectedCFAS] = useState<string[]>([]);
  const [createUser, userCreatedResponse] = useAddSupportUserMutation();
  const [fetchCustomers, customersResponse] = useLazyGetCustomersQuery();
  const [fetchsupportList, userSupportListResponse] =
    useLazyGetUserSupportListQuery();
  const [customersList, setCustomersList] = useState([]);
  const [typeList, setTypeList] = useState([
    { mainText: 'Member', id: 'member' },
  ]);
  const [customerRoleMapping, setCustomerRoleMapping] = useState([
    {
      workspaceId: null,
      role: null,
      isBuyer: null,
      isSeller: null,
      cfaLocationId: null,
      expiryDate: null,
    },
  ]);

  const workspaceRolesData = useAppSelector(getRolesList).roles;

  const userRoleOptions = rolesResponse?.data?.roles?.map((x) => x?.title);

  const MASK_PATTERN = '9999999999';

  const rolesList = workspaceRolesData.map((i) => ({
    ...i,
    mainText: i?.title,
    id: i?.slug,
  }));

  useEffect(() => {
    if (rolesResponse?.data?.roles) {
      setRoles(
        rolesResponse?.data?.roles?.map((role) => {
          return {
            mainText: role?.title,
            id: role?.id,
          };
        })
      );
    }
  }, [rolesResponse]);

  useEffect(() => {
    if (CFAResponse?.data?.cfas) {
      console.log(CFAResponse);
      console.log(CFAResponse);
      const tempWorkspaceCFALocations = worspaceCFALocationMap;
      tempWorkspaceCFALocations[selectedWorkspaceId] =
        CFAResponse?.data?.cfas?.cfas?.map((cfa) => {
          return {
            mainText: cfa?.supplierName,
            id: cfa?.id,
          };
        });

      setWorkspaceCFALocationMap({ ...tempWorkspaceCFALocations });
    }
  }, [CFAResponse]);

  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef?.current?.focus();
    // getRoles({ isSeller: true, isBuyer: true });

    // fetchDivisions({ workspaceId: workspaceId });
    // fetchCFA({ workspaceId: workspaceId });
  }, []);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  React.useEffect(() => {
    fetchCustomers({});
  }, []);

  React.useEffect(() => {
    setCustomersList(
      customersResponse?.data?.workspaces?.map((i) => {
        return {
          mainText: i?.spaceName,
          id: { id: i?.id, isSeller: i?.isSeller, isBuyer: i?.isBuyer },
        };
      })
    );
  }, [customersResponse]);

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const handleEmailValidation = () => {
    if (validateEmail(userDetails.emailAdress)) {
      setEmailError('');
      return true;
    } else {
      console.log('Invalid Email');
      setEmailError('Invalid Email, Please enter a valid email.');
      Alert.alert('Invalid Email', 'Please enter a valid email.');
      return false;
    }
  };

  useEffect(() => {
    if (
      userDetails?.fullName?.length > 2 &&
      userDetails?.emailAdress?.length > 0 &&
      userDetails.mobileNumber?.length === 10 &&
      handleEmailValidation() &&
      customerRoleMapping.length > 0
      // validateCFA() &&
      // validateDivision()
    ) {
      let validateCustomerRoleMapping = true;
      customerRoleMapping.forEach((item) => {
        console.log(item);
        if (
          item.workspaceId === null ||
          item.role === null ||
          !item.expiryDate
        ) {
          validateCustomerRoleMapping = false;
        }
        if (item.role === 'cfa' && !item.cfaLocationId) {
          validateCustomerRoleMapping = false;
        }
      });
      console.log(customerRoleMapping);
      if (validateCustomerRoleMapping) setSaveActive(true);
      else setSaveActive(false);
    } else {
      setSaveActive(false);
    }
  }, [userDetails, selectedCFAS, selectedDivisions, customerRoleMapping]);

  useEffect(() => {
    if (
      !roleDropDownShown &&
      !customerDropDown &&
      !divisionsDropDownShown &&
      !CFADropDownShown
    ) {
      setPopupActive(true);
    }
  }, [
    roleDropDownShown,
    customerDropDown,
    divisionsDropDownShown,
    CFADropDownShown,
  ]);

  const saveChanges = () => {
    // if (saveActive) {
    //   updateTeamMember({
    //     workspaceId,
    //     email: userDetails?.emailAdress,
    //     phone: `091${userDetails?.mobileNumber}`,
    //     userType:
    //       userDetails?.type === 'Member (Default)'
    //         ? 'Member'
    //         : userDetails?.type,
    //     roleIds: roles,
    //     divisionIds: userDetails?.type === 'Sales' ? selectedDivisions : [],
    //     CFAIds: userDetails?.type === 'CFA' ? selectedCFAS : [],
    //     teamMemberDetails: {
    //       employeeName: userDetails?.fullName,
    //       employeeCode: userDetails?.employeeCode,
    //     },
    //   });
    // }
  };

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
  };

  const onCreate = () => {
    const workspaceRoles = customerRoleMapping.map((item) => ({
      workspaceId: item.workspaceId,
      roles: [item.role],
      userType: item.role === 'cfa' ? 'CFA' : 'Member',
      cfaId: item.cfaLocationId,
      startDate: new Date(),
      endDate: item?.expiryDate ? item?.expiryDate : '',
    }));

    const body = {
      firstName: userDetails?.fullName ? userDetails?.fullName : '',
      mobile: userDetails?.mobileNumber
        ? `091${userDetails?.mobileNumber}`
        : '',
      role: 'support',
      email: userDetails?.emailAdress ? userDetails?.emailAdress : '',
      workspaceRoles,
    };
    createUser(body);
  };

  React.useEffect(() => {
    if (userCreatedResponse?.data?.responseStatus === 'SUCCESS') {
      setIsCreated(true);
      fetchsupportList();
    } else if (userCreatedResponse?.error) {
      setPopupActive(true);
      setToastMessage({
        title: ToastType.ERROR,
        //@ts-ignore
        message: userCreatedResponse?.error?.data?.message,
      });
      //@ts-ignore
      if (userCreatedResponse?.error?.data?.message?.includes('phone')) {
        setPhoneError('phone number already exist');
      } else if (
        //@ts-ignore
        userCreatedResponse?.error?.data?.message?.includes('email')
      )
        setEmailError('email ID already exist');
    }
  }, [userCreatedResponse]);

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
          Share the below credentials with your team member to access the Zono
          Digital.
        </Text>
        {renderContent('Login URL', appUrl, true)}
        {renderContent(
          'Mobile Number (Login Id)',
          userCreatedResponse?.data?.user?.mobile?.slice(3),
          true
        )}
        {renderContent(
          'Email Address (Login Id)',
          userCreatedResponse?.data?.user?.email,
          true
        )}
        {renderContent('Role', userCreatedResponse?.data?.user?.role, false)}
      </View>
    );
  };
  const mappingLastItemRef = useRef();

  const accountStatusOption = React.useMemo(
    () => [
      {
        id: SellerDetailsAccountStatus.LIV,
        title: 'Live',
      },
      {
        id: SellerDetailsAccountStatus.IMP,
        title: 'Implementation',
      },
      {
        id: SellerDetailsAccountStatus.HLD,
        title: 'Hold',
      },
    ],
    []
  );

  useEffect(() => {
    const filteredCustomerList = customersList.filter((cli) => {
      const listOfSelectedCustomerWorkspaceIds = customerRoleMapping.map(
        (crmi) => crmi.workspaceId
      );
      return !listOfSelectedCustomerWorkspaceIds.includes(cli.id);
    });
    setCustomersList(filteredCustomerList);
    mappingLastItemRef &&
      mappingLastItemRef.current &&
      //@ts-ignore
      mappingLastItemRef?.current?.scrollIntoView();
  }, [customerRoleMapping]);

  const handleCustomerRoleMappingChange = (index, item, key) => {
    const prevCustomerRoleMap = customerRoleMapping;
    prevCustomerRoleMap[index] = { ...prevCustomerRoleMap[index], [key]: item };
    setCustomerRoleMapping([...prevCustomerRoleMap]);
    console.log(prevCustomerRoleMap);
  };

  const renderCreateUser = () => {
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
          style={{
            marginBottom: 5,
            fontSize: 18,
            ...theme.fontConfig.bold,
          }}
        >
          Create Support User
        </Text>
        <Text
          style={{
            marginBottom: 12,
            fontSize: 13,
            color: colors.manatee.color,
            ...theme.fontConfig.regular,
          }}
        >
          Get started by entering the support user details you want to create
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <InputField
            label={'Full Name*'}
            containerStyle={{
              flex: 1,
              marginRight: 10,
            }}
            textStyle={{
              fontSize: 14,
            }}
            inputHeight={50}
            onChangeText={(item) =>
              setuserDetails((prevState) => ({
                ...prevState,
                fullName: item,
              }))
            }
          />
          <InputField
            label={'Mobile Number*'}
            containerStyle={{
              flex: 1,
            }}
            textStyle={{
              fontSize: 14,
            }}
            prefixStyles={{ height: 18, alignItems: 'center' }}
            displayError={false}
            mask={{
              mask: MASK_PATTERN,
            }}
            // prefix="091"
            maxLength={10}
            inputHeight={50}
            onChangeText={(item) => {
              setuserDetails((prevState) => ({
                ...prevState,
                mobileNumber: item,
              }));
            }}
          />
        </View>
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            paddingBottom: 5,
            borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
          }}
        >
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              marginBottom: 5,
            }}
          >
            <View>
              <InputField
                label={'Email Address*'}
                containerStyle={{
                  flex: 1,
                }}
                textStyle={{
                  fontSize: 14,
                }}
                displayError={false}
                inputHeight={50}
                onChangeText={(item) =>
                  setuserDetails((prevState) => ({
                    ...prevState,
                    emailAdress: item,
                  }))
                }
              />
            </View>
            <View>
              <Text
                style={[
                  styles.errorMessage,
                  {
                    color: colors.redLinearGradient.firstColor,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    // marginTop: -5,
                  },
                ]}
              >
                {emailError}
              </Text>
            </View>
          </View>
        </div>
        <div>
          <ZoSelect
            title="Account Status"
            value={userDetails.accountStatus}
            placeholder="Account Status"
            onSelectValue={(val: string) => {
              setuserDetails((prevState) => ({
                ...prevState,
                accountStatus: val,
              }));
            }}
            options={accountStatusOption.map((category) => ({
              label: category.title,
              value: category.title,
            }))}
          />
        </div>
        <Text
          style={{
            marginBottom: 5,
            marginTop: 15,
            fontSize: 18,
            ...theme.fontConfig.bold,
          }}
        >
          Add Access
        </Text>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              overflowY: 'scroll',
              maxHeight: 240,
            }}
          >
            {customerRoleMapping.map((crmItem, index) => {
              const isLastItem = index === customerRoleMapping.length - 1;
              return (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    paddingBottom: 16,
                    paddingTop: 16,
                    borderBottom: isLastItem
                      ? 'none'
                      : `1px solid ${theme.communication.userChatBubbleBg}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                    ref={isLastItem ? mappingLastItemRef : null}
                  >
                    <SelectDropDown
                      enableSearch={true}
                      title={'Customer*'}
                      containerStyle={{
                        flex: 1,
                        paddingRight: 6,
                        paddingVertical: 6,
                      }}
                      textStyle={{
                        borderRadius: 6,
                        fontSize: 14,
                      }}
                      optionList={customersList}
                      arrowSize={12}
                      inputHeight={50}
                      onSelect={(customerData: any) => {
                        handleCustomerRoleMappingChange(
                          index,
                          customerData.id,
                          'workspaceId'
                        );
                        handleCustomerRoleMappingChange(
                          index,
                          customerData.isBuyer,
                          'isBuyer'
                        );
                        handleCustomerRoleMappingChange(
                          index,
                          customerData.isSeller,
                          'isSeller'
                        );
                        fetchCFA({ workspaceId: customerData.id });
                        setSelectedWorkspaceId(customerData.id);
                      }}
                    />
                    <div
                      style={{
                        flex: 1,
                        // marginRight: 10,
                        paddingLeft: 6,
                        paddingTop: 6,
                        paddingBottom: 6,
                        // visibility: crmItem.workspaceId ? 'visible' : 'hidden',
                      }}
                    >
                      <SelectDropDown
                        title={'Role*'}
                        containerStyle={{}}
                        textStyle={{
                          borderRadius: 6,
                          fontSize: 14,
                        }}
                        optionList={rolesList.filter((rli) => {
                          if (rli.id === 'sales') {
                            return false;
                          }
                          if (!crmItem.isSeller && rli.mainText === 'CFA') {
                            return false;
                          }
                          if (
                            ['Admin', 'CFA', 'Member'].includes(rli.mainText)
                          ) {
                            return true;
                          }
                          return false;
                        })}
                        arrowSize={12}
                        inputHeight={50}
                        onSelect={(item) => {
                          if (item !== 'cfa') {
                            if (crmItem.role === 'cfa') {
                              handleCustomerRoleMappingChange(
                                index,
                                'member',
                                'type'
                              );
                            }
                            // handleCustomerRoleMappingChange(
                            //   index,
                            //   'member',
                            //   'type'
                            // );
                            setTypeList([
                              {
                                id: 'member',
                                mainText: 'Member',
                              },
                            ]);
                          } else {
                            fetchCFA({ workspaceId: crmItem.workspaceId });
                            setTypeList([{ id: 'cfa', mainText: 'CFA' }]);
                            handleCustomerRoleMappingChange(
                              index,
                              'cfa',
                              'type'
                            );
                          }
                          handleCustomerRoleMappingChange(index, item, 'role');
                        }}
                      />
                    </div>

                    <TouchableOpacity
                      onPress={() => {
                        const newMapping = customerRoleMapping;
                        newMapping.splice(index, 1);
                        setCustomerRoleMapping([...newMapping]);
                      }}
                      style={{ paddingLeft: 6 }}
                    >
                      <CustomSvg
                        svg={SVGS.DeleteIcon}
                        colors={{
                          fill: theme.text.primary,
                        }}
                      />
                    </TouchableOpacity>
                  </div>
                  <div
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      display: crmItem.role ? 'flex' : 'none',
                    }}
                    ref={isLastItem ? mappingLastItemRef : null}
                  >
                    <SelectDropDown
                      disabled
                      title={'Type*'}
                      //@ts-ignore
                      initialValue={typeList}
                      containerStyle={{
                        flex: 1,
                        paddingRight: 6,
                        paddingVertical: 6,
                      }}
                      textStyle={{
                        borderRadius: 6,
                        fontSize: 14,
                      }}
                      optionList={typeList}
                      arrowSize={12}
                      inputHeight={50}
                      onSelect={(item) =>
                        handleCustomerRoleMappingChange(index, item, 'type')
                      }
                    />
                    <div style={{ flex: 1, paddingLeft: 6 }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label={'Expiry Date*'}
                          value={null ? dayjs(null) : null}
                          // maxDate={dayjs(new Date())}
                          // onError={(newError) => setError(newError)}
                          // slotProps={{
                          //   textField: {
                          //     helperText: errorMessage,
                          //   },
                          // }}
                          slots={{
                            popper: (props) => (
                              <Popper
                                {...props}
                                sx={{ ...props.sx, zIndex: 14000 }}
                              />
                            ),
                          }}
                          onChange={(newValue) => {
                            handleCustomerRoleMappingChange(
                              index,
                              newValue,
                              'expiryDate'
                            );
                          }}
                          format="DD/MM/YYYY"
                          sx={{
                            width: '100%',
                            '& .MuiInputLabel-root.Mui-focused': {
                              color: colors.indigo.opacity50,
                            }, //styles the label
                            '& .MuiOutlinedInput-root': {
                              '&:hover > fieldset': {
                                borderColor: colors.indigo.opacity50,
                              },
                              borderRadius: '8px',
                              borderWidth: '1px',
                              fontSize: 14,
                            },
                          }}
                        />
                      </LocalizationProvider>
                    </div>

                    <TouchableOpacity
                      onPress={() => {
                        const newMapping = customerRoleMapping;
                        newMapping.splice(index, 1);
                        setCustomerRoleMapping([...newMapping]);
                      }}
                      style={{ paddingLeft: 6 }}
                    >
                      <CustomSvg
                        svg={SVGS.DeleteIcon}
                        colors={{
                          fill: 'transparent',
                        }}
                      />
                    </TouchableOpacity>
                  </div>
                  <div
                    style={{
                      display: crmItem.role === 'cfa' ? 'flex' : 'none',
                      flexDirection: 'row',
                    }}
                  >
                    <SelectDropDown
                      enableSearch
                      title={
                        CFAResponse.isLoading ? (
                          <div
                            style={{ display: 'flex', alignItems: 'center' }}
                          >
                            Loading CFA locations
                            <LoadingSpinner
                              containerStyle={{ marginLeft: 12 }}
                              size={'small'}
                            />
                          </div>
                        ) : (
                          'Select CFA Location'
                        )
                      }
                      containerStyle={{
                        flex: 1,
                        paddingRight: 6,
                        paddingVertical: 6,
                      }}
                      textStyle={{
                        borderRadius: 6,
                        fontSize: 14,
                      }}
                      optionList={
                        worspaceCFALocationMap[crmItem.workspaceId] ?? []
                      }
                      arrowSize={12}
                      inputHeight={50}
                      onSelect={(item) => {
                        handleCustomerRoleMappingChange(
                          index,
                          item,
                          'cfaLocationId'
                        );
                      }}
                    />
                    <div style={{ flex: 1, visibility: 'hidden' }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label={'Expiry Date'}
                          value={null ? dayjs(null) : null}
                          // maxDate={dayjs(new Date())}
                          // onError={(newError) => setError(newError)}
                          // slotProps={{
                          //   textField: {
                          //     helperText: errorMessage,
                          //   },
                          // }}
                          slots={{
                            popper: (props) => (
                              <Popper
                                {...props}
                                sx={{ ...props.sx, zIndex: 14000 }}
                              />
                            ),
                          }}
                          onChange={(newValue) => {
                            setuserDetails((prevState) => ({
                              ...prevState,
                              expiryDate: newValue,
                            }));

                            // setLRDetails((prevState) => {
                            //   return {
                            //     ...prevState,
                            //     [type]: newValue,
                            //   };
                            // });
                          }}
                          format="DD/MM/YYYY"
                          sx={{
                            width: '100%',
                            '& .MuiInputLabel-root.Mui-focused': {
                              color: colors.indigo.opacity50,
                            }, //styles the label
                            '& .MuiOutlinedInput-root': {
                              '&:hover > fieldset': {
                                borderColor: colors.indigo.opacity50,
                              },
                              borderRadius: '8px',
                              borderWidth: '1px',
                              fontSize: 14,
                            },
                          }}
                        />
                      </LocalizationProvider>
                    </div>

                    <TouchableOpacity
                      onPress={() => {
                        const newMapping = customerRoleMapping;
                        newMapping.splice(index, 1);
                        setCustomerRoleMapping([...newMapping]);
                      }}
                      style={{ paddingLeft: 6 }}
                    >
                      <CustomSvg
                        svg={SVGS.DeleteIcon}
                        colors={{
                          fill: 'transparent',
                        }}
                      />
                    </TouchableOpacity>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex' }}>
            <span style={{ flex: 0.72 }}></span>
            <span style={{ flex: 0.28, marginRight: 30 }}>
              <Button
                variant={'plain'}
                text={' + Add New Access'}
                onPress={() =>
                  setCustomerRoleMapping([
                    ...customerRoleMapping,
                    {
                      workspaceId: null,
                      role: null,
                      isSeller: null,
                      isBuyer: null,
                      expiryDate: null,
                      cfaLocationId: null,
                    },
                  ])
                }
                // gradientColors={Object.values(theme.gradientButton)}
                plainColor={colors.white.color}
                textStyle={{
                  ...theme.fontConfig.regular,
                  color: '#4481B4',
                  fontSize: 16,
                  textAlign: 'center',
                  alignItems: 'center',
                }}
                style={{
                  borderRadius: 6,
                  paddingVertical: 4,
                  paddingHorizontal: 4,
                }}
              />
            </span>
          </div>
          {/* <TouchableOpacity
            onPress={() => {
              setCustomerRoleMapping([...customerRoleMapping, {}]);
            }}
          >
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={[styles.linearGradient]}
            >
              <View style={[styles.button2]}>
                <Text style={{ color: '#fff', letterSpacing: 0 }}>+ Add</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity> */}

          {/* <button>add</button> */}
        </div>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              flex: 1,
              paddingVertical: 6,
            }}
          ></View>
        </View>
        <View>
          <Button
            variant={saveActive ? 'gradient' : 'plain'}
            text={'Create'}
            onPress={() => onCreate()}
            gradientColors={Object.values(theme.gradientButton)}
            plainColor={theme.disabledButton.background}
            textStyle={{
              ...theme.fontConfig.regular,
              color: !saveActive
                ? theme.disabledButton.text
                : colors.white.color,
              fontSize: 16,
              textAlign: 'center',
            }}
            disabled={!saveActive}
            outerStyle={{ marginTop: 10 }}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.flexColumn]}>
        <Text
          style={[
            styles.text,
            {
              color: '#1D1D22',
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 20,
              fontWeight: 'bold',
            },
          ]}
        >
          {isUserAllowedToUpdateTeamMember ? 'Support Users' : 'Users'}
        </Text>
        <Text
          style={[
            styles.text2,
            {
              color: 'grey',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              paddingTop: 6,
              paddingBottom: 10,
              fontSize: 16,
            },
          ]}
        >{`${userCount} Users`}</Text>
      </View>
      <View style={[styles.flexRow]}>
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
              fontSize: 14,
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
              width: 274,
              height: 36,
            }}
            value={searchInput}
            onKeyPress={(e) => e.nativeEvent.key === 'Enter' && handleKeyDown()}
            onChangeText={(text) => setSearchInput(text)}
            ref={inputRef}
            placeholder={'Search by user, mobile number and email Id'}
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
        <View>
          <TouchableOpacity onPress={() => setOpenModal(true)}>
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={[styles.linearGradient, { height: 36, width: 135 }]}
            >
              <View style={[styles.button2]}>
                <Text style={{ color: '#fff', letterSpacing: 0 }}>
                  + Create User
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        {true && (
          <TouchableOpacity>
            <MuiModal
              sx={{
                width: '45vw',
                height: '70vh',
                top: '17%',
                left: 'calc(100vw - 40px - 45vw)',
                // zIndex: 10000,
              }}
              open={openModal}
              onClose={() => {
                setOpenModal(false);
                setIsCreated(false);
              }}
            >
              {isCreated ? inviteSuccessPopup() : renderCreateUser()}
            </MuiModal>
            {/* <Popup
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
                        + Create User
                      </Text>
                    </View>
                  </LinearGradient>
                </View>
              }
              open={openModal}
              onOpen={() => setOpenModal(true)}
              onClose={() => setOpenModal(false)}
              position={['bottom right', 'bottom left', 'top center']}
              on={['click']}
              closeOnDocumentClick={popupActive}
              contentStyle={{ zIndex: 420000 }}
            >
              {isCreated ? inviteSuccessPopup() : renderCreateUser()}
            </Popup> */}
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
    width: '99.5%',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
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
    alignItems: 'center',
    marginRight: 10,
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
    cursor: 'pointer',
    paddingHorizontal: 12,
    paddingVertical: 10,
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
    borderRadius: 8,
    padding: 20,
  },
  placeholderTextstyle: {
    marginTop: -5,
  },
  inputContainerStyle: {
    height: 50,
    zIndex: 0,
    flex: 1,
  },
  textInputStyle: {
    fontSize: 15,
  },
  selectContainerStyle: {
    height: 50,
    flex: 1,
  },
  dropDownContainerStyles: {
    width: 300,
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

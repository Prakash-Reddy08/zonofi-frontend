import React, { useContext, useState, useRef } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import {
  ThemeContext,
  Avatar,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
  titleTruncate,
  hash,
  fontConfig,
  CustomPopUp,
  Button,
  Modal as RNModal,
  DropDownOptions,
  AssignedCustomersColumnKey,
  SelectDropDown,
  LoadingSpinner,
} from '@zonofi/shared';
import dayjs from 'dayjs';
import Icon from 'react-native-easy-icon';
import { styled } from '@mui/material/styles';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import Popup from 'reactjs-popup';
import {
  EmptyView,
  Toast,
  ToastType,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  TeamMember,
  getWorkspaceId,
  useAppSelector,
  useUpdateTeamMemberInviteMutation,
  UserType,
  getUserData,
  getConfigByTableKey,
  getRolesList,
  useUpdateCustomerMutation,
  useLazyGetUserSupportListQuery,
  useDeleteCustomerMutation,
  useCreateSupportUserMutation,
  useLazyGetCustomersQuery,
  useLazyGetAllCfaLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SupportUserDetailsDrawer } from './support-user-details-drawer';
import { TextInput } from 'react-native';
import { timeZoneOptions } from 'libs/seller/components/src/lib/FirmDetails/constants';
import { SelectDynamicDropDown } from '@zonofi/commerce-design-system';
import MuiModal from '@mui/material/Modal';
import WarningModal from 'libs/seller/components/src/lib/Settings/warningModal';
import { SVGS } from '@zonofi/seller-components';
import { Popper } from '@mui/material';
import moment from 'moment';
import { Modal } from 'react-native';

interface TeamInvitesListProps {
  teamInvitesList: TeamMember[];
  teamMember: any;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClose: () => void;
  addNewCustomerModalOpen: boolean;
  setAddNewCustomerModalOpen: (val: boolean) => void;
}

enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
}
enum ActionType {
  SUSPEND_ACCESS = 'Suspend Access',
  EDIT_DETAILS = 'Edit Details',
  DELETE_USER = 'Delete User',
  NONE = '',
}

const getBackgrounds = (enableEdit: boolean) => {
  return enableEdit
    ? [
        colors.colorVarient.varientA,
        colors.colorVarient.varientB,
        colors.colorVarient.varientC,
        colors.colorVarient.varientD,
        colors.colorVarient.varientE,
        colors.colorVarient.varientF,
        colors.colorVarient.varientG,
        colors.colorVarient.varientH,
        colors.colorVarient.varientI,
        colors.colorVarient.varientJ,
        colors.colorVarient.varientK,
      ]
    : [
        { background: '#DBD1F5', color: '#24118A' },
        { background: '#EFFBDA', color: '#7AA049' },
        { background: '#F6DDD4', color: '#A38E4E' },
        { background: '#DEF0FC', color: '#862E29' },
        { background: '#FDF6D6', color: '#5E9A75' },
        { background: '#F9E9D4', color: '#8D532F' },
        { background: '#F1D5D6', color: '#862E29' },
        { background: '#F1EFE6', color: '#A38E4E' },
        { background: '#DFFBEF', color: '#5E9A75' },
      ];
};

const getTag = (
  mainText: string,
  truncate: number,
  enableEdit: boolean,
  isEdit?: boolean | string,
  onDelete?: () => void,
  theme?: any
) => {
  const backGrounds = getBackgrounds(enableEdit);
  const bgColor = backGrounds[hash(mainText, backGrounds.length)];
  return (
    <View
      style={[
        //@ts-ignore
        {
          //@ts-ignore
          backgroundColor: enableEdit ? bgColor : bgColor.background,
          borderColor: enableEdit ? bgColor : 'transparent',
        },
        styles.tagContainer,
        { width: 'auto', height: 18 },
      ]}
    >
      {mainText?.length < 17 ? (
        <Text
          style={[
            styles.tagText,
            //@ts-ignore
            { color: enableEdit ? colors.white.color : bgColor?.color },
          ]}
        >
          {titleTruncate(mainText, truncate)}
        </Text>
      ) : (
        <Popup
          trigger={
            <Text
              style={[
                styles.tagText,
                //@ts-ignore
                { color: enableEdit ? colors.white.color : bgColor?.color },
              ]}
            >
              {titleTruncate(mainText ?? '-', 17)}
            </Text>
          }
          arrowStyle={{ color: 'transparent' }}
          on={['hover', 'focus']}
        >
          <Text
            style={[
              styles.tagText,

              {
                //@ts-ignore
                color: enableEdit ? colors.white.color : bgColor?.color,
                //@ts-ignore
                backgroundColor: enableEdit ? bgColor : bgColor.background,
              },
            ]}
          >
            {mainText}
          </Text>
        </Popup>
      )}
      {isEdit && (
        <TouchableOpacity
          style={styles.circle}
          onPress={() => {
            onDelete();
          }}
        >
          <Icon
            type="entypo"
            name="cross"
            size={12}
            color={colors.white.color}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
interface ToastObj {
  title?: ToastType;
  message?: string;
  teamMember?: any;
}
export const SupportUserAssignedCustomers: React.FC<TeamInvitesListProps> = ({
  teamInvitesList,
  teamMember,
  onClose,
  // addNewCustomerModalOpen,
  // setAddNewCustomerModalOpen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [selectedTab, setSelectedTab] = useState(0);
  const userType = useGetLoggedInUserType();
  const [modal, setModal] = useState(false);
  const [openOptionsId, setOpenOptionsId] = useState('');
  const [actionType, setActionType] = useState<ActionType>();
  const [selectedTeamMember, setSelectedMember] = useState<TeamMember>();
  const [selectedTeamMemberIndex, setSelectedTeamMemberIndex] = useState(-1);
  const [fetchCFA, CFAResponse] = useLazyGetAllCfaLocationsQuery();

  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<ToastObj>();
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const [showTimeZone, setShowTimeZone] = useState(false);
  const [showRole, setShowRole] = useState(false);
  const [timeZone, setTimeZone] = useState('');
  const [showCfa, setShowCfa] = useState(false);
  const [selectedCfaId, setSelectedCfaId] = useState('');

  const workspaceRolesData = useAppSelector(getRolesList).roles;
  const [fetchsupportList, userSupportListResponse] =
    useLazyGetUserSupportListQuery();

  const [cfa, setCfa] = useState<DropDownOptions>({ mainText: '', id: '' });
  const [role, setRole] = useState<DropDownOptions>({ mainText: '', id: '' });
  // const [role, setRole] = useState('');

  const [customerName, setCustomerName] = useState<any>({
    mainText: '',
    id: '',
  });
  const [isEdit, setIsEdit] = useState(false);
  const [isDisable, setIsDisable] = useState(true);
  const [updateTeam, updateTeamResponse] = useUpdateTeamMemberInviteMutation();
  const [updateCustomerData, updateCustomerResponse] =
    useCreateSupportUserMutation();
  const [fetchCustomers, customersResponse] = useLazyGetCustomersQuery();

  const [deleteCustomer, deletedCustomerResponse] = useDeleteCustomerMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [setError, errorMessage] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);
  const [type, setType] = useState(null);
  const [typeList, setTypeList] = useState([]);

  const [showExpiryDate, setShowExpiryDate] = useState(false);
  const [cfaListOpen, setCfaListOpen] = useState(false);
  const [selectedCfas, setSelectedCfas] = useState([]);
  const [customersList, setCustomersList] = useState([]);
  const [worspaceCFALocationMap, setWorkspaceCFALocationMap] = useState({});
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState('');
  const [selectedWorkspaceRoleId, setSelectedWorkspaceRoleId] = useState('');
  const [addNewCustomerModalOpen, setAddNewCustomerModalOpen] = useState(false);

  const rolesList = workspaceRolesData?.map((i) => ({
    ...i,
    mainText: i?.title,
  }));
  //  [
  //   { mainText: 'CFA', id: '1' },
  //   { mainText: 'Principal', id: '2' },
  // ];

  const optionsRef = useRef() as any;

  const onChangeText = (v, callBack, list) => {
    let val = list?.find((i) => i?.id === v);
    callBack(val);
  };

  const getGradientColors = () => {
    return isDisable ? ['#999', '#999'] : ['#4481B4', '#22415A'];
  };

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  React.useEffect(() => {
    fetchCustomers({});
  }, []);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  React.useEffect(() => {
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
      setCfa({
        mainText: CFAResponse?.data?.cfas?.cfas?.find(
          (item) => item?.id === selectedCfaId
        )?.supplierName,
        id: selectedCfaId,
      });
      setWorkspaceCFALocationMap({ ...tempWorkspaceCFALocations });
      setModal(true);
    }
  }, [CFAResponse]);

  React.useEffect(() => {
    if (addNewCustomerModalOpen) {
      setExpiryDate(null);
      setRole(null);
      setModal(true);
      setIsEdit(true);
      setActionType(ActionType.EDIT_DETAILS);
      setSelectedMember(null);
    }
  }, [addNewCustomerModalOpen]);

  React.useEffect(() => {
    console.log(customersResponse);

    if (customersResponse.isSuccess) {
      setCustomersList(
        customersResponse?.data?.workspaces?.map((i) => {
          return {
            mainText: i?.spaceName,
            id: { id: i?.id, isSeller: i?.isSeller, isBuyer: i?.isBuyer },
          };
        })
      );
    }
  }, [customersResponse]);

  const updateAssignedCustomer = (
    actionType: ActionType,
    teamMember: TeamMember,
    isActive?: boolean
  ) => {
    switch (actionType) {
      case ActionType.DELETE_USER:
        deleteCustomer({
          id: selectedTeamMember?.workspaceRole?.id
            ? selectedTeamMember?.workspaceRole?.id
            : '',
        });
        break;
      case ActionType.SUSPEND_ACCESS:
        // updateTeam({
        //   workspaceId,
        //   teamMemberDetails: {
        //     employeeCode: teamMember?.employeeCode,
        //   },
        //   isActive: isActive ? false : true,
        // });
        break;
      default:
        break;
    }
  };

  const saveChanges = (action) => {
    const existingWorkspaceRolesList = teamMember?.workspaceRoles;
    /// EDIT CUSTOMER WORKSPACE MAP
    let newWorkspaceRolesList;
    if (action !== 'delete') {
      if (!addNewCustomerModalOpen) {
        newWorkspaceRolesList = existingWorkspaceRolesList.map(
          (item, index) => {
            console.log(role);

            if (index === selectedTeamMemberIndex) {
              return {
                workspaceId: selectedTeamMember?.workspace?.id
                  ? selectedTeamMember?.workspace?.id
                  : '',
                roles: [role.slug],
                endDate: expiryDate,
                startDate: item.startDate,
                userType: role.slug === 'cfa' ? 'CFA' : 'Member',
                cfaId: cfa.id,
              };
            }
            return {
              workspaceId: item.workspace?.id,
              endDate: item.endDate,
              roles: [item.workspaceRole?.slug],
              startDate: item.startDate,
              userType: item.userType,
              cfaId: item.cfaId,
            };
          }
        );
      } else {
        newWorkspaceRolesList = [
          ...existingWorkspaceRolesList.map((item) => ({
            workspaceId: item.workspace?.id,
            endDate: item.endDate,
            roles: [item.workspaceRole?.slug],
            startDate: item.startDate,
            userType: item.userType,
            cfaId: item.cfaId,
          })),
          {
            workspaceId: customerName.id?.id,
            endDate: expiryDate,
            roles: [role.slug],
            startDate: new Date(),
            userType: role.slug === 'cfa' ? 'CFA' : 'Member',
            cfaId: cfa.id,
          },
        ];
      }
    } else {
      newWorkspaceRolesList = [
        ...existingWorkspaceRolesList.map((item) => ({
          workspaceId: item.workspace?.id,
          endDate: item.endDate,
          roles: [item.workspaceRole?.slug],
          startDate: item.startDate,
          userType: item.userType,
          cfaId: item.cfaId,
        })),
      ];
      newWorkspaceRolesList.splice(selectedTeamMemberIndex, 1);
    }

    const body = {
      userId: teamMember?.id ? teamMember?.id : '',
      role: 'support',
      email: teamMember.email,
      mobile: teamMember.mobile,
      firstName: teamMember.firstName,
      workspaceRoles: newWorkspaceRolesList,
    };

    // updateTeamMember({
    //   workspaceId,
    //   userType: teamDetails?.type,
    //   roleIds: roles,
    //   inviteId: teamMember?.id,
    //   teamMemberDetails: {
    //     employeeName: teamDetails?.fullName,
    //   },
    // });
    // if (teamDetails?.emailAdress !== teamMember?.email) {
    //   updateEmailId();
    // }
    // if (
    //   teamDetails?.mobileNumber !==
    //   teamMember?.mobile.slice(3, teamMember?.mobile?.length)
    // ) {
    //   updateMobileNumber();
    // }
    updateCustomerData(body);
  };

  React.useEffect(() => {
    if (updateCustomerResponse?.isSuccess) {
      setModal(false);
      setToastMessage({
        message: 'Customer Edited successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
      setIsEdit(false);
      setOpenOptionsId('');
      setModal(false);
      onClose();
      fetchsupportList('');
      setAddNewCustomerModalOpen(false);
    }
  }, [updateCustomerResponse]);

  React.useEffect(() => {
    setOpenWarningModal(false);
    if (deletedCustomerResponse?.isSuccess) {
      if (actionType === ActionType.DELETE_USER) {
        setModal(false);
        setToastMessage({
          message: 'Customer Deleted successfully',
          title: ToastType.SUCCESS,
        });
        setToast(true);
      }
      onClose();
      fetchsupportList('');
    }
  }, [deletedCustomerResponse]);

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

  const renderCustomPopup = (item, isCFA: boolean, index) => (
    <CustomPopUp
      popupRef={optionsRef}
      icon={
        <View
          style={[
            {
              marginHorizontal: 20,
              borderRadius: 4,
              height: 32,
              width: 32,
            },
            openOptionsId === item?.workspace?.id && {
              ...theme.filterButton.selected,
              borderWidth: 1,
            },
          ]}
        >
          <View style={{ padding: 8 }}>
            <Icon
              type={'entypo'}
              name={'dots-three-vertical'}
              size={16}
              color={
                openOptionsId === item?.workspace?.id
                  ? theme.filterButton.selected.borderColor
                  : theme.filter.text
              }
            />
          </View>
        </View>
      }
      event="click"
      open={openOptionsId === item?.workspace?.id}
      onOpen={() => setOpenOptionsId(item?.workspace?.id)}
      onClose={() => setOpenOptionsId('')}
      arrow={false}
      color={theme.primary}
      position={['bottom left']}
      content={
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme?.menu?.background,
              borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
              height: 70,
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.subContainer,
              {
                backgroundColor:
                  actionType === ActionType.EDIT_DETAILS
                    ? theme.enableEdit
                      ? theme.input.label
                      : '#4481B41A'
                    : 'transparent',
              },
            ]}
            onPress={() => {
              setActionType(ActionType.EDIT_DETAILS);
              setSelectedMember(item);
              setSelectedTeamMemberIndex(index);
              setOpenOptionsId('');
              setRole({
                mainText: item?.workspaceRole?.title,
                id: item?.workspaceRole?.slug,
                slug: item?.workspaceRole?.slug,
              });
              setCustomerName({
                mainText: item?.workspace?.spaceName,
                id: {
                  id: item?.workspace?.id,
                  isSeller: item?.workspace?.isSeller,
                  isBuyer: item?.workspace?.isBuyer,
                },
              });
              setSelectedWorkspaceId(item?.workspace?.id);
              setSelectedCfaId(item?.cfaId);
              fetchCFA({
                workspaceId: item?.workspace?.id,
              });

              // setRole(item?.workspaceRole?.slug);
              setExpiryDate(item?.endDate || '');
              // if (item?.workspaceRole?.slug !== 'cfa') {
              setModal(true);
              // }
              setIsEdit(true);
            }}
          >
            <Text
              style={{
                color:
                  actionType === ActionType.EDIT_DETAILS
                    ? theme.enableEdit
                      ? '#fff'
                      : '#4481B4'
                    : theme.enableEdit
                    ? theme.input.label
                    : '#1D1D22',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Edit Customer
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.subContainer,
              {
                backgroundColor:
                  actionType === ActionType.DELETE_USER
                    ? theme.enableEdit
                      ? theme.input.label
                      : '#4481B41A'
                    : 'transparent',
              },
            ]}
            onPress={() => {
              setSelectedMember(item);
              setSelectedTeamMemberIndex(index);
              setActionType(ActionType.DELETE_USER);
              setWarningMessage(`Do you want to remove  customer access`);
              setOpenOptionsId('');
              setOpenWarningModal(true);
              setSelectedWorkspaceRoleId(item?.id);
              setSelectedTeamMemberIndex(index);
            }}
          >
            <Text
              style={{
                color:
                  actionType === ActionType.DELETE_USER
                    ? theme.enableEdit
                      ? '#fff'
                      : '#4481B4'
                    : theme.enableEdit
                    ? theme.input.label
                    : '#1D1D22',
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingBottom: 6,
              }}
            >
              Delete Customer
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );

  const getRowCellDataMap = (teamInvitesList: TeamMember) => {
    return teamInvitesList?.workspaceRoles?.map((item: any, index) => {
      return {
        customers: (
          <View
            style={[
              styles.profileContainer,
              { width: wp(window.innerWidth < 1500 ? 13 : 16) },
            ]}
          >
            <Avatar
              title={item?.workspace?.spaceName}
              cfa={true}
              profileUrl={item?.workspace?.profilePic}
              size={32}
            />
            <View style={[styles.flexColumn, { marginLeft: 8 }]}>
              <View style={styles.flexRow}>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedMember(item);
                    setSelectedTeamMemberIndex(index);
                    setModal(true);
                  }}
                >
                  <Text
                    style={[
                      styles.title,
                      {
                        color: '#1D1D22',
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 16,
                      },
                    ]}
                  >
                    {titleTruncate(
                      item?.workspace?.spaceName,
                      window.innerWidth < 1500 ? 24 : 30
                    ) ?? 'NA'}
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={styles.flexRow}>
                <Text
                  style={[
                    styles.text,
                    {
                      color: theme.enableEdit ? theme.text.primary : '#808285',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 14,
                    },
                  ]}
                >
                  {`${item?.userType ? `${item?.userType}` : ''}`}
                </Text>
              </View>
            </View>
          </View>
        ),
        roleAndExpiryDate: (
          <View style={[styles.flexR]}>
            <View style={[styles.flexRow]}>
              <View style={[styles.flexColumn, { marginLeft: 8 }]}>
                <View style={styles.flexRow}>
                  <Text
                    style={[
                      styles.title,
                      {
                        color: '#1D1D22',
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 16,
                      },
                    ]}
                  >
                    {titleTruncate(item?.workspaceRole?.title, 16) ?? 'NA'}
                  </Text>
                </View>
                <View style={styles.flexRow}>
                  <Text
                    style={[
                      styles.text,
                      {
                        color: theme.enableEdit
                          ? theme.text.primary
                          : '#808285',
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        fontSize: 14,
                      },
                    ]}
                  >
                    {moment(item?.endDate).format('DD/MM/YYYY')}
                  </Text>
                </View>
              </View>
              <View style={{ paddingLeft: 25 }}>
                {renderCustomPopup(item, item?.userType === 'CFA', index)}
              </View>
            </View>
          </View>
        ),
        // actions: (
        //   <View>
        //     {inviteId !== item?.id &&
        //       renderCustomPopup(item, item?.userType === 'CFA')}
        //   </View>
        // ),
      };
    });
  };

  const EditContent = () => {
    return (
      <View style={styles.shareLinkContainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
          <div
            style={{
              borderRadius: '50%',
              width: 27,
              height: 27,
              backgroundColor: '#D5DBE8',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Icon
              onPress={() => setModal(false)}
              type="antdesign"
              name="close"
              size={19}
              style={{
                color: '#9295A5',
                marginTop: 2,
              }}
            />
          </div>
        </View>
        <Text
          numberOfLines={1}
          style={{
            ...theme.fontConfig.bold,
            fontSize: 22,
            color: colors.eerieBlack.teritiary,
            textAlign: 'center',
          }}
        >
          {addNewCustomerModalOpen ? 'Add' : 'Edit'} Customer
        </Text>
        <View
          style={{
            marginTop: 40,
            marginLeft: 40,
            marginRight: 30,
            width: '27rem',
            display: 'flex',
          }}
        >
          <View>
            <SelectDynamicDropDown
              data={customersList}
              title="Customer Name*"
              disabled={!addNewCustomerModalOpen}
              disableAnimation={true}
              labelStyles={[
                {
                  fontWeight: '800',
                  color: !addNewCustomerModalOpen
                    ? '#29346280'
                    : 'rgb(36, 43, 53)',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontSize: 12,
                },
              ]}
              textStyles={[
                {
                  color: !addNewCustomerModalOpen
                    ? '#29346280'
                    : 'rgb(36, 43, 53)',
                },
              ]}
              // selectedValue={
              //   addNewCustomerModalOpen
              //     ? customerName
              //     : {
              //         mainText: selectedTeamMember?.workspace?.spaceName,
              //         id: '1',
              //       }
              // }
              selectedValue={customerName}
              containerStyles={[styles.selectContainerStyle]}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              changeSelected={(v: any) => {
                fetchCFA({ workspaceId: v.id });
                setSelectedWorkspaceId(v?.id);

                onChangeText(v, setCustomerName, customersList);
              }}
              onOpen={() => {}}
            />
            <SelectDynamicDropDown
              data={rolesList.filter((rli) => {
                if (rli.id === 'sales') {
                  return false;
                }
                if (!customerName.id.isSeller && rli.mainText === 'CFA') {
                  return false;
                }
                if (['Admin', 'CFA', 'Member'].includes(rli.mainText)) {
                  return true;
                }
                return false;
              })}
              title="Role*"
              labelStyles={[
                {
                  fontWeight: '800',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontSize: 12,
                },
              ]}
              containerStyles={[styles.selectContainerStyle]}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              selectedValue={role}
              changeSelected={(v) => onChangeText(v, setRole, rolesList)}
              onOpen={() => {}}
            />
            {/* <SelectDynamicDropDown
              data={[]}
              title="Type*"
              labelStyles={[
                {
                  fontWeight: '800',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontSize: 12,
                },
              ]}
              containerStyles={[styles.selectContainerStyle]}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              selectedValue={role}
              changeSelected={(v) => onChangeText(v, setRole, rolesList)}
              onOpen={() => {}}
            /> */}
            {role?.mainText === 'CFA' && (
              <SelectDropDown
                // enableSearch
                // initialValue={}
                title={
                  CFAResponse.isLoading ? (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      Loading CFA locations
                      <LoadingSpinner
                        containerStyle={{ marginLeft: 12 }}
                        size={'small'}
                      />
                    </div>
                  ) : !addNewCustomerModalOpen ? (
                    `Update CFA Location* [ ${cfa.mainText} ] `
                  ) : (
                    'Select CFA Location'
                  )
                }
                containerStyle={{
                  flex: 1,
                  paddingRight: 6,
                  paddingVertical: 6,
                  marginBottom: 16,
                }}
                textStyle={{
                  borderRadius: 6,
                  fontSize: 14,
                }}
                optionList={
                  worspaceCFALocationMap[selectedWorkspaceId]?.sort(function (
                    a,
                    b
                  ) {
                    if (a.mainText < b.mainText) {
                      return -1;
                    }
                    if (a.mainText > b.mainText) {
                      return 1;
                    }
                    return 0;
                  }) ?? []
                }
                arrowSize={12}
                inputHeight={50}
                onSelect={(item) => {
                  onChangeText(
                    item,
                    setCfa,
                    worspaceCFALocationMap[selectedWorkspaceId]
                  );
                }}
              />
              // <SelectDynamicDropDown
              //   data={worspaceCFALocationMap[selectedWorkspaceId] ?? []}
              //   title="Select CFA Location"
              //   labelStyles={[
              //     {
              //       fontWeight: '800',
              //       fontFamily: theme.fontConfig.bold.fontFamily,
              //       fontSize: 12,
              //       // color:
              //       //   role?.mainText?.toLowerCase() === 'cfa' && '#29346280',
              //     },
              //   ]}
              //   containerStyles={[styles.selectContainerStyle]}
              //   dropDownContainerStyles={[styles.dropDownContainerStyles]}
              //   selectedValue={cfa}
              //   changeSelected={(v: any) => {
              //     onChangeText(
              //       v,
              //       setCfa,
              //       worspaceCFALocationMap[selectedWorkspaceId]
              //     );
              //   }}
              //   onOpen={() => {
              //     console.log(worspaceCFALocationMap, selectedWorkspaceId);
              //   }}
              // />
            )}

            {/* <SelectDropDown
              data={[
                'sjknxdfghj',
                'fdsfgbcfgh',
                'edfghgh',
                'rdrfxcvjh',
                'jhfgnhvb',
              ]}
              title="Select Cfa Location"
              containerStyles={[
                styles.selectContainerStyle,
                { marginTop: 20, marginRight: 18 },
              ]}
              labelStyles={[
                {
                  fontWeight: '800',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontSize: 12,
                  color:
                    !['cfa', '', undefined, null].includes(
                      role?.mainText?.toLowerCase()
                    ) && '#29346280',
                },
              ]}
              isEditTM
              disabled={
                !['cfa', '', undefined, null].includes(
                  role?.mainText?.toLowerCase()
                )
              }
              multiSelectStyle={{ width: 380 }}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={cfaListOpen}
              setShowDropdown={setCfaListOpen}
              optionList={selectedCfas}
              multiSelect={true}
              iconStyles={{ marginLeft: -10 }}
              multiOption
              changeSelectedOptions={(v) => {
                const list = [
                  'sjknxdfghj',
                  'fdsfgbcfgh',
                  'edfghgh',
                  'rdrfxcvjh',
                  'jhfgnhvb',
                ]?.filter((x) => v.includes(x));
                setSelectedCfas(list);
                // setRoles(list);
                // setTeamDetails({ ...teamDetails, roles: v });
              }}
              onOpen={() => null}
            /> */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                disablePast
                // open={showExpiryDate}
                label={'Expiry Date*'}
                value={expiryDate ? dayjs(expiryDate) : null}
                // maxDate={dayjs(new Date())}
                // onError={(newError) => setError(newError)}
                className=""
                slots={{
                  popper: (props) => (
                    <Popper {...props} sx={{ ...props.sx, zIndex: 14000 }} />
                  ),
                }}
                // slotProps={{
                //   textField: {
                //     // onClick: () => setShowExpiryDate(true),
                //     onChange: (newValue) => setExpiryDate(newValue),
                //     value: expiryDate ? dayjs(expiryDate) : null,
                //     helperText: errorMessage,
                //   },
                // }}
                onChange={(newValue) => {
                  // console.log(newValue, 'newValue');
                  setExpiryDate(newValue);
                  // onChangeText(newValue, setCfa);
                }}
                format="DD/MM/YYYY"
                sx={{
                  width: '100%',
                  '& .MuiInputLabel-root': {
                    color: '#1D1D1D',
                    fontWeight: '800',
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    fontSize: 12,
                  },
                  '& .MuiInputBase-root': {
                    height: 50,
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#979797' }, //styles the label
                  '& .MuiOutlinedInput-root': {
                    '&:hover > fieldset': {
                      borderColor: '#29346280',
                    },
                    borderRadius: '5px',
                    borderWidth: '3px',
                    fontSize: 15,
                  },
                }}
              />
            </LocalizationProvider>
            <View style={styles.button}>
              <Button
                variant={'gradient'}
                text={'Save Changes'}
                onPress={() => {
                  saveChanges('not delete');
                }}
                // disabled={isEdit ? isDisable : false}
                gradientColors={
                  isEdit
                    ? Object.values(theme.gradientButton)
                    : getGradientColors()
                }
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              />
            </View>
          </View>
        </View>
      </View>
    );
  };

  // const DeleteContent = () => {
  //   return (
  //     <View>
  //     <View style={{ alignItems: 'center', justifyContent: 'center' }}>
  //       <Image
  //         source={{ uri: SVGS.WarningSymbol }}
  //         style={{
  //           height: 100,
  //           width: 100,
  //         }}
  //       />
  //       <View style={{ marginVertical: 50, alignItems: 'center' }}>
  //         <Text
  //           style={{
  //             fontSize: 22,
  //             ...theme.fontConfig.bold,
  //             color: theme.text.primary,
  //             lineHeight: 25,
  //             marginBottom: 12,
  //           }}
  //         >

  //           {'Warning'}
  //         </Text>
  //         <Text
  //           style={{
  //             fontSize: 16,
  //             ...theme.fontConfig.regular,
  //             color: theme.text.primary,
  //             width: '90%',
  //             textAlign: 'center',
  //           }}
  //         >
  //           {warningMessage}
  //         </Text>
  //       </View>
  //     </View>
  //     <View
  //       style={{
  //         flexDirection: 'row',
  //         alignItems: 'center',
  //         flex: 1,
  //         justifyContent: 'space-between',
  //       }}
  //     >
  //       <Button
  //         variant="plain"
  //         text="Cancel"
  //         disabled={false}
  //         outerStyle={{ width: '49%' }}
  //         style={{
  //           borderRadius: 6,
  //           alignItems: 'center',
  //           justifyContent: 'center',
  //           borderColor: colors.steelBlue.color,
  //           borderWidth: 1,
  //           paddingVertical: 18,
  //         }}
  //         textStyle={[
  //           theme.fontConfig.bold,
  //           { fontSize: 16, color: colors.steelBlue.color },
  //         ]}
  //         plainColor={colors.transparent.color}
  //         // onPress={() => setOpenWarningModal(false)}
  //       />
  //       <Button
  //         variant="plain"
  //         text={"Delete"}
  //         outerStyle={{ width: '49%' }}
  //         style={{
  //           borderRadius: 6,
  //           alignItems: 'center',
  //           justifyContent: 'center',
  //           paddingVertical: 18,
  //         }}
  //         textStyle={[
  //           theme.fontConfig.bold,
  //           { fontSize: 16, color: colors.white.color },
  //         ]}
  //         plainColor={theme.status.danger}
  //         onPress={() => null}
  //         // isLoading={isLoading ? isLoading : false}
  //       />
  //     </View>
  //   </View>
  //   )
  // }

  //@ts-ignore
  const columnConfig: Record<ColumnKey, ColumnConfig> = {
    customers: {
      name: 'Customers',
      field: 'component',
      headerExtra: {
        type: 'linkButton',
        title: '+ Add',
        handleClick: () => {
          setAddNewCustomerModalOpen(true);
        },
      },
    },
    // action: {
    //   name: 'Ordered Qty',
    //   field: 'component',
    //   alignment: 'flex-end',

    //   headerExtra: {
    //     type: 'kababMenu',
    //     title: '...',
    //     details: '',
    //     handleClick: setOpenWarningModal,
    //   },
    // },
    roleAndExpiryDate: {
      name: 'Role / Expiry Date',
      isComponent: true,
    },
  };
  const columns = useReactTableCell(columnConfig);

  return (
    <View
      style={{
        flex: 1,
        // padding: 15,
        paddingTop: 0,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(teamMember ?? [])}
          isFixed={true}
        />
      </div>

      <Modal
        animationType="fade"
        transparent
        visible={modal}
        onDismiss={() => {
          if (addNewCustomerModalOpen) {
            setAddNewCustomerModalOpen(false);
          }
          setModal(false);
        }}
        style={{
          width: 548,
          height: 490,
          position: 'absolute',
          top: 200,
          left: 35,
        }}
      >
        {EditContent()}
      </Modal>
      {/* <MuiModal
        sx={{
          width: 548,
          height: 490,
          top: '20%',
          left: '35%',
          zIndex: 10000,
        }}
        open={modal}
        onClose={() => {
          setModal(false);
        }}
      >
        {EditContent()}
      </MuiModal> */}
      <WarningModal
        open={openWarningModal}
        warningText={
          actionType === ActionType.DELETE_USER ? 'Are You Sure?' : ''
        }
        warningTextStyles={{
          fontFamily: theme.fontConfig.bold.fontFamily,
          fontSize: 22,
        }}
        contentTextStyles={{
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 16,
          color: '#808080',
          fontWeight: '600',
        }}
        warningMessage={renderWarningMessage}
        buttonText={
          actionType === ActionType.DELETE_USER
            ? 'Remove Customer'
            : selectedTeamMember?.isActive
            ? 'Suspend'
            : 'Re Active'
        }
        width="548px"
        height="502px"
        contentMarginTop="20px"
        contentWidth="85%"
        gradient={true}
        buttonBackground="transparent linear-gradient(90deg, #4481B4 0%, #22415A 100%) 0% 0% no-repeat padding-box"
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          deleteCustomer({ id: selectedWorkspaceRoleId });
        }}
      />
      <Toast
        open={toastMessage?.message?.length > 0 && toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
        toastType={toastMessage?.title}
      />
    </View>
  );
};;;;;;;;;;;;;;;;;

const styles = StyleSheet.create({
  dropDownContainerStyles: {
    width: '27rem',
    borderColor: '#29346280',
    marginRight: 15,
  },
  selectContainerStyle: {
    height: 50,
    width: '27rem',
    marginRight: 15,
    marginVertical: 5,
    fontSize: 12,
  },
  shareLinkContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    alignSelf: 'center',
    minWidth: 400,
    position: 'absolute',
    top: '26%',
    left: '33%',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subHeader: {
    textAlign: 'left',
    color: colors.eerieBlack.opacity40,
    marginTop: 15,
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkInput: {
    flex: 1,
    paddingLeft: 10,
    paddingVertical: 10,
  },
  dataInput: {
    marginRight: 10,
    borderColor: 'transparent',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexR: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
  },
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 2,
    marginVertical: 3,
    alignItems: 'center',
  },
  flexColumn: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    marginRight: 4,
    fontSize: 16,
  },
  text: {
    fontSize: 12,
  },
  text2: {
    fontSize: 16,
  },
  tagText: {
    fontSize: 12,
    color: colors.white.color,
    lineHeight: 25,
    ...fontConfig.default.regular,
  },
  container2: {
    alignItems: 'center',
    flexDirection: 'row',
    width: 'auto',
  },
  tagContainer2: {
    minWidth: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container3: {
    maxWidth: 350,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 156,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  modalContainer: {
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    height: 144,
    width: 191,
    borderRadius: 4,
    flexDirection: 'column',
  },
  circle: {
    marginHorizontal: 5,
    height: 14,
    width: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.manatee.color,
  },
  statusContainer: {
    width: 'auto',
    backgroundColor: '#9399B0',
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
  },
  button: {
    paddingVertical: 10,
    marginRight: 5,
    borderRadius: 6,
    width: 380,
    marginTop: 15,
    marginBottom: 10,
    alignSelf: 'center',
  },
});

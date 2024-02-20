import React, { useContext, useState, useRef } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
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
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  TeamMember,
  useAppSelector,
  getUserData,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SupportUserDetailsDrawer } from './support-user-details-drawer';
import './style.css';

interface TeamInvitesListProps {
  teamInvitesList: TeamMember[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
  SUSPENDED = 'S',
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

export const getTag = (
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
export interface ToastObj {
  title: ToastType;
  message: string;
}
export const SupportUserList: React.FC<TeamInvitesListProps> = ({
  teamInvitesList,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log('support user lists => ', teamInvitesList);
  const [selectedTab, setSelectedTab] = useState(0);
  const userType = useGetLoggedInUserType();
  const [modal, setModal] = useState(false);
  const [openOptionsId, setOpenOptionsId] = useState('');
  const [actionType, setActionType] = useState<ActionType>();
  const [selectedTeamMember, setSelectedMember] = useState<TeamMember>();
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<ToastObj>();
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const optionsRef = useRef() as any;

  const [updateCustomerData, updateCustomerResponse] =
    useUpdateCustomerMutation();
  const [deleteCustomer, deletedCustomerResponse] = useDeleteCustomerMutation();

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  React.useEffect(() => {
    if (updateCustomerResponse?.isSuccess) {
      setToastMessage({
        message: 'Customer Edited successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
    }
  }, [updateCustomerResponse]);

  React.useEffect(() => {
    if (deletedCustomerResponse?.isSuccess) {
      setModal(false);
      setToastMessage({
        message: 'Customer Deleted successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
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
      case InviteStatus.SUSPENDED:
        return (
          <Icon name="pausecircle" type="antdesign" color="#C93532" size={12} />
        );
      default:
        return null;
    }
  };

  const renderMemberStatus = (inviteStatus: string) => {
    switch (inviteStatus) {
      case InviteStatus.ACCEPT:
        return 'Accepted';
      case InviteStatus.SUSPENDED:
        return 'Suspended';
      case InviteStatus.NOT_INVITED:
        return 'Not Invited';
      case InviteStatus.PENDING:
        return 'Pending';
      default:
        return '';
    }
  };

  const renderCustomPopup = (item, isCFA: boolean) => (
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
            openOptionsId === item?.id && {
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
                openOptionsId === item?.id
                  ? theme.filterButton.selected.borderColor
                  : theme.filter.text
              }
            />
          </View>
        </View>
      }
      event="click"
      open={openOptionsId === item?.id}
      onOpen={() => setOpenOptionsId(item?.id)}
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
              height: 144,
            },
          ]}
        >
          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: theme.filter.divider,
            }}
          />
          <TouchableOpacity
            style={[
              styles.subContainer,
              {
                backgroundColor:
                  actionType === ActionType.SUSPEND_ACCESS
                    ? theme.enableEdit
                      ? theme.input.label
                      : '#4481B41A'
                    : 'transparent',
              },
            ]}
            onPress={() => {
              // setSelectedMember(item);
              // setActionType(ActionType.SUSPEND_ACCESS);
              // setWarningMessage(
              //   item?.isActive
              //     ? `Are you sure, want to suspend ${item?.name}`
              //     : `Are you sure, want to Re-Active ${item?.name}`
              // );
              // setOpenOptionsId('');
              // setOpenWarningModal(true);
            }}
          >
            <Text
              style={{
                color:
                  actionType === ActionType.SUSPEND_ACCESS
                    ? theme.enableEdit
                      ? '#fff'
                      : '#4481B4'
                    : theme.enableEdit
                    ? theme.input.label
                    : '#1D1D22',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {'Resend Invite'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.subContainer,
              {
                backgroundColor:
                  actionType === ActionType.SUSPEND_ACCESS
                    ? theme.enableEdit
                      ? theme.input.label
                      : '#4481B41A'
                    : 'transparent',
              },
            ]}
            onPress={() => {
              // setSelectedMember(item);
              // setActionType(ActionType.SUSPEND_ACCESS);
              // setWarningMessage(
              //   item?.isActive
              //     ? `Are you sure, want to suspend ${item?.name}`
              //     : `Are you sure, want to Re-Active ${item?.name}`
              // );
              // setOpenOptionsId('');
              // setOpenWarningModal(true);
            }}
          >
            <Text
              style={{
                color:
                  actionType === ActionType.SUSPEND_ACCESS
                    ? theme.enableEdit
                      ? '#fff'
                      : '#4481B4'
                    : theme.enableEdit
                    ? theme.input.label
                    : '#1D1D22',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item?.isActive === false ? 'Re-Active' : 'Suspend Access'}
            </Text>
          </TouchableOpacity>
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
              // setActionType(ActionType.EDIT_DETAILS);
              // setSelectedMember(item);
              // setOpenOptionsId('');
              // setModal(true);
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
              Edit Details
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
              // setSelectedMember(item);
              // setActionType(ActionType.DELETE_USER);
              // setWarningMessage(`Are you sure, want to delete ${item?.name}`);
              // setOpenOptionsId('');
              // setOpenWarningModal(true);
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
              }}
            >
              Delete User
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );

  const supportListStyle: Record<string, React.CSSProperties> = {
    actionMenu: {
      backgroundColor: '#FFFFFF',
      boxShadow: '0px 0px 20px #0000001F',
      border: '1px solid #C9CCD680',
      borderRadius: '4px',
      paddingBlock: '4px',
    },
    actionMenuText: {
      fontFamily: theme.fontConfig.regular.fontFamily,
      fontSize: 14,
      color: '#1D1D22',
    },
  };

  const actionMenuList = [
    {
      text: 'Edit User',
      onClick: () => {},
    },
    {
      text: 'Suspend User',
      onClick: () => {},
    },
    {
      text: 'Remove User',
      onClick: () => {},
    },
  ];

  const getRowCellDataMap = (teamInvitesList: TeamMember[]) => {
    console.log('teamInvitesList => ', teamInvitesList);
    return teamInvitesList?.map((item: TeamMember) => {
      return {
        user: (
          <View style={styles.profileContainer}>
            <Avatar
              title={item?.firstName}
              cfa={true}
              profileUrl={item?.profilePic}
              size={32}
            />
            <View style={[styles.flexColumn, { marginLeft: 8 }]}>
              <View style={styles.flexRow}>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedMember(item);
                    setModal(true);
                  }}
                >
                  <Text
                    style={[
                      styles.title,
                      {
                        color: theme.table.underline,
                        fontFamily: theme.fontConfig.semiBold.fontFamily,
                        textDecorationLine: 'underline',
                        fontSize: 16,
                      },
                    ]}
                  >
                    {titleTruncate(
                      `${item?.firstName ? item?.firstName : ''} ${
                        item?.lastName ? item?.lastName : ''
                      }`,
                      16
                    ) ?? 'NA'}
                  </Text>
                </TouchableOpacity>
                <CustomPopUp
                  icon={renderStatus(item?.inviteStatus)}
                  position={['bottom left']}
                  event={'hover'}
                  content={
                    <View style={styles.statusContainer}>
                      <Text
                        style={[
                          styles.statusText,
                          { fontFamily: theme.fontConfig.regular.fontFamily },
                        ]}
                      >
                        {renderMemberStatus(item?.inviteStatus)}
                      </Text>
                    </View>
                  }
                />
              </View>
              <View style={styles.flexRow}>
                <Text
                  style={[
                    styles.text,
                    {
                      color: theme.enableEdit ? theme.text.primary : '#808285',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 12,
                    },
                  ]}
                >
                  {`${
                    item?.mobile
                      ? `+${item?.mobile?.slice(1, 3)}${item?.mobile?.slice(
                          3
                        )} `
                      : ''
                  }`}
                </Text>
              </View>
            </View>
          </View>
        ),
        email: item?.email ?? '-',
        assignedCustomers: item?.workspaceRoles?.length,
        //  {
        //   title: item?.workspaceRoles?.length
        //     ? item?.workspaceRoles?.length
        //     : '-',
        //   isHyperLink: true,
        // },
        // actions: (
        //   <View>
        //     {inviteId !== item?.id &&
        //       renderCustomPopup(item, item?.userType === 'CFA')}
        //   </View>
        // ),
        manage: {
          title: 'Manage',
          isHyperLink: true,
          navigate: () => {},
        },
        actions: (
          <Popup
            trigger={
              <span
                style={{
                  color: '#9295a5',
                  fontSize: 24,
                  cursor: 'pointer',
                }}
              >
                &#8942;
              </span>
            }
            position={['left top']}
            on={['hover']}
            closeOnDocumentClick
            nested
          >
            <div style={supportListStyle.actionMenu}>
              {actionMenuList.map((menuItem) => (
                <div
                  className="tooltip-row"
                  style={supportListStyle.actionMenuText}
                  onClick={menuItem.onClick}
                >
                  {menuItem.text}
                </div>
              ))}
            </div>
          </Popup>
        ),
      };
    });
  };
  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(teamInvitesList ?? []) ?? []}
        isFixed={true}
        TableStyles={{
          border: '2px solid rgba(201, 204, 214, 0.5)',
          borderRadius: '50%',
        }}
      />
      <SupportUserDetailsDrawer
        open={modal}
        setToast={setToast}
        setToastMessage={setToastMessage}
        onClose={() => {
          setModal(false);
          setActionType(ActionType.NONE);
        }}
        teamInvitesList={teamInvitesList}
        teamMember={selectedTeamMember}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        actionType={actionType}
      />
      <Toast
        open={toastMessage?.title?.length > 0 && toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
      />
    </>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 185,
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
    borderRadius: 6,
    paddingHorizontal: 10,
    marginLeft: 30,
  },
  paddingRow: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  popupContainer: {
    shadowColor: colors.black.color,
    shadowOpacity: 0.29,
    shadowRadius: 12,
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: colors.white.color,
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
  },
});

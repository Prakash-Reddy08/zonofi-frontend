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
  Button,
  AddActionModal,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { Toast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import TeamMemberDetailsDrawer from './TeamMemberDetailsDrawer';
import {
  TeamMember,
  getWorkspaceId,
  useAppSelector,
  useUpdateTeamMemberInviteMutation,
  UserType,
  getUserData,
  AssignedCustomer,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { AssignCustomerToTeamMember } from './AssignCustomerToTeamMember';
import { isEmpty } from 'lodash';
import WarningModal from '../Settings/warningModal';

interface TeamInvitesListProps {
  teamInvitesList: TeamMember[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  fetchTeams: () => void;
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

export const getTag = (
  mainText: string,
  truncate: number,
  enableEdit: boolean,
  isEdit?: boolean | string,
  onDelete?: () => void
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
export const TeamInvitesList: React.FC<TeamInvitesListProps> = ({
  teamInvitesList,
  columnConfig,
  fetchTeams,
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedDivisionId, setSelectedDivisionId] = useState('');
  const [openOptionsId, setOpenOptionsId] = useState('');
  const optionsRef = useRef() as any;
  const [actionType, setActionType] = useState<ActionType>();
  const [modal, setModal] = useState(false);
  const [selectedTeamMember, setSelectedMember] = useState<TeamMember>();
  const [updateTeam, updateTeamResponse] = useUpdateTeamMemberInviteMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<ToastObj>();
  const userType = useGetLoggedInUserType();
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [openAddActionModal, setOpenAddActionModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const userId = useAppSelector(getUserData)?.id;
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  /* ... assigned customers to a team member related prps START ...*/
  const [assignedCustomerToTeamMember, setAssignedCustomerToTeamMember] =
    useState<{
      teamMemberId: string;
      name: string;
      actionType: 'Remove' | 'Assign';
      customerList: AssignedCustomer[];
    }>({
      teamMemberId: '',
      actionType: 'Remove',
      name: '',
      customerList: [],
    });
  /* ... assigned customers to a team member related props END...*/

  const toggleAssignedCustomerToMemberAction = () => {
    setAssignedCustomerToTeamMember((prev) => ({
      ...prev,
      actionType: prev.actionType === 'Assign' ? 'Remove' : 'Assign',
    }));
  };

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  React.useEffect(() => {
    if (
      !isEmpty(teamInvitesList) &&
      assignedCustomerToTeamMember.teamMemberId
    ) {
      setAssignedCustomerToTeamMember((prev) => ({
        ...prev,
        customerList:
          teamInvitesList.find(
            (teamMember) => teamMember.id === prev.teamMemberId
          )?.teamCustomers ?? [],
      }));
    }
  }, [teamInvitesList]);
  React.useEffect(() => {
    setOpenWarningModal(false);
    if (
      updateTeamResponse?.data &&
      updateTeamResponse?.isSuccess &&
      updateTeamResponse?.data?.status === 'updated'
    ) {
      setOpenOptionsId('');
      if (actionType === ActionType.DELETE_USER) {
        setToastMessage({
          message: 'delete member successfully',
          title: ToastType.SUCCESS,
        });
        setToast(true);
      } else if (actionType === ActionType.SUSPEND_ACCESS) {
        setToastMessage({
          message: updateTeamResponse?.data?.teamMember?.invite?.isActive
            ? 'Re-Activate member successfully'
            : 'Suspend member successfully',
          title: ToastType.SUCCESS,
        });
        setToast(true);
      }
    } else {
      if (actionType === ActionType.DELETE_USER) {
        setToastMessage({
          //@ts-ignore
          message: updateTeamResponse?.error?.data?.message,
          title: ToastType.ERROR,
        });
        setToast(true);
      } else if (actionType === ActionType.SUSPEND_ACCESS) {
        setToastMessage({
          //@ts-ignore
          message: updateTeamResponse?.error?.data?.message,
          title: ToastType.ERROR,
        });
        setToast(true);
      }
    }
  }, [updateTeamResponse]);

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

  const updateTeamMember = (
    actionType: ActionType,
    teamMember: TeamMember,
    isActive?: boolean
  ) => {
    switch (actionType) {
      case ActionType.DELETE_USER:
        updateTeam({
          workspaceId,
          teamMemberDetails: {
            employeeCode: teamMember?.employeeCode,
          },
          isArchive: true,
        });
        break;
      case ActionType.SUSPEND_ACCESS:
        updateTeam({
          workspaceId,
          teamMemberDetails: {
            employeeCode: teamMember?.employeeCode,
          },
          isActive: isActive ? false : true,
        });
        break;
      default:
        break;
    }
  };

  const renderCustomPopup = (item, isCFA: boolean) => (
    <CustomPopUp
      popupRef={optionsRef}
      icon={
        <View
          style={[
            {
              marginRight: 20,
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
      position={['bottom right']}
      content={
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme?.menu?.background,
              borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
              height:
                userType === 'distributor' || item?.userType === UserType.MEMBER
                  ? 114
                  : 144,
            },
          ]}
        >
          {userType === 'distributor' ||
          item?.userType === UserType.MEMBER ? null : (
            <TouchableOpacity
              onPress={() => {
                setSelectedMember(
                  teamInvitesList?.filter(
                    (x: TeamMember) => x?.id === item?.id
                  )[0]
                );
                setSelectedTab(1);
                setOpenOptionsId('');
                setModal(true);
              }}
            >
              <View style={[styles.subContainer, { paddingVertical: 8 }]}>
                <Text
                  style={{
                    color: theme.enableEdit ? theme.input.label : '#1D1D22',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  {isCFA ? 'Assign CFA' : 'Assign Divisions'}
                </Text>
              </View>
            </TouchableOpacity>
          )}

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
              setSelectedMember(item);
              setActionType(ActionType.SUSPEND_ACCESS);
              setWarningMessage(
                item?.isActive
                  ? `Are you sure, you want to suspend ${item?.name}`
                  : `Are you sure, you want to Re-Active ${item?.name}`
              );
              setOpenOptionsId('');
              setOpenWarningModal(true);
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
              setActionType(ActionType.EDIT_DETAILS);
              setSelectedMember(item);
              setOpenOptionsId('');
              setModal(true);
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
              setSelectedMember(item);
              setActionType(ActionType.DELETE_USER);
              setWarningMessage(
                `Are you sure, you want to delete ${item?.name}`
              );
              setOpenOptionsId('');
              setOpenWarningModal(true);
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

  const renderItems = (itemsList, item, key, truncate, maxLimit) => {
    if (item?.id === selectedDivisionId) {
      maxLimit = itemsList?.length;
    }
    return (
      <View>
        {itemsList?.length > 0 ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {itemsList && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 440,
                }}
              >
                <View style={styles.container2}>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 'auto',
                      maxWidth: 440,
                    }}
                  >
                    {itemsList
                      ?.slice(0, maxLimit)
                      .map((item) =>
                        getTag(
                          item[key],
                          truncate,
                          theme?.enableEdit,
                          false,
                          () => null
                        )
                      )}
                  </View>
                  {itemsList?.length > maxLimit && (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedDivisionId(
                          selectedDivisionId === item.id ? '' : item.id
                        );
                      }}
                      style={styles.tagContainer2}
                    >
                      {selectedDivisionId === item.id ? (
                        <Icon
                          type={'antdesign'}
                          name={'caretup'}
                          size={14}
                          color={
                            theme.enableEdit ? colors.manatee.color : '#A7C7EC'
                          }
                          style={{ marginLeft: -18 }}
                        />
                      ) : (
                        <View
                          style={[
                            {
                              borderColor: theme.enableEdit
                                ? colors.manatee.color
                                : 'transparent',
                              borderStyle: 'solid',
                              borderWidth: 1,
                              borderRadius: 4,
                              backgroundColor: theme.enableEdit
                                ? 'rgb(33, 34, 43)'
                                : '#4481B41A',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.extraValue,
                              {
                                color: theme.enableEdit
                                  ? colors.white.color
                                  : '#4481B4',
                              },
                            ]}
                          >
                            {`+ ${itemsList?.length - maxLimit}`}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.container3}>
            {isUserAllowedToUpdateTeamMember &&
            item?.userId !== userId &&
            item?.inviteType !== 'teamowner' ? (
              <TouchableOpacity
                style={[
                  styles.buttonStyle,
                  {
                    backgroundColor: theme.enableEdit
                      ? 'rgb(33, 34, 43)'
                      : '#4481B41A',
                    borderColor: theme.enableEdit ? '#474747' : '#4481B480',
                  },
                ]}
                onPress={() => {
                  setSelectedMember(
                    teamInvitesList?.filter(
                      (x: TeamMember) => x.id === item.id
                    )[0]
                  );
                  setSelectedTab(1);
                  setModal(true);
                }}
              >
                <Text
                  style={{
                    color: theme.enableEdit ? theme.input.label : '#4481B4',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    fontSize: 16,
                  }}
                >
                  {key === 'name' ? '+ Assign Divisions' : '+ Assign CFA'}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text
                style={{
                  color: theme.enableEdit ? theme.input.label : '#4481B4',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                }}
              >
                -
              </Text>
            )}
          </View>
        )}
      </View>
    );
  };

  const getRowCellDataMap = (teamInvitesList: TeamMember[]) => {
    return teamInvitesList.map((item: TeamMember) => {
      return {
        user: (
          <View style={styles.profileContainer}>
            <Avatar
              title={item?.name}
              cfa={true}
              profileUrl={item?.profilePic}
              size={32}
            />
            <View style={[styles.flexColumn, { marginLeft: 4 }]}>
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
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        textDecorationLine: 'underline',
                      },
                    ]}
                  >
                    {titleTruncate(item?.name, 16) ?? 'NA'}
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
                    },
                  ]}
                >
                  {`${
                    item?.mobile
                      ? `+${item?.mobile?.slice(1, 3)}${item?.mobile?.slice(
                          3
                        )} `
                      : ''
                  }${item?.userType ? ` | ${item?.userType}` : ''} ${
                    item?.inviteType === 'teamowner' ? '| Team Owner' : ''
                  }${item?.userId === userId ? ' | self' : ''}`}
                </Text>
              </View>
            </View>
          </View>
        ),
        role: item?.teamMemberRole?.map((x) => x?.title).join(', '),
        divisionsCFALocation:
          item?.userType === UserType.MEMBER ? (
            <Text
              style={{
                fontSize: 16,
                ...theme.fontConfig.regular,
                color: theme.text.primary,
              }}
            >
              -
            </Text>
          ) : item?.userType === UserType.CFA ? (
            <View style={styles.container3}>
              {renderItems(item?.cfas, item, 'supplierName', 20, 3)}
            </View>
          ) : (
            <View style={styles.container3}>
              {renderItems(item?.divisions, item, 'name', 12, 6)}
            </View>
          ),
        customer: {
          text: 'Assign',
          value: item?.teamCustomers?.length,
          hide:  item?.inviteType === 'teamowner',
          onPress: () => {
            setAssignedCustomerToTeamMember({
              teamMemberId: item.id,
              actionType: item?.teamCustomers?.length ? 'Remove' : 'Assign',
              name: item?.name ?? '',
              customerList: item?.teamCustomers ?? [],
            });
            setOpenAddActionModal(true);
          },
        },
        status:
          item?.inviteType !== 'teamowner'
            ? renderMemberStatus(item?.inviteStatus)
            : '',
        actions:
          isUserAllowedToUpdateTeamMember &&
          item?.inviteType !== 'teamowner' &&
          userId !== item?.userId &&
          renderCustomPopup(item, item?.userType === 'CFA'),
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

  const AddActionSubHeader = () => {
    const firstText =
      assignedCustomerToTeamMember.actionType === 'Assign'
        ? 'to team member'
        : 'from team member';
    const textStyle = {
      ...theme.fontConfig.regular,
      fontSize: 14,
      color: theme.text.tertiary,
    };

    return (
      <div style={styles.addActionSubHeaderContainer}>
        <div style={textStyle}>{firstText}</div>
        <Avatar
          size={24}
          cfa={true}
          title={assignedCustomerToTeamMember.name}
        />
        <div style={textStyle}>{assignedCustomerToTeamMember.name}</div>
      </div>
    );
  };

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(teamInvitesList ?? []) ?? []}
        isFixed={true}
      />
      <TeamMemberDetailsDrawer
        open={modal}
        setToast={setToast}
        setToastMessage={setToastMessage}
        onClose={() => {
          setModal(false);
          setActionType(ActionType.NONE);
        }}
        teamMember={selectedTeamMember}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        actionType={actionType}
      />
      <Toast
        open={toastMessage?.message?.length > 0 && toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMessage?.title}
        description={toastMessage?.message}
        toastType={toastMessage?.title}
      />
      <WarningModal
        open={openWarningModal}
        warningText={actionType === ActionType.SUSPEND_ACCESS ? '' : undefined}
        warningMessage={renderWarningMessage}
        buttonText={
          actionType === ActionType.DELETE_USER
            ? 'Delete'
            : selectedTeamMember?.isActive
            ? 'Suspend'
            : 'Re Active'
        }
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          actionType === ActionType.SUSPEND_ACCESS
            ? updateTeamMember(
                ActionType.SUSPEND_ACCESS,
                selectedTeamMember,
                selectedTeamMember?.isActive
              )
            : updateTeamMember(ActionType.DELETE_USER, selectedTeamMember);
        }}
      />
      <AddActionModal
        isOpen={openAddActionModal}
        onClose={() => setOpenAddActionModal(false)}
        headerText={
          assignedCustomerToTeamMember.actionType === 'Assign'
            ? 'Assign customers'
            : 'Remove customers'
        }
        subHeader={<AddActionSubHeader />}
      >
        <AssignCustomerToTeamMember
          assignedCustomerList={assignedCustomerToTeamMember.customerList}
          teamMemberId={assignedCustomerToTeamMember.teamMemberId}
          actionType={assignedCustomerToTeamMember.actionType}
          toggleAssignedCustomerToMemberAction={
            toggleAssignedCustomerToMemberAction
          }
          handlePostAction={fetchTeams}
        />
      </AddActionModal>
    </>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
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
  addActionSubHeaderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
});

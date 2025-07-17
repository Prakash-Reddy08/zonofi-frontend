import React, { useContext, useState, useRef, useCallback } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import {
  ThemeContext,
  Avatar,
  AllInclusiveTable,
  colors,
  fontConfig,
  CustomPopUp,
  AddActionModal,
  TostMsg,
  ALL_ROUTES,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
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
  getUserId,
  AssignedCustomer,
  useGetLoggedInUserType,
  ColumnKey,
  ColumnConfig,
  updateSearchActive,
  dispatch,
  updateSearchKey,
  useLazyGetTeamMemberCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { AssignCustomerToTeamMember } from './AssignCustomerToTeamMember';
import { isEmpty } from 'lodash';
import WarningModal from '../Settings/warningModal';
import { getTag } from '../MyAccount/selectDropDown';
import { titleTruncate } from '@zonofi/common';
import { useNavigate } from 'react-router-dom';
import { connectFirestoreEmulator } from 'firebase/firestore';

interface TeamInvitesListProps {
  teamInvitesList: TeamMember[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  fetchTeams: () => void;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  toastMsg: TostMsg;
  openAddActionModal: boolean;
  setOpenAddActionModal: React.Dispatch<React.SetStateAction<boolean>>;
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

export interface ToastObj {
  title: ToastType;
  message: string;
}
export const TeamInvitesList: React.FC<TeamInvitesListProps> = ({
  teamInvitesList,
  columnConfig,
  fetchTeams,
  setToastMsg,
  toastMsg,
  setOpenAddActionModal,
  openAddActionModal,
}) => {
  const navigate = useNavigate();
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

  const [warningMessage, setWarningMessage] = useState('');
  const userId = useAppSelector(getUserId);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const [teamMemberDetails, setTeamMemberDetails] = useState({
    teamMemberId: '',
    actionType: 'Remove',
    name: '',
    customerList: [],
  });
  console.log(teamMemberDetails, 'return the teamMember');

  const [fetchAssignedCustomers, fetchAssignedCustomerResponse] =
    useLazyGetTeamMemberCustomersQuery();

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
      setTeamMemberDetails((prev) => ({
        ...prev,
        customerList: [],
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
        return <Z_SVGS.ApprovalComponent />;
      case InviteStatus.PENDING:
        return <Z_SVGS.SandTimerComponent />;
      case InviteStatus.NOT_INVITED:
        return <Z_SVGS.PauseButtonComponent />;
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

  const teamMemberAssignFn = useCallback((id) => {
    fetchAssignedCustomers({
      params: {
        teamMemberId: id,
        includePendingInvites: true,
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  React.useEffect(() => {
    if (fetchAssignedCustomerResponse?.isSuccess) {
      setTeamMemberDetails({
        teamMemberId: teamMemberDetails?.teamMemberId,
        actionType: teamMemberDetails?.actionType ? 'Remove' : 'Assign',
        name: teamMemberDetails?.name ?? '',
        customerList: fetchAssignedCustomerResponse?.data?.data,
      });
    } else {
      setTeamMemberDetails({
        teamMemberId: teamMemberDetails?.teamMemberId,
        actionType: 'Assign',
        name: '',
        customerList: [],
      });
    }
  }, [fetchAssignedCustomerResponse]);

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
                      maxWidth: 340,
                    }}
                  >
                    {itemsList
                      ?.slice(0, maxLimit)
                      .map(
                        (item) =>
                          item &&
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
                                color: colors.vividSkyBlue.color,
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
            item?.inviteType !== 'teamowner' &&
            key !== 'name' ? (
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
                    // setSelectedMember(item);
                    // setModal(true);
                    navigate(
                      `${ALL_ROUTES.SALES_TEAM_SCREEN.path}?id=${item.id}`
                    );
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
              {renderItems(item?.divisions, item, 'name', 12, 3)}
            </View>
          ),
        customer: {
          text: 'Assign',
          value: item?.teamCustomers,
          hide: item?.inviteType === 'teamowner',
          onPress: () => {
            teamMemberAssignFn(item?.id);
            setTeamMemberDetails({
              teamMemberId: item.id,
              actionType: 'Assign',
              name: item?.name ?? '',
              customerList: [],
            });
            setToastMsg({
              toast: false,
              toastType: ToastType.SUCCESS,
              msg: '',
              title: '',
            });
            setOpenAddActionModal(true);
            dispatch(updateSearchActive(false));
            dispatch(updateSearchKey(''));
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
        customStyles={{
          borderTop: '1px solid #EEEFF2',
          borderBottom: '1px solid #EEEFF2',
        }}
        wrapperClassName={'fixActionColumn'}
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
        onClose={() => {
          setOpenAddActionModal(false);
          setTeamMemberDetails((prev) => ({
            ...prev,
            customerList: [],
          }));
        }}
        headerText={'Manage customers'}
        subHeader={<AddActionSubHeader />}
      >
        <AssignCustomerToTeamMember
          assignedCustomerList={teamMemberDetails.customerList}
          teamMemberId={teamMemberDetails.teamMemberId}
          actionType={teamMemberDetails?.actionType}
          handlePostAction={fetchTeams}
          setToastMsg={setToastMsg}
          teamMemberAssignFn={teamMemberAssignFn}
          toastMsg={toastMsg}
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

import React, { useCallback, useEffect } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  AssignAction,
  Avatar,
  EmptyViewNew,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  CustomerSearchResponse,
  TeamMember,
  customerDetailTeamMemberResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useLazySearchCustomerQuery,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  updateActionToastDataVisibility,
  getActionToastData,
  dispatch,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import {
  AddMemberButton,
  CustomHeader,
  HeaderFeatures,
  Z_PNGS,
} from '@zonofi/seller-design-system';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { StyleSheet } from 'react-native';
import { isEmpty } from 'lodash';
import { titleTruncate } from '@zonofi/common';
import { EmptyView } from '@zonofi/commerce-design-system';
import { AvatarSizeVariants, ZoAvatar, ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import './assign-team-member-to-customer.scss';
import { AssignTeamFooter } from './components/assign-team-footer';
import { MultiToast } from '@zonofi/seller-design-system';

interface Props {
  actionType?: 'Remove' | 'Assign';
  customerId: string;
  memberList: any[];
  toggleAssignedTeamMemberToCustomerAction: () => void;
  handlePostAction: () => void;
  customerDetailsData: CustomerSearchResponse;
  isOpen: boolean;
}

const teamMemberColumnConfig = {
  member: {
    name: 'Name',
    isCheckboxField: true,
    // isComponent: true,
  },
  role: { name: 'Roles' },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};

export const AssignTeamMemberToCustomer: React.FC<Props> = ({
  actionType = 'Remove',
  // customerId,
  // memberList,
  toggleAssignedTeamMemberToCustomerAction,
  handlePostAction,
  customerDetailsData,
  isOpen,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const navigate = useNavigate();
  const customerId = customerDetailsData?.inviteId;
  const memberList = customerDetailsData?.teamMembers;
  console.log(customerId, 'return the customerId');
  // @ts-ignore
  const actionToastData = useAppSelector(getActionToastData);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [getCustomerDetails, customerDetailsResponse] =
    useLazySearchCustomerQuery();
  const getTeamMembers = () => {
    console.log('getting team members');
    fetchTeamMembers({
      workspaceId,
      includeInactive: false,
      includePendingInvites: false,
      includeTeamCustomersMapping: true,
    });
  };
  const [isHovered, setIsHovered] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [isAllSelected, setIsAllSelected] = React.useState(false);
  const [assignTeamMemberOrCustomer, assignRes] =
    useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMemberOrCustomer] = useDeleteTeamMemberOrCustomerMutation();

  const addActionTableConfig = useReactTableCell(
    teamMemberColumnConfig as any,
    () => {},
    undefined,
    undefined,
    undefined,
    undefined,
    {
      handleCheckboxClick: () => {
        const filteredIds =
          data
            ?.filter((item) => item.inviteType !== 'teamowner')
            ?.map((item) => item.id) ?? [];

        isAllSelected ? setSelectedIds([]) : setSelectedIds(filteredIds);
      },
      checkboxIcon: isAllSelected
        ? SHARED_SVGS.CheckBoxBlueSVG
        : SHARED_SVGS.CheckBoxDefault,
    }
  );

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    if (actionType === 'Assign') {
      getTeamMembers();
    }
  }, [actionType, customerId]);

  useEffect(() => {
    // if (isOpen) {
    console.log(isOpen, 'isOpengetting team members');
    getTeamMembers();
    // }
  }, [isOpen]);
  const assignedTeamMembers = customerDetailsData?.teamMembers?.map(
    (item) => item.id
  );

  // const teamMembersAssignedData = teamMembersResponse?.data?.filter((item) =>
  //   assignedTeamMembers?.includes(item.id)
  // );

  // const data = React.useMemo(
  //   () =>
  //     (actionType === 'Remove'
  //       ? teamMembersAssignedData
  //       : teamMembersResponse?.data) ?? [],
  //   [actionType, memberList, teamMembersResponse.currentData, isOpen]
  // );

  const data = React.useMemo(() => {
    const allMembers = teamMembersResponse?.data ?? [];
    if (actionType === 'Remove') {
      return allMembers.filter((item) =>
        assignedTeamMembers?.includes(item.id)
      );
    }
    if (actionType === 'Assign') {
      return allMembers.filter(
        (item) => !assignedTeamMembers?.includes(item.id)
      );
    }
    return [];
  }, [actionType, assignedTeamMembers, teamMembersResponse.currentData]);

  useEffect(() => {
    const allIds =
      data
        ?.filter((item) => item.inviteType !== 'teamowner')
        ?.map((item) => item.id) ?? [];

    setIsAllSelected(
      allIds.length > 0 && allIds.every((id) => selectedIds.includes(id))
    );
  }, [selectedIds, data]);

  const toggleCheckBox = (id: string) => {
    const isSelected = selectedIds.includes(id);
    console.log('Toggling ID:', id, 'Selected before:', isSelected);
    if (isSelected) {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const getRowCellDataMap = (teamInvitesList: TeamMember[]) =>
    teamInvitesList
      .filter((item) => item.inviteType !== 'teamowner')
      .map((item: TeamMember) => {
        return {
          member: (
            <div className="profileContainer" style={styles.profileContainer}>
              {/* <Avatar
                  title={item?.name}
                  cfa={true}
                  profileUrl={item?.profilePic}
                  size={35}
                /> */}
              <img
                src={
                  selectedIds?.includes(item?.id)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                width={'15px'}
                height={'15px'}
                style={{
                  paddingLeft: '6px',
                  paddingRight: '12px',
                  cursor: 'pointer',
                }}
                alt=""
                onClick={() => {
                  toggleCheckBox(item.id);
                }}
              />

              <ZoAvatar title={item?.name} />
              <div className="teamCol" style={{ marginLeft: 8 }}>
                <div className="teamRow">
                  <div className="title">
                    <Text
                      style={{
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        textTransform: 'capitalize',
                      }}
                    >
                      {titleTruncate(item?.name, 16) ?? 'NA'}
                    </Text>
                  </div>
                </div>
                <div className="teamRow">
                  <Text
                    style={[
                      styles.text,
                      {
                        color: theme.enableEdit
                          ? theme.text.primary
                          : '#808285',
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
                    }${item?.userType ? ` | ${item?.userType}` : ''}`}
                  </Text>
                </div>
              </div>
            </div>
          ),
          // role:
          //   item?.teamMemberRole?.map((x) => x?.title).join(', ') ||
          //   // @ts-ignore
          //   item?.roles?.join(','),
          role: (
            <Text
              style={{
                color: '#595959',
                fontWeight: '400',
              }}
            >
              {item?.teamMemberRole?.map((x) => x?.title).join(', ') || 'N/A'}
            </Text>
          ),

          action: (
            <AddMemberButton
              type={AssignAction.TO_CUSTOMER}
              fetchAllList={getTeamMembers}
              customerId={customerId}
              teamMemberId={item.id}
              handlePostAction={handlePostAction}
              actionType={
                actionType === 'Remove'
                  ? 'Remove'
                  : item.teamCustomers?.find(
                      (member) => member?.id === customerId
                    )
                  ? 'Delete'
                  : 'Add'
              }
            />
          ),
        };
      });

  const rightActions: HeaderFeatures[] =
    actionType === 'Assign' ? [] : ['other'];
  const leftActions: HeaderFeatures[] =
    actionType === 'Assign' ? [] : ['heading'];

  const [toast, setToast] = React.useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  return (
    <LinearGradientCard
      cardStyle={{
        flex: 1,
        borderRadius: 8,
        borderColor: colors.chineseWhite.primary,
        borderWidth: 1,
        margin: 12,
        marginTop: 0,
        borderTopWidth: actionType === 'Assign' ? 0 : 1,
      }}
    >
      {actionType === 'Assign' && (
        <View style={{ padding: 16 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#454545',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            {/* {`Assign Team Members (${selectedIds.length})`} */}
            Team Members
          </Text>
        </View>
      )}

      {actionType !== 'Assign' && (
        <View style={{ paddingVertical: 4 }}>
          <CustomHeader
            left={leftActions}
            right={rightActions}
            heading={{
              text: 'Assigned Members',
              fontSize: 16,
            }}
            headingStyle={{
              paddingLeft: 10,
            }}
            // pagination={{
            //   startRecord: customersResponse.data?.startRecord,
            //   endRecord: customersResponse.data?.endRecord,
            //   totalRecords: customersResponse.data?.totalCount,
            //   setPageNo: setPageNo,
            //   pageNo: pageNo,
            //   lastPage: Math.ceil(customersResponse.data?.totalCount / pageSize),
            //   pageSize: pageSize,
            //   setPageSize: onSelectPage,
            // }}
            search={{
              handleKeyEnter: () => {},
              // renderSearchCard: renderSearchCard,
              // searchData: customerSearchListRes?.data?.customers ?? [],
              // showSearchCard: showSearchCard,
              placeholderText: 'Search by Team Member Name',
            }}
            extraJSXElements={[
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderColor: isHovered ? theme.secondary : 'transparent',
                  backgroundColor: isHovered
                    ? colors.aliceBlue.color
                    : undefined,
                  borderWidth: 1,
                  borderRadius: 4,
                  borderStyle: 'solid',
                  marginInline: 2,
                  padding: 8,
                  gap: 2,
                  cursor: 'pointer',
                }}
                onMouseEnter={handlePressIn}
                onMouseLeave={handlePressOut}
                onClick={() => {
                  if (actionType === 'Remove') {
                    toggleAssignedTeamMemberToCustomerAction();
                  }
                }}
              >
                <img src={SHARED_SVGS.AddBlueIcon} />
                <Text
                  style={{
                    color: theme.secondary,
                    ...theme.fontConfig.semiBold,
                    fontSize: 16,
                    marginTop: -4,
                  }}
                >
                  Assign Members
                </Text>
              </div>,
            ]}
          />
        </View>
      )}

      {data.length < 2 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.AssignTeamMemberEmpty}
          heading="No team members available"
          text="You haven’t added any team members yet. Assigning members helps track ownership for orders, payments, and customer communication"
          textContainerStyles={{
            width: '420px',
          }}
          button={
            <ZoButton
              onClick={() => {
                navigate(ALL_ROUTES.TEAM_INVITES_LIST.path);
              }}
              label="Go To My Team"
              style={{
                width: '130px',
              }}
            />
          }
        />
      ) : (
        <AllInclusiveTable
          data={getRowCellDataMap(data) ?? []}
          columns={addActionTableConfig}
          wrapperClassName="assignTeamMemberSec"
        />
      )}

      {selectedIds.length > 0 && actionType === 'Assign' && (
        <AssignTeamFooter
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          buttonLabel="Assign"
          actionType="Assign"
          handleAction={async () => {
            if (!selectedIds.length || !customerId) return;

            try {
              await assignTeamMemberOrCustomer({
                workspaceId,
                customerIds: [customerId],
                teamMemberIds: selectedIds,
              }).unwrap();
              // showToast('Successfully Assigned Team Member', 'success');
              dispatch(
                updateActionToastData({
                  visibility: true,
                  title: `Successfully Assigned Team Member`,
                  description: '',
                  type: MultiToastType.SUCCESS,
                })
              );
              handlePostAction();
              setSelectedIds([]);
            } catch (err) {
              console.error('Failed to assign team members:', err);
            }
          }}
        />
      )}

      {selectedIds.length > 0 && actionType === 'Remove' && (
        <AssignTeamFooter
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          buttonLabel="Remove"
          actionType="Remove"
          handleAction={async () => {
            if (!selectedIds.length || !customerId) return;
            try {
              await deleteTeamMemberOrCustomer({
                workspaceId,
                customerIds: [customerId],
                teamMemberIds: selectedIds,
              }).unwrap();
              // showToast('Successfully Removed Team Member', 'success');
              dispatch(
                updateActionToastData({
                  visibility: true,
                  title: `Successfully Removed Team Member`,
                  description: '',
                  type: MultiToastType.SUCCESS,
                })
              );
              handlePostAction();
              setSelectedIds([]);
            } catch (err) {
              console.error('Failed to remove team members:', err);
            }
          }}
        />
      )}

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}

      {actionType === 'Remove' && isEmpty(data) && (
        <EmptyView
          subHeader={''}
          image={Z_PNGS.PeopleGray}
          header={'No Team member Assigned'}
        />
      )}
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: 'row',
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
});

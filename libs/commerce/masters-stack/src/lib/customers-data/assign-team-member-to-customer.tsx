import React, { useCallback, useContext, useEffect } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  AssignAction,
  Avatar,
  LinearGradientCard,
  ThemeContext,
  colors,
  titleTruncate,
} from '@zonofi/shared';
import {
  TeamMember,
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddMemberButton,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { StyleSheet } from 'react-native';

interface Props {
  actionType?: 'Remove' | 'Assign';
  customerId: string;
  memberList: any[];
  toggleAssignedTeamMemberToCustomerAction: () => void;
  handlePostAction: () => void;
}
const teamMemberColumnConfig = {
  member: {
    name: 'Members',
  },
  role: { name: 'Roles' },
  action: {
    name: '',
    alignment: 'flex-end',
  },
};

export const AssignTeamMemberToCustomer: React.FC<Props> = ({
  actionType = 'Remove',
  customerId,
  memberList,
  toggleAssignedTeamMemberToCustomerAction,
  handlePostAction,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [filteredMemberList, setFilteredMemberList] =
    React.useState(memberList);
  // @ts-ignore
  const addActionTableConfig = useReactTableCell(teamMemberColumnConfig);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyFilterTeamMembersListQuery();

  const updateMemberList = (id: string) => {
    setFilteredMemberList((prev) =>
      // @ts-ignore
      prev.filter((member) => member?.customerId === id)
    );
  };

  const getTeamMembers = () => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: false,
      includePendingInvites: false,
      includeTeamCustomersMapping: true,
    });
  };
  const [isHovered, setIsHovered] = React.useState(false);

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

  const data = React.useMemo(
    () =>
      (actionType === 'Remove' ? memberList : teamMembersResponse?.data) ?? [],
    [actionType, teamMembersResponse]
  );

  useEffect(() => {
    return () => {
      console.log('component unMount ho rha h');
    };
  }, []);

  const getRowCellDataMap = useCallback(
    (teamInvitesList: TeamMember[]) =>
      teamInvitesList
        .filter((item) => item.inviteType !== 'teamowner')
        .map((item: TeamMember) => {
          return {
            member: (
              <View style={styles.profileContainer}>
                <Avatar
                  title={item?.name}
                  cfa={true}
                  profileUrl={item?.profilePic}
                  size={32}
                />
                <View style={[styles.flexColumn, { marginLeft: 4 }]}>
                  <View style={styles.flexRow}>
                    <View>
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
                    </View>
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
                  </View>
                </View>
              </View>
            ),
            role:
              item?.teamMemberRole?.map((x) => x?.title).join(', ') ||
              // @ts-ignore
              item?.roles?.join(','),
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
        }),
    [data]
  );

  const rightActions: HeaderFeatures[] =
    actionType === 'Assign' ? ['search'] : ['other'];
  const leftActions: HeaderFeatures[] =
    actionType === 'Assign' ? [] : ['heading'];

  return (
    <LinearGradientCard
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        borderColor: colors.chineseWhite.primary,
        borderWidth: 1,
      }}
    >
      <View style={{ paddingVertical: 6 }}>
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
                borderColor: isHovered ? theme.secondary : undefined,
                backgroundColor: isHovered ? colors.aliceBlue.color : undefined,
                borderWidth: 1,
                borderRadius: 4,
                borderStyle: isHovered ? 'solid' : 'hidden',
                marginInline: 2,
                padding: 8,
                // @ts-ignore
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
              <Icon
                type={'font-awesome'}
                name={'plus'}
                color={theme.secondary}
              />{' '}
              <Text
                style={{
                  color: theme.secondary,
                  ...theme.fontConfig.semiBold,
                  fontSize: 16,
                }}
              >
                Assign Members
              </Text>
            </div>,
          ]}
        />
      </View>
      <AllInclusiveTable
        data={getRowCellDataMap(data) ?? []}
        columns={addActionTableConfig}
      />
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 185,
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

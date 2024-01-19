import React from 'react';
import {
  CustomerData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAssignedMembersListQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  AssignAction,
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import {
  AddMemberButton,
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface AssignCustomerToTeamMemberProps {
  teamMemberId: string;
  actionType?: 'Remove' | 'Assign';
}

const customersColumnConfig = {
  customerName: {
    name: 'Customers',
    field: 'avatarNameStatus',
  },
  customerId: { name: 'Customer Id' },
  city: { name: 'City' },
  state: { name: 'State' },
  action: {
    name: '',
  },
};

export const AssignCustomerToTeamMember: React.FC<
  AssignCustomerToTeamMemberProps
> = ({ teamMemberId, actionType = 'Remove' }) => {
  const { theme } = React.useContext(ThemeContext);
  const [fetchCustomers, customersResponse] = useLazyGetCustomerListQuery();
  const [fetchAssignedMemberList, assignedMemberListResponse] =
    useLazyGetAssignedMembersListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const getAssignedMemberList = () => {
    fetchAssignedMemberList({
      workspaceId,
      teamMemberId,
      includeTeamCustomersMapping: true
    });
  };

  React.useEffect(() => {
    fetchCustomers({ workspaceId });
  }, []);

  React.useEffect(() => {
    if (teamMemberId && actionType === 'Remove') {
      getAssignedMemberList();
    }
  }, [actionType, teamMemberId]);

  const getRowCellDataMap = (customers: CustomerData[]) =>
    customers.map((item: CustomerData) => {
      return {
        customerName: {
          companyName: item?.name ?? '',
          profilePic: item?.profilePic,
          onClick: () => {},
          textOverflowLimit: 40,
          isHyperLink: false,
        },
        customerId: item?.customerCode ?? '',
        city: item?.cityName ?? '',
        state: item?.stateName ?? '',
        action: (
          <AddMemberButton
            fetchAssignedList={() => {}}
            fetchAllList={() => {}}
            type={AssignAction.TO_TEAM_MEMBER}
            customerId={item.id}
            teamMemberId={teamMemberId}
            actionType={
              actionType === 'Remove'
                ? 'Remove'
                : item.teamCustomers?.includes(teamMemberId)
                ? 'Delete'
                : 'Add'
            }
          />
        ),
      };
    });

  const data = React.useMemo(
    () =>
      (actionType === 'Remove'
        ? assignedMemberListResponse?.data?.data
        : customersResponse?.data?.customers) ?? [],
    [actionType, assignedMemberListResponse, customersResponse]
  );

  // @ts-ignore
  const addActionTableConfig = useReactTableCell(customersColumnConfig);
  return (
    <LinearGradientCard
      cardStyle={{
        flex: 1,
      }}
    >
      <CustomHeader
        left={[]}
        right={['filter', 'other']}
        extraJSXElements={[
          <TouchableOpacity
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              padding: 6,
              // @ts-ignore
              gap: 2,
            }}
          >
            <Icon type={'font-awesome'} name={'plus'} color={theme.secondary} />{' '}
            <Text
              style={{
                color: theme.secondary,
                ...theme.fontConfig.semiBold,
                fontSize: 16,
              }}
            >
              Assign Members
            </Text>
          </TouchableOpacity>,
        ]}
      />
      <AppliedSmartFilterView />
      {customersResponse.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <AllInclusiveTable
          data={getRowCellDataMap(data ?? [])}
          columns={addActionTableConfig}
        />
      )}
    </LinearGradientCard>
  );
};

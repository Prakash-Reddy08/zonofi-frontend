import { AllInclusiveTable, ColumnConfig, ColumnKey } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useMemo } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface AddChannelMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  type: string;
}

export const AddChannelMembersTable: React.FC<AddChannelMembersTableProps> = ({
  columnConfig,
  type,
}) => {
  const columns = useReactTableCell(columnConfig);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const [fetchTeamMember, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  useEffect(() => {
    if (type === 'customers') {
      fetchCustomers({
        workspaceId: workspaceId,
      });
    } else if (type === 'teamMembers') {
      fetchTeamMember({ workspaceId: workspaceId });
    }
  }, [workspaceId, type]);

  const data = useMemo(() => {
    if (type === 'customers') {
      if (
        customersResponse?.isSuccess &&
        customersResponse?.data &&
        customersResponse?.data?.customers
      ) {
        return customersResponse?.data?.customers?.map((item) => {
          return {
            customerName: item.name,
            customerCode: item.distributorCode,
            city: item.cityName,
            state: item.stateName,
            added: 'Add',
          };
        });
      }
    } else if (type === 'teamMembers') {
      if (teamMemberResponse?.isSuccess && teamMemberResponse?.data) {
        return teamMemberResponse?.data?.map((item) => {
          return {
            teamMemberName: item?.name,
            type: item?.teamMemberRole?.map((x) => x?.title).join(', '),
            customerCode: '',
            city: item?.cityName,
            state: '',
            added: 'Add',
          };
        });
      }
    }
    return [];
  }, [type, customersResponse, teamMemberResponse]);

  return <AllInclusiveTable columns={columns} data={data} />;
};

export default AddChannelMembersTable;

import { AllInclusiveTable, ColumnConfig, ColumnKey } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';
import { AddMemberButton } from '../add-member-button/add-member-button';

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
  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);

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

  const addMember = (id: string) => {
    setChannelMemberList((prev) => [...prev, id]);
  };

  const deleteMember = (id: string) => {
    setChannelMemberList((prev) => prev.filter((val) => val !== id));
  };

  const data = useMemo(() => {
    if (type === 'customers') {
      if (
        customersResponse?.isSuccess &&
        customersResponse?.data &&
        customersResponse?.data?.customers
      ) {
        return customersResponse?.data?.customers?.map((item) => {
          return {
            customerName: { companyName: item?.name, textOverflowLimit: 18 },
            customerCode: item.distributorCode,
            city: item.cityName,
            state: item.stateName,
            added: (
              <AddMemberButton
                channelId="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd"
                memberId={item?.id}
                type="customers"
                memberList={channelMemberList}
                addMember={addMember}
                deleteMember={deleteMember}
              />
            ),
          };
        });
      }
    } else if (type === 'teamMembers') {
      if (teamMemberResponse?.isSuccess && teamMemberResponse?.data) {
        return teamMemberResponse?.data?.map((item) => {
          return {
            teamMemberName: { companyName: item?.name, textOverflowLimit: 18 },
            type: item?.teamMemberRole?.map((x) => x?.title).join(', '),
            customerCode: '',
            city: item?.cityName,
            state: '',
            added: (
              <AddMemberButton
                channelId="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd"
                memberId={item?.id}
                type="teamMembers"
                memberList={channelMemberList}
                addMember={addMember}
                deleteMember={deleteMember}
              />
            ),
          };
        });
      }
    }
    return [];
  }, [type, customersResponse, teamMemberResponse]);

  return <AllInclusiveTable columns={columns} data={data} />;
};

export default AddChannelMembersTable;

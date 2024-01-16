import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getSelectedFilterIds,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerListSearchQuery,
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
  const appliedFilters = useAppSelector(getAppliedFilters);
  const channel = useAppSelector(getCurrentChannel);

  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchTeamMember, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  useEffect(() => {
    const divisionIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.divisions
    );
    const cfaIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfa
    );
    if (type === 'customers') {
      fetchCustomers({
        workspaceId: workspaceId,
        divisionIds,
        cfaIds,
      });
    } else if (type === 'teamMembers') {
      fetchTeamMember({ workspaceId: workspaceId });
    }
  }, [workspaceId, type, appliedFilters]);

  const addMember = (id: string) => {
    setChannelMemberList((prev) => [...prev, id]);
  };

  const removeMember = (id: string) => {
    setChannelMemberList((prev) => prev.filter((val) => val !== id));
  };

  useEffect(() => {
    const customerIds =
      channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
    const teamMemberIds =
      channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

    setChannelMemberList([...customerIds, ...teamMemberIds]);
  }, [channel]);

  const data: any[] = useMemo(() => {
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
                memberId={item?.id}
                type="customers"
                memberList={channelMemberList}
                addMember={addMember}
                removeMember={removeMember}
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
                memberId={item?.id}
                type="teamMembers"
                memberList={channelMemberList}
                addMember={addMember}
                removeMember={removeMember}
              />
            ),
          };
        });
      }
    }
    return [];
  }, [type, customersResponse, teamMemberResponse, channelMemberList]);

  return <AllInclusiveTable columns={columns} data={data} />;
};

export default AddChannelMembersTable;

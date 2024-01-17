import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getSelectedFilterIds,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useMemo, useState } from 'react';
import {
  CustomerData,
  TeamMember,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AddMemberButton } from '../add-member-button/add-member-button';

/* eslint-disable-next-line */
export interface AddChannelMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  type: string;
  customersList: CustomerData[];
  teamMemberList: TeamMember[];
  channelMemberList: string[];
  setChannelMemberList: (value: React.SetStateAction<string[]>) => void;
}

export const AddChannelMembersTable: React.FC<AddChannelMembersTableProps> = ({
  columnConfig,
  type,
  customersList,
  teamMemberList,
  channelMemberList,
  setChannelMemberList
}) => {
  const columns = useReactTableCell(columnConfig);
  const channel = useAppSelector(getCurrentChannel);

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

  useEffect(() => {
    const customerIds =
      channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
    const teamMemberIds =
      channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

    setChannelMemberList([...customerIds, ...teamMemberIds]);
  }, [channel]);

  console.log('customers47', customersList)

  const getRowCellDataMap = () => {
    if (type === 'customers') {
      return customersList?.map((item: CustomerData) => {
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
    } else if (type === 'teamMembers') {
      return teamMemberList.map((item) => {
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
    return [];
  };

  return <AllInclusiveTable columns={columns} data={getRowCellDataMap} />;
};

export default AddChannelMembersTable;

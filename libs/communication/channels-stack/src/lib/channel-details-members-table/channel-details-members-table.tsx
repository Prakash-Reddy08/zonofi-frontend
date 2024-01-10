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
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { AddMemberButton } from '../add-member-button/add-member-button';

/* eslint-disable-next-line */
export interface ChannelDetailsMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  channelData: any;
  type: number;
}

export const ChannelDetailsMembersTable: React.FC<
  ChannelDetailsMembersTableProps
> = ({ columnConfig, channelData, type }) => {
  const columns = useReactTableCell(columnConfig);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const data: any[] = useMemo(() => {
    if (type === 0) {
      if (channelData?.customers) {
        return channelData?.customers?.map((item) => {
          return {
            customerName: {
              companyName: item?.companyName,
              textOverflowLimit: 18,
            },
            customerCode: item.distributorCode,
            city: item.cityName || '-',
            state: item.stateName,
            added: <></>,
          };
        });
      }
    } else {
      if (channelData?.teamMembers) {
        return channelData?.teamMembers?.map((item) => {
          return {
            teamMemberName: {
              companyName: item?.employeeName,
              textOverflowLimit: 18,
            },
            type: item?.teamMemberRole?.map((x) => x?.title).join(', '),
            customerCode: '',
            city: item?.cityName || '-',
            state: item?.stateName,
            added: <></>,
          };
        });
      }
    }
    return [];
  }, [type, channelData]);

  return <AllInclusiveTable columns={columns} data={data} />;
};

export default ChannelDetailsMembersTable;

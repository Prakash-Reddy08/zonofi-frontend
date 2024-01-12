import { AllInclusiveTable, ColumnConfig, ColumnKey } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useMemo } from 'react';
import { Channel } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface ChannelDetailsMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  channelData: Channel;
  type: number;
}

export const ChannelDetailsMembersTable: React.FC<
  ChannelDetailsMembersTableProps
> = ({ columnConfig, channelData, type }) => {
  const columns = useReactTableCell(columnConfig);

  const { customers, teamMembers } = channelData?.channelMembers || {};

  const data: any[] = useMemo(() => {
    if (type === 0) {
      if (customers) {
        return customers?.map((item) => {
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
      if (teamMembers) {
        return teamMembers?.map((item) => {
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
  }, [type, customers, teamMembers]);

  return <AllInclusiveTable columns={columns} data={data} />;
};

export default ChannelDetailsMembersTable;

import React from 'react';
import { GetString } from '@zonofi/zo-components';
import { WahaGroupMembers, WahaGroups } from '@zonofi/seller-rtk-store';
import './customer-group-header.scss';

interface CustomerGroupHeaderProps {
  wahaGroupMembers?: WahaGroupMembers[];
  wahaGroups?: WahaGroups;
}

export const CustomerGroupHeader: React.FC<CustomerGroupHeaderProps> = ({
  wahaGroupMembers,
  wahaGroups,
}) => {
  const existingMembers =
    wahaGroupMembers?.filter((x) => x?.exists)?.length ?? 0;
  const currentMembers =
    wahaGroupMembers?.filter((y) => !y?.exists)?.length ?? 0;
  return (
    <div className="sync-whatsapp-header-container">
      <div className="sync-whatsapp-header-content">
        <GetString
          text={wahaGroups?.name ?? ''}
          fontStyle="semibold"
          fontSize="18px"
        />
        <GetString
          text={`Total Members: ${
            wahaGroupMembers?.length ?? 0
          } •  Existing Members: ${existingMembers} • New Members: ${currentMembers}`}
          fontSize="12px"
          fontColor="#7A7A7A"
        />
      </div>
      <div className="sync-whatsapp-header-actions">{}</div>
    </div>
  );
};

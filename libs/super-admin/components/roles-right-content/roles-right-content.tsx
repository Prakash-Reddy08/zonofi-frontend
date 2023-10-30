import { Role } from '@zonofi/seller-rtk-store';
import React from 'react';
import RolesListRightBody from './roles-list-right-body/roles-list-right-body';
import RolesListRightHeader from './roles-list-right-header/roles-list-right-header';
/* eslint-disable-next-line */
export interface RolesRightContentProps {
  selectedRoleData: Role;
}

export function RolesRightContent(props: RolesRightContentProps) {
  const { selectedRoleData } = props;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div>
        <RolesListRightHeader selectedRoleData={selectedRoleData} />
      </div>
      <div style={{}}>
        <RolesListRightBody selectedRoleData={selectedRoleData} />
      </div>
    </div>
  );
}

export default RolesRightContent;

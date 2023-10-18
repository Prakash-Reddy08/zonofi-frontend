import React from 'react';
import RolesListRightBody from './roles-list-right-body/roles-list-right-body';
import RolesListRightHeader from './roles-list-right-header/roles-list-right-header';
/* eslint-disable-next-line */
export interface RolesRightContentProps {}

export function RolesRightContent(props: RolesRightContentProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div>
        <RolesListRightHeader />
      </div>
      <div style={{}}>
        <RolesListRightBody />
      </div>
    </div>
  );
}

export default RolesRightContent;

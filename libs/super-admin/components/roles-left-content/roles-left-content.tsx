import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import RolesListLeftBody from './roles-list-left-body/roles-list-left-body';
import RolesListLeftHeader from './roles-list-left-header/roles-list-left-header';
/* eslint-disable-next-line */
export interface RolesLeftContentProps {}

export function RolesLeftContent(props: RolesLeftContentProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div>
        <RolesListLeftHeader />
      </div>
      <div style={{ flexGrow: 2 }}>
        <RolesListLeftBody />
      </div>
    </div>
  );
}

export default RolesLeftContent;

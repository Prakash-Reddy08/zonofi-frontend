import React from 'react';
import RolesListLeftBody from './roles-list-left-body/roles-list-left-body';
import RolesListLeftHeader from './roles-list-left-header/roles-list-left-header';
/* eslint-disable-next-line */
export interface RolesLeftContentProps {}

export function RolesLeftContent(props: RolesLeftContentProps) {
  return (
    <div>
      <RolesListLeftHeader />
      <RolesListLeftBody />
    </div>
  );
}

export default RolesLeftContent;

import { Role } from '@zonofi/seller-rtk-store';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import RolesListLeftBody from './roles-list-left-body/roles-list-left-body';
import RolesListLeftHeader from './roles-list-left-header/roles-list-left-header';
/* eslint-disable-next-line */
export interface RolesLeftContentProps {
  workspaceRolesData: Role[];
  setSelectedRoleData: (data: Role) => void;
  selectedRoleData: Role;
  isLoading: boolean;
}

export function RolesLeftContent(props: RolesLeftContentProps) {
  const {
    workspaceRolesData,
    setSelectedRoleData,
    selectedRoleData,
    isLoading,
  } = props;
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
      <div>
        {isLoading ? (
          <View style={{ flex: 1 }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <RolesListLeftBody
            setSelectedRoleData={setSelectedRoleData}
            workspaceRolesData={workspaceRolesData}
            selectedRoleData={selectedRoleData}
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );
}

export default RolesLeftContent;

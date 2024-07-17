import {
  EntityViewType,
  RenameRoleRequest,
  Role,
} from '@zonofi/seller-rtk-store';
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
  postRenameRole: (payload: RenameRoleRequest) => void;
  setViewType: (viewType: EntityViewType) => void;
}

export function RolesLeftContent(props: RolesLeftContentProps) {
  const {
    workspaceRolesData,
    setSelectedRoleData,
    selectedRoleData,
    isLoading,
    postRenameRole,
    setViewType,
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
            postRenameRole={postRenameRole}
            setViewType={setViewType}
          />
        )}
      </div>
    </div>
  );
}

export default RolesLeftContent;

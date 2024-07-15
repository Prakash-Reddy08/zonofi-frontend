import React from 'react';
import {
  EntityViewType,
  RenameRoleRequest,
  Role,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner } from '@zonofi/shared';
import RolesListLeftBody from './roles-list-left-body/roles-list-left-body';
import RolesListLeftHeader from './roles-list-left-header/roles-list-left-header';

export interface RolesLeftContentProps {
  workspaceRolesData: Role[];
  setSelectedRoleData: (data: Role) => void;
  selectedRoleData: Role;
  isLoading: boolean;
  postRenameRole: (payload: RenameRoleRequest) => void;
  setViewType: (viewType: EntityViewType) => void;
}

export const RolesLeftContent: React.FC<RolesLeftContentProps> = ({
  isLoading,
  postRenameRole,
  selectedRoleData,
  setSelectedRoleData,
  setViewType,
  workspaceRolesData,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <RolesListLeftHeader />
      <div>
        {isLoading ? (
          <div style={{ flex: 1 }}>
            <LoadingSpinner size={'large'} />
          </div>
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
};

export default RolesLeftContent;

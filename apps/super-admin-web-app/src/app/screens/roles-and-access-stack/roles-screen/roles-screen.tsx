import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import {
  RolesLeftContent,
  RolesRightContent,
} from '@zonofi/super-admin-components';
import {
  EntityViewType,
  getRolesList,
  Role,
  useAppSelector,
  useLazyGetWorkspaceRolesListQuery,
  useRenameRoleMutation,
} from '@zonofi/seller-rtk-store';
import './role-screen.scss';

export const RolesScreen: React.FC = () => {
  const workspaceRolesData = useAppSelector(getRolesList).roles;
  const [selectedRoleData, setSelectedRoleData] = useState<Role>(undefined);
  const [viewType, setViewType] = useState<EntityViewType>('dataView');

  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  const [postRenameRole, postRenameRoleResponse] = useRenameRoleMutation();

  const [fetchWrokspaceRoles, workspaceRolesResponse] =
    useLazyGetWorkspaceRolesListQuery();
  useEffect(() => {
    fetchWrokspaceRoles({ includePermissions: true });
  }, []);

  useEffect(() => {
    if (workspaceRolesResponse.isSuccess && workspaceRolesData.length > 0) {
      setSelectedRoleData(workspaceRolesData?.[0]);
    }
  }, [workspaceRolesResponse]);

  useEffect(() => {
    if (postRenameRoleResponse.isSuccess) {
      fetchWrokspaceRoles({ includePermissions: true });
    }
  }, [postRenameRoleResponse]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        flex: 1,
        borderRadius: 4,
        backgroundColor: '#fff',
        margin: 8,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          flex: 0.3,
          borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
        }}
      >
        <div className="roles_access_section">
          <div className="roles_left_sec">
            <RolesLeftContent
              setSelectedRoleData={setSelectedRoleData}
              workspaceRolesData={workspaceRolesData}
              selectedRoleData={selectedRoleData}
              isLoading={workspaceRolesResponse.isLoading}
              postRenameRole={postRenameRole}
              setViewType={setViewType}
            />
          </div>
          <div className="roles_right_sec">
            <RolesRightContent
              viewType={viewType}
              selectedRoleData={selectedRoleData}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

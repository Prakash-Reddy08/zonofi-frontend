import React, { useEffect, useState } from 'react';
import {
  ListingPageBaseLayout,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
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
    <>
      <CustomHeader left={[]} right={[]} heading={{ text: 'Roles & Access' }} />
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            height: '100%',
            width: '100%',
          }}
        >
          <div
            style={{
              flex: 0.3,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
            }}
          >
            <RolesLeftContent
              setSelectedRoleData={setSelectedRoleData}
              workspaceRolesData={workspaceRolesData}
              selectedRoleData={selectedRoleData}
              isLoading={workspaceRolesResponse.isLoading}
              postRenameRole={postRenameRole}
              setViewType={setViewType}
            />
          </div>
          <div style={{ flex: 0.7 }}>
            <RolesRightContent
              viewType={viewType}
              selectedRoleData={selectedRoleData}
            />
          </div>
        </div>
        {/* <ListingPageBodyBaseLayout>test</ListingPageBodyBaseLayout> */}
      </ListingPageBaseLayout>
    </>
  );
};

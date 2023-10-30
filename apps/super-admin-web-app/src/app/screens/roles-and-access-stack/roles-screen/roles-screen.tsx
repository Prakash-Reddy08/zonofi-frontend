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
  Role,
  useLazyGetWorkspaceRolesListQuery,
} from '@zonofi/seller-rtk-store';

export const RolesScreen: React.FC = () => {
  const [workspaceRolesData, setWorkspaceRolesData] = useState<Role[]>([]);
  const [selectedRoleData, setSelectedRoleData] = useState<Role>(undefined);

  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  const [fetchWrokspaceRoles, workspaceRolesResponse] =
    useLazyGetWorkspaceRolesListQuery();
  useEffect(() => {
    fetchWrokspaceRoles({ includePermissions: true });
  }, []);

  useEffect(() => {
    if (workspaceRolesResponse.isSuccess) {
      setWorkspaceRolesData(workspaceRolesResponse.data.roles);
      setSelectedRoleData(workspaceRolesResponse.data.roles[0]);
    }
  }, [workspaceRolesResponse]);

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
            />
          </div>
          <div style={{ flex: 0.7 }}>
            <RolesRightContent selectedRoleData={selectedRoleData} />
          </div>
        </div>
        {/* <ListingPageBodyBaseLayout>test</ListingPageBodyBaseLayout> */}
      </ListingPageBaseLayout>
    </>
  );
};

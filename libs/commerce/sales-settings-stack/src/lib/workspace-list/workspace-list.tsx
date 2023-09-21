import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface Data {
  id: string;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}
export interface WorkspaceListProps {
  onOpenDrawer: (data: Data) => void;
  data: Data[];
}

export const WorkspaceList: React.FC<WorkspaceListProps> = ({
  onOpenDrawer,
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isUserAllowedToUpdateWorkspaceSettings = useGetIsUserPermitted([
    'workspace_write',
  ]);

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'workspace':
          return '15vw';
        case 'Total Members':
          return '9vw';
        case 'Module Name':
          return '9vw';
        case 'Active Settings':
          return '9vw';
        case 'Last Uploaded':
          return '9vw';
        case 'Actions':
          return '9vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'Name' ? 10 : 0;

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'moduleName',
      Header: () => tableHeader('Module Name'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.moduleName}
            </p>
          </div>
        );
      },
    },
    {
      id: 'activeSettings',
      Header: () => tableHeader('Active Settings'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.activeSettings}
            </p>
          </div>
        );
      },
    },
    {
      id: 'lastUpdated',
      Header: () => tableHeader('Last Updated'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.lastUpdated}
            </p>
          </div>
        );
      },
    },
    {
      id: 'actions',
      Header: () => tableHeader('Actions'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '7vw',
              alignItems: 'center',
              cursor: isUserAllowedToUpdateWorkspaceSettings
                ? 'pointer'
                : 'not-allowed',
            }}
            onClick={() => {
              if (isUserAllowedToUpdateWorkspaceSettings) {
                onOpenDrawer(data);
              }
            }}
          >
            <p
              style={{
                fontSize: 14,
                minWidth: 110,
                marginRight: 2,
                color: colors.mayaBlue.color,
                ...fontConfig.default.semiBold,
              }}
            >
              Manage Settings
            </p>
            <Icon
              type={'feather'}
              name={'arrow-right-circle'}
              size={20}
              color={theme.enableEdit ? colors.mayaBlue.color : theme.primary}
              style={{ marginLeft: 4 }}
            />
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <ReactTable
        columns={columns}
        data={data}
        isCustomer={false}
        navigation={() => {}}
        padding={4}
        rowBorder={true}
      />
    </View>
  );
};

export default WorkspaceList;

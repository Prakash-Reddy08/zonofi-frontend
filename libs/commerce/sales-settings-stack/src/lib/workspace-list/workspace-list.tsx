import { useReactTableCell } from '@zonofi/seller-utilities';
import { ThemeContext, AllInclusiveTable } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  WorkspaceConfigList,
  ColumnConfig,
  ColumnKey,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import './workspace-list.scss';

export interface WorkspaceListProps {
  onOpenDrawer: (data: WorkspaceConfigList) => void;
  data: WorkspaceConfigList[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const WorkspaceList: React.FC<WorkspaceListProps> = ({
  onOpenDrawer,
  data,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isUserAllowedToUpdateWorkspaceSettings = useGetIsUserPermitted([
    'workspace_write',
  ]);

  const getRowCellDataMap = (data: WorkspaceConfigList[]) => {
    return data.map((item: WorkspaceConfigList) => {
      return {
        moduleName: item?.moduleName,
        activeSettings: item?.activeSettings,
        lastUpdated: item?.lastUpdated,
        action: (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              // width: '7vw',
              alignItems: 'center',
              cursor: 'pointer',
            }}
            onClick={() => {
              onOpenDrawer(item);
            }}
          >
            <p
              style={{
                fontSize: 14,
                minWidth: 110,
                marginRight: 2,
                color: theme.enableEdit ? theme.text.primary : theme.secondary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Manage Settings
            </p>
            <Icon
              type={'feather'}
              name={'arrow-right-circle'}
              size={20}
              color={theme.enableEdit ? theme.text.primary : theme.secondary}
              style={{ marginLeft: 4 }}
            />
          </div>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh', minHeight: '83vh' }}
    >
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data)}
        wrapperClassName={'fixActionColumn workspaceList-data-table'}
      />
    </View>
  );
};

export default WorkspaceList;

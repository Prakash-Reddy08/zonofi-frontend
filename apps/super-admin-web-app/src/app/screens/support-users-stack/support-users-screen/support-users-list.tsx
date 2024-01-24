import {
  MappedWorskpaceForSupportResponse,
  WorkspaceRoleEntry,
  dispatch,
  updateSelectedSupportUser,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { USERS_LIST } from '@zonofi/shared';

interface NewSupportUserList {
  userList: MappedWorskpaceForSupportResponse[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const NewSupportUserList: React.FC<NewSupportUserList> = ({
  userList,
  columnConfig,
}) => {
  const { theme } = useContext(ThemeContext);
  const navigation = useNavigate();
  const supportListStyle: Record<string, React.CSSProperties> = {
    actionMenu: {
      backgroundColor: colors.zonoWhite.color,
      boxShadow: '0px 0px 20px #0000001F',
      border: '1px solid #C9CCD680',
      borderRadius: '4px',
      paddingBlock: '4px',
    },
    actionMenuText: {
      fontFamily: theme.fontConfig.regular.fontFamily,
      fontSize: 14,
      color: colors.raisinBlack.secondary,
      paddingRight: '30px',
    },
  };

  const actionMenuList = [
    {
      text: 'Edit User',
      onClick: () => {},
    },
    {
      text: 'Suspend User',
      onClick: () => {},
    },
    {
      text: 'Remove User',
      onClick: () => {},
    },
  ];

  const onNavigate = (user: MappedWorskpaceForSupportResponse) => {
    const mappedWorkspaces: Record<string, WorkspaceRoleEntry> =
      user.workspaceRoles.reduce((selectedWorkspacesObj, currentWorkSpace) => {
        selectedWorkspacesObj[currentWorkSpace.workspace.id] = currentWorkSpace;

        return selectedWorkspacesObj;
      }, {});

    dispatch(updateSelectedSupportUser({ user, mappedWorkspaces }));
    navigation(USERS_LIST.MANAGE_ACCESS, {
      state: {
        headerText: user.firstName,
      },
    });
  };

  const getRowCellDataMap = (userList: MappedWorskpaceForSupportResponse[]) => {
    return userList.map((user: MappedWorskpaceForSupportResponse) => ({
      user: {
        companyName: user.firstName,
        profilePic: user.profilePic,
        textStyle: { color: theme.text.primary },
      },
      mobile: user?.mobile ? `+91 ${user.mobile.slice(3)}` : '-',
      email: user?.email ?? '-',
      access: user?.workspaceRoles?.length,
      manage: {
        title: 'Manage',
        isHyperLink: true,
        navigate: () => onNavigate(user),
      },
      action: (
        <Popup
          trigger={
            <span
              style={{
                color: '#9295a5',
                fontSize: 24,
                cursor: 'pointer',
              }}
            >
              &#8942;
            </span>
          }
          position={['left top']}
          on={['hover']}
          closeOnDocumentClick
          nested
        >
          <div style={supportListStyle.actionMenu}>
            {actionMenuList.map((menuItem) => (
              <div
                className="tooltip-row"
                style={supportListStyle.actionMenuText}
                onClick={menuItem.onClick}
              >
                {menuItem.text}
              </div>
            ))}
          </div>
        </Popup>
      ),
    }));
  };

  const columns = useReactTableCell(columnConfig);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(userList ?? [])}
    />
  );
};

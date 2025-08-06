import {
  MappedWorskpaceForSupportResponse,
  dispatch,
  updateSelectedSupportUser,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { USERS_LIST } from '@zonofi/shared';
import { ZoAvatar } from '@zonofi/zo-components';

interface NewSupportUserList {
  userList: MappedWorskpaceForSupportResponse[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEvent: (id: string, text: string) => void;
}

export const NewSupportUserList: React.FC<NewSupportUserList> = ({
  userList,
  columnConfig,
  onClickEvent,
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
      onClick: (id: string) => {
        console.log('edit user1');
        onClickEvent(id, 'Edit');
      },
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
    dispatch(updateSelectedSupportUser(user));
    navigation(USERS_LIST.MANAGE_ACCESS.replace(':userId', user.id), {
      state: {
        headerText: user.firstName,
      },
    });
  };

  const getRowCellDataMap = (userList: MappedWorskpaceForSupportResponse[]) => {
    return userList.map((user: MappedWorskpaceForSupportResponse) => ({
      user: (
        <div
          className="principal-user-list-container"
          onClick={() => onClickEvent(user?.id, 'Details')}
        >
          <ZoAvatar title={user?.firstName} />
          <span className="primary-font-regular PriTitle">
            {user?.firstName}
          </span>
        </div>
      ),
      mobile: user?.mobile ? `+91 ${user.mobile.slice(3)}` : '-',
      email: user?.email ?? '-',

      access: (
        <div
          onClick={() => {
            onClickEvent(user?.id, 'Edit');
          }}
        >
          {user?.workspaceAccessCount}
        </div>
      ),
      manage: {
        title: 'Manage',
        isHyperLink: true,
        navigate: () => onNavigate(user),
      },

      action: (
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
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
                  onClick={() => {
                    menuItem.onClick(user?.id);
                  }}
                >
                  {menuItem.text}
                </div>
              ))}
            </div>
          </Popup>
        </div>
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

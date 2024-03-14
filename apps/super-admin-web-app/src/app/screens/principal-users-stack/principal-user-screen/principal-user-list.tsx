import {
  CustomerWorkspace as PrincipalWorkspace,
  PrincipalUser,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  Theme,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import Popup from 'reactjs-popup';

interface PrincipaltUserList {
  userList: PrincipalWorkspace[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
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
});

export const PrincipalUserList: React.FC<PrincipaltUserList> = ({
  userList,
  columnConfig,
}) => {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const actionMenuList = [
    {
      text: 'Edit User',
      onClick: () => {},
    },
  ];

  const getRowCellDataMap = (userList: PrincipalWorkspace[]) => {
    return userList.map((item: PrincipalWorkspace) => ({
      user: {
        companyName: item?.spaceName ?? '',
        profilePic: '',
        textStyle: { color: theme.text.primary },
      },
      mobile: item?.user?.mobile ? `+91 ${item?.user?.mobile.slice(3)}` : '-',
      email: item?.user?.email ?? '-',
      gst: item?.gstIn,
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
            <div style={styles.actionMenu}>
              {actionMenuList.map((menuItem) => (
                <div
                  className="tooltip-row"
                  style={styles.actionMenuText}
                  onClick={menuItem.onClick}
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

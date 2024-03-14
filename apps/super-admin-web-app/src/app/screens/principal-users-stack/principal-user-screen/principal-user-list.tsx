import {
  CustomerWorkspace as PrincipalWorkspace,
  PrincipalUser,
  useAppSelector,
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
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { useLazyGetWorkspaceAuthDetailsQuery, getWorkspaceId } from '@zonofi/seller-rtk-store';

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
    padding: '10px',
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

  const [getworkspaceAuth, workspaceAuthRes] = useLazyGetWorkspaceAuthDetailsQuery()
  
  const workspaceId = useAppSelector(getWorkspaceId)
  


  const getAuthTokenPopup = async () => {
    const response = await getworkspaceAuth({workspaceId})
    console.log('respone47', response)
    return (
    <div style={styles.actionMenu}>
      
    </div>
    )
  }
  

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
      email: '-',
      gst: '-',
      action: (
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <Popup
            trigger={
              <Icon
                type="material-community"
                name="key-variant"
                color="#8f9093"
                size={16}
              />
            }
            position={['left top']}
            on={['hover']}
            closeOnDocumentClick
            nested
          >
            {getAuthTokenPopup()}
            {/* <div style={styles.actionMenu}>
              {actionMenuList.map((menuItem) => (
                <div
                  className="tooltip-row"
                  style={styles.actionMenuText}
                  onClick={menuItem.onClick}
                >
                  {menuItem.text}
                </div>
              ))}
            </div> */}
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

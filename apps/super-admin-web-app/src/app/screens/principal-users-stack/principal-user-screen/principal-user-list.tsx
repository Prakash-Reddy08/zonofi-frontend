import {
  CustomerWorkspace as PrincipalWorkspace,
  PrincipalUser,
  useAppSelector,
  useLazyGenerateWorkspaceAuthQuery,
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
import React, { useContext, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { useLazyGetWorkspaceAuthDetailsQuery } from '@zonofi/seller-rtk-store';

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

  const [popup, setPopup] = useState(false);
  const [selectedId, setSelectedId] = useState('');

  const [getworkspaceAuth, workspaceAuthRes] =
    useLazyGetWorkspaceAuthDetailsQuery();
  const [getGenerateWorkspace, getGenerateWorkspaceResponse] =
    useLazyGenerateWorkspaceAuthQuery();

  const getAuthTokenPopup = (id: string) => {
    const isWorkspaceAuthExist = false;
    const authToken =
      'gcbdshuyg34637t4e3uiebhjdewgfyu3y8r5743y24ry8o32vrdyur37qtr4783y4re73uygedyuewqagr67tberwutr36r37rgeuwbfugt5374283674732547264823402842yh34y82748274j';
    return (
      null
      // <div style={styles.actionMenu}>
      //   {isWorkspaceAuthExist ? (
      //     <div style={{ width: '100%', height: '' }}></div>
      //   ) : (
      //     <div style={{ width: '100%', height: authToken }}></div>
      //   )}
      // </div>
    );
  };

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
      gst: item?.gstIn ?? '-',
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
                <Icon
                  type="material-community"
                  name="key-variant"
                  color="#8f9093"
                  size={16}
                />
              </span>
            }
            open={popup}
            onOpen={() => {
              setPopup(true);
              setSelectedId(item?.id);
              getworkspaceAuth({ workspaceId: item?.id });
            }}
            onClose={() => {
              setPopup(false);
              setSelectedId('');
            }}
            position={['left top']}
            on={['hover']}
            closeOnDocumentClick
            nested
          >
            {selectedId === item.id && getAuthTokenPopup(item?.id)}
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

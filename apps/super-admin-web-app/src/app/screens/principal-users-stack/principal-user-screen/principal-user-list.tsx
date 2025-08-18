import {
  CustomerWorkspace as PrincipalWorkspace,
  ColumnConfig,
  ColumnKey,
  useLazyGenerateWorkspaceAuthQuery,
  useLazyGetWorkspaceAuthDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Avatar,
  Button,
  LoadingSpinner,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { ClientModal } from './client-model';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import _ from 'lodash';
import { KebabMenu, ZoAvatar } from '@zonofi/zo-components';
import './principal-user-screen.scss';

interface PrincipaltUserList {
  userList: PrincipalWorkspace[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEvent: (principalUserId: string, text: string) => void;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  actionMenu: {
    backgroundColor: colors.zonoWhite.color,
    boxShadow: '0px 0px 20px #0000001F',
    border: '1px solid #C9CCD680',
    borderRadius: '4px',
    padding: '10px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionMenuText: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontSize: 14,
    color: colors.raisinBlack.secondary,
    paddingRight: '30px',
  },
  generateTokenText: {
    ...theme.fontConfig.bold,
    color: theme.text.primary,
    fontSize: 16,
    marginTop: -10,
  },
  generateTokenContainer: {
    background: theme.primary,
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    padding: 24,
    marginTop: 20,
    marginLeft: 18,
  },
});

export const PrincipalUserList: React.FC<PrincipaltUserList> = ({
  userList,
  columnConfig,
  onClickEvent,
}) => {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [popup, setPopup] = useState(false);
  const [selectedId, setSelectedId] = useState('');

  const [getWorkspaceAuth, workspaceAuthRes] =
    useLazyGetWorkspaceAuthDetailsQuery();
  const [generateWorkspace, generateWorkspaceResponse] =
    useLazyGenerateWorkspaceAuthQuery();

  useEffect(() => {
    if (
      generateWorkspaceResponse?.data &&
      generateWorkspaceResponse?.isSuccess
    ) {
      getWorkspaceAuth({ workspaceId: selectedId });
    }
  }, [generateWorkspaceResponse]);

  const getAuthTokenPopup = (id: string) => {
    const isWorkspaceAuthExist =
      workspaceAuthRes?.data?.responseStatus === 'SUCCESS' &&
      !_.isNull(workspaceAuthRes?.data?.workspacesDetails);

    return (
      <div style={{ height: 'auto' }}>
        {workspaceAuthRes?.isLoading ? (
          <LoadingSpinner size={'small'} color={colors.white.color} />
        ) : isWorkspaceAuthExist ? (
          <ClientModal
            clientId={
              workspaceAuthRes?.data?.workspacesDetails?.clientId ?? '-'
            }
            clientSecret={
              workspaceAuthRes?.data?.workspacesDetails?.clientSecret ?? '-'
            }
          />
        ) : (
          <div style={styles.generateTokenContainer}>
            <p style={styles.generateTokenText}>Generate Token</p>
            <Button
              variant={'gradient'}
              text={'Generate'}
              onPress={() => {
                generateWorkspace({ workspaceId: id, purpose: '' });
              }}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: '#fff',
                  fontSize: 15,
                },
              ]}
              style={{
                paddingVertical: 6,
                borderRadius: 5,
                paddingHorizontal: 12,
              }}
              icon={
                <Icon
                  type={'font-awesome'}
                  name={'arrow-circle-right'}
                  color={'white'}
                  size={16}
                  style={{ marginLeft: 8, marginTop: 3 }}
                />
              }
              isLoading={generateWorkspaceResponse?.isLoading}
            />
          </div>
        )}
      </div>
    );
  };

  const getRowCellDataMap = (userList: PrincipalWorkspace[]) => {
    return userList.map((item: PrincipalWorkspace) => ({
      user: (
        <div
          className="principal-user-list-container"
          onClick={() => onClickEvent(item?.id, 'Details')}
        >
          <ZoAvatar title={item?.spaceName} />
          <span className="primary-font-regular PriTitle">
            {item?.spaceName}
          </span>
        </div>
      ),
      mobile: item?.user?.mobile ? `+91 ${item?.user?.mobile.slice(3)}` : '-',
      email: item?.user?.email ?? '-',
      gst: item?.gstIn ?? '-',
      accountStatus:
        item?.accountStatus === 'IMP'
          ? 'Implementation'
          : item?.accountStatus === 'LIV'
            ? 'Live'
            : 'Hold',
      action: (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <KebabMenu
            options={[
              {
                icon: SHARED_SVGS.EditIcon,
                text: 'Edit',
                onClick: () => {
                  onClickEvent(item?.id, 'Edit');
                },
                fontColor: 'black',
              },
              {
                icon: SHARED_SVGS.DeleteIcon,
                text: 'Delete',
                onClick: () => {
                  onClickEvent(item?.id, 'Delete');
                },
                fontColor: '#DD360C',
              },
            ]}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          />
        </div>
        // <div
        //   style={{
        //     display: 'flex',
        //     justifyContent: 'center',
        //   }}
        // >
        //   <Popup
        //     trigger={
        //       <span
        //         style={{
        //           color: '#9295a5',
        //           fontSize: 24,
        //           cursor: 'pointer',
        //         }}
        //       >
        //         <Icon
        //           type="material-community"
        //           name="key-variant"
        //           color="#8f9093"
        //           size={16}
        //         />
        //       </span>
        //     }
        //     open={popup}
        //     onOpen={() => {
        //       setPopup(true);
        //       setSelectedId(item?.id);
        //       getWorkspaceAuth({ workspaceId: item?.id });
        //     }}
        //     onClose={() => {
        //       setPopup(false);
        //       setSelectedId('');
        //     }}
        //     position={['left top']}
        //     on={['hover']}
        //     contentStyle={{ maxHeight: 350 }}
        //     closeOnDocumentClick
        //     nested
        //   >
        //     {selectedId === item.id && getAuthTokenPopup(item?.id)}
        //   </Popup>
        // </div>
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

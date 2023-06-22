import { useLinkTo } from '@react-navigation/native';
import  React, { useContext } from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { ThemeContext } from '../contexts/ThemeContext';

/* eslint-disable-next-line */
export interface CustomerListActionsProps {
  rowData: any;
  useInActiveCustomerMutation: any;
  useInviteViaEmailMutation: any;
  setEditGroupModal: any;
  setData: any;
}

export function CustomerListActions(props: CustomerListActionsProps) {
  const [inviteViaEmail, inviteResponse] = props.useInviteViaEmailMutation;
  const [fetchCustomerStatus, customerStatusRes] =
    props.useInActiveCustomerMutation;
  const linkTo = useLinkTo();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    console.log(inviteViaEmail, props,  fetchCustomerStatus, 'customer list actions')
    return (
      <div
        style={{
          backgroundColor: theme.graphs.header,
          paddingLeft: 15,
          paddingRight: 15,
          paddingBottom: 15,
          borderRadius: 4,
          width: 188,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'EMAIL',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
          }}
        >
          <Icon
            type="antdesign"
            name="mail"
            style={{ fontSize: 18, marginRight: 10 }}
            color={theme.text.primary}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
            }}
          >
            Invite with email
          </span>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'SMS',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
          }}
        >
          <Icon
            type="antdesign"
            name="message1"
            color={'#fff'}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
            }}
          >
            Invite with SMS
          </span>
        </TouchableOpacity>
      </div>
    );
  };

  const renderInviteOptions = (inviteId: string, senderWorkspaceId: string) => {
    return (
      <Popup
        trigger={
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: theme.text.primary,
              }}
            >
              Invite
            </span>
          </div>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderReInviteOptions = (
    inviteId: string,
    senderWorkspaceId: string
  ) => {
    return (
      <Popup
        trigger={
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: theme.text.primary,
              }}
            >
              Re-Invite
            </span>
          </div>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const onNavigationToGroup = (item: any) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${item?.id}&senderWorkspaceId=${item.senderWorkspaceId}&clientWorkspaceId=${item?.senderUserId}&from=zonomoney`
    );
  };

  const renderPopOver = (item: any) => {
    const { senderWorkspaceId } = item;
    const inviteId = item?.id;
    const isActive = item?.isActive === 1 ? true : false;
    return (
      <div>
        <Popup
          trigger={
            <span
              style={{
                marginLeft: 'auto',
                color: '#9295a5',
                fontSize: 24,
              }}
            >
              {' '}
              &#8942;{' '}
            </span>
          }
          position={['bottom right', 'bottom left', 'bottom center']}
          on={['hover', 'focus']}
          closeOnDocumentClick
          nested
        >
          <div
            style={{
              backgroundColor: theme.graphs.header,
              paddingLeft: 15,
              paddingRight: 15,
              paddingBottom: 15,
              paddingTop: 15,
              borderRadius: 4,
              width: 188,
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: '#9295a5',
                letterSpacing: 1,
              }}
            >
              MORE OPTIONS
            </p>
            {item.status === 'N' &&
              renderInviteOptions(inviteId, senderWorkspaceId)}
            {item.status === 'P' &&
              renderReInviteOptions(inviteId, senderWorkspaceId)}

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: '32px',
              }}
              onPress={() =>
                fetchCustomerStatus({
                  workspaceId: item?.id,
                  isActive: !isActive,
                })
              }
            >
              <p
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: 'Fira Sans',
                  fontWeight: 'bolder',
                }}
              >
                {item?.isActive === 1 ? `De-active User` : `Active User`}
              </p>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: '32px',
              }}
              onPress={() => onNavigationToGroup(item)}
            >
              <p
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: 'Fira Sans',
                  fontWeight: 'bolder',
                }}
              >
                Assign to a Group
              </p>
            </TouchableOpacity>
            {item?.customerGroups && item?.customerGroups?.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  props.setEditGroupModal(true);
                  props.setData(item);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    color: theme.text.primary,
                    fontFamily: 'Fira Sans',
                    fontWeight: 'bolder',
                  }}
                >
                  Edit Assigned Groups
                </p>
              </TouchableOpacity>
            )}
          </div>
        </Popup>
      </div>
    );
  };
  return (
    <div
      style={{
        alignItems: 'center',
        padding: '5px 16px',
        textAlign: 'center',
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        marginLeft: 30,
      }}
    >
      {renderPopOver(props.rowData)}
    </div>
  );
}

export default CustomerListActions;

import { useLinkTo } from '@react-navigation/native';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface CustomerListActionsProps {
  rowData: any;
  inviteViaEmail: any;
  fetchCustomerStatus: any;
  setEditGroupModal: any;
  setData: any;
  alignment: string;
  setOpenShareLinkModal: any;
}

export const CustomerListActions: React.FC<CustomerListActionsProps> = ({
  rowData,
  inviteViaEmail,
  fetchCustomerStatus,
  setEditGroupModal,
  setData,
  alignment,
  setOpenShareLinkModal,
}) => {
  const linkTo = useLinkTo();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <View
        style={{
          backgroundColor: theme.tag,
          shadowColor: colors.black.color,
          shadowOpacity: 0.29,
          shadowRadius: 12,
          shadowOffset: { height: 4, width: 0 },
          borderRadius: 6,
          padding: 12,
        }}
      >
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail &&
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
            style={{ fontSize: 16, marginRight: 10 }}
            color={theme.text.primary}
          />
          <Text
            style={{
              fontSize: 14,
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
              marginBottom: 5,
            }}
          >
            Invite with email
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail &&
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
            style={{ fontSize: 16, marginRight: 10 }}
            color={theme.text.primary}
          />
          <Text
            style={{
              fontSize: 14,
              color: theme.text.primary,
              ...theme.fontConfig.semiBold,
              marginBottom: 5,
            }}
          >
            Invite with SMS
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderInviteOptions = (inviteId: string, senderWorkspaceId: string) => {
    return (
      <Popup
        trigger={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              //@ts-ignore
              cursor: 'pointer',
            }}
          >
            {/* <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            /> */}
            <Text
              style={{
                fontSize: 14,
                color: theme.text.primary,
                ...theme.fontConfig.semiBold,
                marginBottom: 5,
              }}
            >
              Invite
            </Text>
          </View>
        }
        position={['left top']}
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
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              //@ts-ignore
              cursor: 'pointer',
            }}
          >
            {/* <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            /> */}
            <Text
              style={{
                fontSize: 14,
                color: theme.text.primary,
                ...theme.fontConfig.semiBold,
                marginBottom: 5,
              }}
            >
              Re-Invite
            </Text>
          </View>
        }
        position={['left top']}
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
        <View
          style={{
            backgroundColor: theme.tag,
            shadowColor: colors.black.color,
            shadowOpacity: 0.29,
            shadowRadius: 12,
            shadowOffset: { height: 4, width: 0 },
            borderRadius: 6,
            padding: 12,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: '#9295a5',
              marginBottom: 8,
            }}
          >
            More Options
          </Text>

          {item.status === 'N' &&
            renderInviteOptions(inviteId, senderWorkspaceId)}

          {item.status === 'P' &&
            renderReInviteOptions(inviteId, senderWorkspaceId)}

          <TouchableOpacity
            style={{
              marginBottom: 5,
            }}
            onPress={() =>
              fetchCustomerStatus &&
              fetchCustomerStatus({
                workspaceId: item?.id,
                isActive: !isActive,
              })
            }
          >
            <Text
              style={[
                {
                  fontSize: 14,
                  color: theme.text.primary,
                  ...theme.fontConfig.semiBold,
                },
              ]}
            >
              {item?.isActive === 1 ? `De-active User` : `Active User`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              marginBottom: 5,
            }}
            onPress={() => onNavigationToGroup(item)}
          >
            <Text
              style={{
                fontSize: 14,
                color: theme.text.primary,
                ...theme.fontConfig.semiBold,
              }}
            >
              Assign to a Group
            </Text>
          </TouchableOpacity>

          {item?.customerGroups && item?.customerGroups?.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setEditGroupModal(true);
                setData(item);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  ...theme.fontConfig.semiBold,
                }}
              >
                Edit Assigned Groups
              </Text>
            </TouchableOpacity>
          )}
          {item?.isActive && item?.status !== 'N' ? (
            <TouchableOpacity
              style={{
                marginBottom: 5,
              }}
              onPress={() => {
                setData(item);
                setOpenShareLinkModal();
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  ...theme.fontConfig.semiBold,
                }}
              >
                Share Link
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </Popup>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: alignment,
      }}
    >
      {renderPopOver(rowData)}
    </div>
  );
};

export default CustomerListActions;

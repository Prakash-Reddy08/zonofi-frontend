import React, { useContext, useEffect, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';

import _ from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  isWeb,
  colors,
} from '@zonofi/shared';

import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import { NotificationItem } from './NotificationItem';
import {
  getUserPreferencesState,
  useAppSelector,
  getWorkspaceId,
  useLazyGetNotificationsQuery,
  useUpdateNotificationsMutation,
  PartyType,
  NotificationType,
  AppId,
  Notification_,
} from '@zonofi/seller-rtk-store';

const isWebPlatform = isWeb();

export const NotificationSettings: React.FC = () => {
  const userData = useAppSelector(getUserPreferencesState);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [appIds, setAppIds] = useState<string[]>([]);
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [isSaveActive, setIsSaveActive] = useState(false);

  console.log('workspaceId', workspaceId);

  const n_types = [
    NotificationType.SELECT_ALL_UPDATES,
    AppId.order,
    // NotificationType.ACCOUNT_UPDATES,
    // NotificationType.ORDER_UPDATES,
    // NotificationType.RETURNS_UPDATES,
    // NotificationType.TICKETS_UPDATES,
  ];
  const getNotificationType = (item: NotificationType | AppId) => {
    switch (item) {
      case AppId.order:
        return NotificationType.ORDER_UPDATES;
      default:
        return item;
    }
  };

  const notifications_ = n_types.map((appId) => ({
    notificationType: getNotificationType(appId),
    appId: appId,
    isSelected: true,
    emailSelected: true,
    webSelected: true,
    smsSelected: true,
    appSelected: true,
    isDisabled: false,
  }));

  const [buyerNotifications, setBuyerNotifications] =
    useState<Notification_[]>(notifications_);
  const [sellerNotifications, setSellerNotifications] =
    useState<Notification_[]>(notifications_);

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  const updateNotification = (
    items: Notification_[],
    setNotifications: React.Dispatch<React.SetStateAction<Notification_[]>>
  ) => {
    const notificationList = items?.map((x) => {
      let obj: Notification_;
      if (!x?.isDisabled) {
        notificationsResponse?.data?.NotificationPreferences?.forEach((y) => {
          if (y?.appId === x?.appId) {
            obj = {
              ...x,
              emailSelected: y?.isEmail,
              webSelected: y?.isWeb,
              smsSelected: y?.isSms,
              appSelected: y?.isNative,
            };
          }
        });
        return !_.isUndefined(obj) ? obj : x;
      } else {
        return x;
      }
    });
    setNotifications(notificationList);
  };

  React.useEffect(() => {
    if (notificationsResponse?.data?.NotificationPreferences) {
      notificationsResponse?.data?.NotificationPreferences?.forEach((x) => {
        if (x.partyType === PartyType.BUYER) {
          updateNotification(buyerNotifications, setBuyerNotifications);
        } else if (x.partyType === PartyType.SELLER) {
          updateNotification(sellerNotifications, setSellerNotifications);
        }
      });
    }
  }, [notificationsResponse]);

  const updateNotificationsList = async (
    items: Notification_[],
    partyType: PartyType,
    setNotifications: React.Dispatch<React.SetStateAction<Notification_[]>>
  ) => {
    const filteredList = items
      ?.filter((x) => x?.appId !== NotificationType.SELECT_ALL_UPDATES)
      .filter((y) => !_.isUndefined(y));

    const NotificationPreferences = filteredList.map((x) => {
      if (x.isDisabled) {
        return {
          appId: x?.appId as string,
          partyType: partyType,
          isEmail: false,
          isSms: false,
          isWeb: false,
          isNative: false,
        };
      } else {
        return {
          appId: x?.appId as string,
          partyType: partyType,
          isEmail: x?.emailSelected,
          isSms: x?.smsSelected,
          isWeb: x?.webSelected,
          isNative: x?.appSelected,
        };
      }
    });
    const updatedList = items.map((x) => {
      if (
        !x?.appSelected &&
        !x?.emailSelected &&
        !x?.smsSelected &&
        !x?.webSelected
      ) {
        return { ...x, isSelectexd: false };
      } else {
        return x;
      }
    });
    try {
      const response = await updateNotifications({
        workspaceId,
        NotificationPreferences: NotificationPreferences,
      });
      if (
        // @ts-ignore
        response?.data?.NotificationPreferences
      ) {
        const notificationList = updatedList?.map((x) => {
          let obj: Notification_;
          if (!x?.isDisabled) {
            // @ts-ignore
            response?.data?.NotificationPreferences?.forEach((y) => {
              if (y?.appId === x?.appId) {
                obj = {
                  ...x,
                  emailSelected: y?.isEmail,
                  webSelected: y?.isWeb,
                  smsSelected: y?.isSms,
                  appSelected: y?.isNative,
                };
              }
            });
            return !_.isUndefined(obj) ? obj : x;
          } else {
            return x;
          }
        });
        setNotifications(notificationList);
      }
    } catch (e) {
      console.log('error', e);
    }
  };

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={() => {}}
        >
          <Text
            style={[
              {
                color: colors.white.color,
                letterSpacing: 0,
                fontSize: 16,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  return (
    <LinearGradientCard cardStyle={styles.modalContent}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        scrollEnabled={!open}
      >
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginBottom: 3,
          }}
        >
          Notification Settings
        </Text>
        <Text
          style={[
            styles.text2,
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          Configure notification settings for your firm
        </Text>

        {notificationsResponse?.data?.NotificationPreferences?.some(
          (x) => x.partyType === PartyType.SELLER
        ) && (
          <>
            <Text
              style={[
                styles.text2,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  marginBottom: 5,
                },
              ]}
            >
              Principal Notifications
            </Text>
            <View
              style={[
                styles.notificationsContainer,
                {
                  borderColor: theme.enableEdit
                    ? theme.input.border
                    : '#DFE0E0',
                  height: 72.8 * n_types?.length,
                },
              ]}
            >
              {n_types?.map((item: AppId | NotificationType) => (
                <NotificationItem
                  notificationList={sellerNotifications}
                  notificationType={getNotificationType(item)}
                  setNotification={(item) => {
                    setIsSaveActive(true);
                    updateNotificationsList(
                      item,
                      PartyType.BUYER,
                      setSellerNotifications
                    );
                  }}
                />
              ))}
            </View>
          </>
        )}
        {notificationsResponse?.data?.NotificationPreferences?.some(
          (x) => x.partyType === PartyType.BUYER
        ) && (
          <>
            <Text
              style={[
                styles.text2,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  marginBottom: 5,
                },
              ]}
            >
              Retailer Notifications
            </Text>
            <View
              style={[
                styles.notificationsContainer,
                {
                  borderColor: theme.enableEdit
                    ? theme.input.border
                    : '#DFE0E0',
                  height: 72.8 * n_types?.length,
                },
              ]}
            >
              {n_types?.map((item: AppId | NotificationType) => (
                <NotificationItem
                  notificationList={buyerNotifications}
                  notificationType={getNotificationType(item)}
                  setNotification={(item) => {
                    setIsSaveActive(true);
                    updateNotificationsList(
                      item,
                      PartyType.BUYER,
                      setBuyerNotifications
                    );
                  }}
                />
              ))}
            </View>
          </>
        )}
        {/* {renderButton()} */}
      </ScrollView>
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: isWebPlatform ? 20 : 30,
    paddingHorizontal: 30,
    width: '120%',
    height: '94%',
    borderRadius: 5,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  text2: {
    fontSize: 12,
    color: '#808285',
    marginBottom: 20,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderRadius: 5,
    marginTop: 25,
    width: '75vw',
    marginBottom: '2%',
  },

  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  notificationsContainer: {
    // height: 364,
    width: '98%',
    display: 'flex',
    borderRadius: 4,
    borderColor: '#DFE0E0',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
    marginBottom: 20,
  },
});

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
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const isWebPlatform = isWeb();

export const NotificationSettings: React.FC = () => {
  const userData = useAppSelector(getUserPreferencesState);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [isSaveActive, setIsSaveActive] = useState(false);
  const userType = useGetLoggedInUserType();

  const isDistributor = userType === 'distributor';
  const marginTop = userType === 'distributor' ? 0 : 20;

  const orderText = isDistributor
    ? 'Stay in the loop with seamless order updates, tailored to your preferences.'
    : 'Fine-tune order update notifications to align with your business requirement';
  const returnText = isDistributor
    ? 'Keep your returns hassle-free with real-time updates, set up your notification preferences.'
    : 'Refine return notifications and establish customised preferences to cater brand-specific requirements';

  const width = userType === 'distributor' ? '116.5%' : '98%';
  const height = userType === 'distributor' ? '99%' : '96%';

  const APP_IDS = [
    NotificationType.SELECT_ALL_UPDATES,
    AppId.order,
    AppId.claim,
  ];
  const getNotificationType = (item: NotificationType | AppId) => {
    switch (item) {
      case AppId.order:
        return NotificationType.ORDER_UPDATES;
      case AppId.claim:
        return NotificationType.RETURNS_UPDATES;
      default:
        return item;
    }
  };

  const notifications_ = APP_IDS.map((appId) => ({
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
    setNotifications: React.Dispatch<React.SetStateAction<Notification_[]>>,
    partyType: PartyType
  ) => {
    const notificationList = items?.map((x) => {
      let obj: Notification_;
      if (!x?.isDisabled) {
        notificationsResponse?.data?.NotificationPreferences?.forEach((y) => {
          if (y?.appId === x?.appId && y?.partyType === partyType) {
            obj = {
              ...x,
              emailSelected: y?.isEmail,
              webSelected: y?.isWeb,
              smsSelected: y?.isSms,
              appSelected: y?.isNative,
            };
          }
        });
        return !_.isUndefined(obj)
          ? obj
          : x.appId === NotificationType.SELECT_ALL_UPDATES
          ? x
          : null;
      } else {
        return x;
      }
    });
    setNotifications(notificationList.filter((x) => x !== null));
  };

  React.useEffect(() => {
    if (notificationsResponse?.data?.NotificationPreferences) {
      notificationsResponse?.data?.NotificationPreferences?.forEach((x) => {
        if (x.partyType === PartyType.BUYER) {
          updateNotification(
            buyerNotifications,
            setBuyerNotifications,
            PartyType.BUYER
          );
        } else if (x.partyType === PartyType.SELLER) {
          updateNotification(
            sellerNotifications,
            setSellerNotifications,
            PartyType.SELLER
          );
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

    try {
      const response = await updateNotifications({
        workspaceId,
        NotificationPreferences: NotificationPreferences,
      });
      if (
        // @ts-ignore
        response?.data?.NotificationPreferences
      ) {
        const notificationList = items?.map((x) => {
          let obj: Notification_;
          if (!x?.isDisabled) {
            // @ts-ignore
            response?.data?.NotificationPreferences?.forEach((y) => {
              if (y?.appId === x?.appId && y?.partyType === partyType) {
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

  const getDescription = (appId) => {
    switch (appId) {
      case AppId.claim:
        return orderText;
      case AppId.order:
        return returnText;
      default:
        return '';
        break;
    }
  };

  return (
    <LinearGradientCard
      cardStyle={[styles.modalContent, { marginTop, height }]}
    >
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
          }}
        >
          Notification Settings
        </Text>
        <Text
          style={[
            styles.text2,
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
              marginTop: 2,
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
                  height: 72.8 * sellerNotifications?.length,
                  width,
                },
              ]}
            >
              {sellerNotifications?.map((item: Notification_) => (
                <NotificationItem
                  notificationList={sellerNotifications}
                  notificationType={getNotificationType(item.appId)}
                  notificationDescription={getDescription(item?.appId)}
                  setNotification={(item) => {
                    setIsSaveActive(true);
                    updateNotificationsList(
                      item,
                      PartyType.SELLER,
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
                  height: 72.8 * buyerNotifications?.length,
                  width,
                },
              ]}
            >
              {buyerNotifications?.map((item: Notification_) => (
                <NotificationItem
                  notificationList={buyerNotifications}
                  notificationType={getNotificationType(item.appId)}
                  notificationDescription={getDescription(item?.appId)}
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
    paddingHorizontal: 20,
    width: '100%',
    height: '96%',
    borderRadius: 5,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  text2: {
    fontSize: 14,
    color: '#808285',
    marginBottom: 20,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderRadius: 5,
    marginTop: 20,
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

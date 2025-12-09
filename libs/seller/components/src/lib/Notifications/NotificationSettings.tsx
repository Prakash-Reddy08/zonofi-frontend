import React, { useContext, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import _ from 'lodash';
import { NotificationItem } from './NotificationItem';
import {
  useAppSelector,
  getWorkspaceId,
  useLazyGetNotificationsQuery,
  useUpdateNotificationsMutation,
  PartyType,
  NotificationType,
  Notification_,
  useGetLoggedInUserType,
  AppId,
} from '@zonofi/seller-rtk-store';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';

export const NotificationSettings: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();

  const isDistributor = userType === 'distributor';

  const orderText = isDistributor
    ? 'Stay in the loop with seamless order updates, tailored to your preferences.'
    : 'Fine-tune order update notifications to align with your business requirement';
  const returnText = isDistributor
    ? 'Keep your returns hassle-free with real-time updates, set up your notification preferences.'
    : 'Refine return notifications and establish customised preferences to cater brand-specific requirements';
  const zoaiText = isDistributor ? '' : '';

  const APP_IDS = [
    NotificationType.SELECT_ALL_UPDATES,
    AppId.order,
    AppId.claim,
    AppId.zoai,
  ];
  const getNotificationType = (item: NotificationType | AppId) => {
    switch (item) {
      case AppId.order:
        return NotificationType.ORDER_UPDATES;
      case AppId.claim:
        return NotificationType.RETURNS_UPDATES;
      case AppId.zoai:
        return NotificationType.ZOAI;
      default:
        return item;
    }
  };

  const notifications_ = APP_IDS.map(
    (appId) =>
      ({
        notificationType: getNotificationType(appId),
        appId: appId,
        isSelected: true,
        emailSelected: true,
        webSelected: true,
        smsSelected: true,
        appSelected: true,
        isDisabled: false,
      }) as Notification_
  );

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
              whatsappSelected: y?.isWhatsappNotificationEnabled,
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
    setNotifications(items);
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
          isWhatsappNotificationEnabled: false,
        };
      } else {
        return {
          appId: x?.appId as string,
          partyType: partyType,
          isEmail: x?.emailSelected,
          isSms: x?.smsSelected,
          isWeb: x?.webSelected,
          isNative: x?.appSelected,
          isWhatsappNotificationEnabled: x?.whatsappSelected,
        };
      }
    });

    try {
      await updateNotifications({
        workspaceId,
        NotificationPreferences: NotificationPreferences,
        sellerWorkspaceId: workspaceId,
      });
    } catch (e) {
      console.log('error', e);
    }
  };

  const getDescription = (appId) => {
    switch (appId) {
      case AppId.claim:
        return returnText;
      case AppId.order:
        return orderText;
      case AppId.zoai:
        return zoaiText;
      default:
        return '';
    }
  };

  return (
    <LinearGradientCard cardStyle={[styles.modalContent]}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        scrollEnabled={true}
      >
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginBottom: 5,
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
                  width: '116.5%',
                },
              ]}
            >
              {sellerNotifications?.map((item: Notification_) => (
                <NotificationItem
                  notificationList={sellerNotifications}
                  notificationType={getNotificationType(item?.appId)}
                  notificationDescription={getDescription(item?.appId)}
                  setNotification={(item) => {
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
                  width: '116.5%',
                },
              ]}
            >
              {buyerNotifications?.map((item: Notification_) => (
                <NotificationItem
                  notificationList={buyerNotifications}
                  notificationType={getNotificationType(item?.appId)}
                  notificationDescription={getDescription(item?.appId)}
                  setNotification={(item) => {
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
    marginTop: 10,
    paddingHorizontal: 20,
    width: '98.6%',
    // @ts-ignore
    maxHeight: '89.5vh',
    height: '99%',
    borderRadius: 4,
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
    width: '85.5%',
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

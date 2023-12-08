import { SafeAreaView } from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import {
  AppId,
  NotificationCard,
  PartyType,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import {
  NotificationPreferences,
  getWorkspaceId,
  useAppSelector,
  useLazyGetNotificationsQuery,
  useUpdateNotificationsMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

const trueNotification = {
  isEmail: true,
  isNative: true,
  isSms: true,
  isWeb: true,
  partyType: PartyType.BUYER,
};

const falseNotification = {
  isEmail: false,
  isNative: false,
  isSms: false,
  isWeb: false,
  partyType: PartyType.BUYER,
};

const NotificationSettingView: React.FC<
  AccountStackNavProps<'NotificationSettingScreen'>
> = () => {
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [allSelection, setAllSelection] = React.useState({
    [AppId.order]: true,
    [AppId.claim]: true,
  });
  const [ordersNotification, setOrdersNotification] =
    React.useState<NotificationPreferences>();
  const [returnsNotification, setReturnsNotification] =
    React.useState<NotificationPreferences>();

  const notificationHandler = (appId: AppId) => {
    return (key: string) => {
      const setNotification =
        appId === AppId.order ? setOrdersNotification : setReturnsNotification;
      setNotification((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    };
  };

  const allSelectionHandler = (appId: AppId) => {
    return (value: boolean) => {
      const setNotification =
        appId === AppId.order ? setOrdersNotification : setReturnsNotification;

      if (value) {
        setNotification({ ...trueNotification, appId });
      } else {
        setNotification({
          ...falseNotification,
          appId,
        });
      }
      setAllSelection((prev) => ({ ...prev, [appId]: value }));
    };
  };

  const cardOptions = [
    {
      label: Strings.ORDER_UPDATES,
      infoMessage: Strings.ORDER_UPDATES_INFO,
      notifications: ordersNotification,
      setNotification: notificationHandler(AppId.order),
      isAllSelected: allSelection[AppId.order],
      allSelectionHandler: allSelectionHandler(AppId.order),
    },
    {
      label: Strings.RETURNS_UPDATES,
      infoMessage: Strings.RETURNS_UPDATES_INFO,
      notifications: returnsNotification,
      setNotification: notificationHandler(AppId.claim),
      isAllSelected: allSelection[AppId.claim],
      allSelectionHandler: allSelectionHandler(AppId.claim),
    },
  ];

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  React.useEffect(() => {
    if (notificationsResponse.isSuccess) {
      const tempOrdersNotification =
        notificationsResponse.data?.NotificationPreferences?.find(
          (notification) =>
            notification.appId === AppId.order &&
            notification.partyType === PartyType.BUYER
        );

      const tempReturnsNotification =
        notificationsResponse.data?.NotificationPreferences?.find(
          (notification) =>
            notification.appId === AppId.claim &&
            notification.partyType === PartyType.BUYER
        );

      if (Object.values(tempOrdersNotification).some((value) => value)) {
        setAllSelection((prev) => ({ ...prev, [AppId.order]: true }));
      } else {
        setAllSelection((prev) => ({ ...prev, [AppId.order]: false }));
      }
      if (Object.values(tempReturnsNotification).some((value) => value)) {
        setAllSelection((prev) => ({ ...prev, [AppId.claim]: true }));
      } else {
        setAllSelection((prev) => ({ ...prev, [AppId.claim]: false }));
      }

      setOrdersNotification((prev) => tempOrdersNotification ?? prev);
      setReturnsNotification((prev) => tempReturnsNotification ?? prev);
    }
  }, [notificationsResponse]);

  React.useEffect(() => {
    return () => {
      if (!isEmpty(ordersNotification) && !isEmpty(returnsNotification))
        updateNotifications({
          workspaceId,
          NotificationPreferences: [ordersNotification, returnsNotification],
        });
    };
  }, [ordersNotification, returnsNotification]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      {cardOptions.map((option) => (
        <NotificationCard
          key={option.label}
          label={option.label}
          infoMessage={option.infoMessage}
          notification={option.notifications}
          setNotification={option.setNotification}
          isAllSelected={option.isAllSelected}
          allSelectionHandler={option.allSelectionHandler}
        />
      ))}
    </SafeAreaView>
  );
};

export const NotificationSettingScreen = React.memo(NotificationSettingView);

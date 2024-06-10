import { ActivityIndicator, SafeAreaView, View } from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import {
  AppId,
  AppName,
  NotificationCard,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import {
  NotificationPreferences,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetNotificationsQuery,
  useUpdateNotificationsMutation,
} from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';

const NotificationSettingView: React.FC<
  AccountStackNavProps<'NotificationSettingScreen'>
> = () => {
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspace = useAppSelector(getWorkspace);
  const onUpdateNotification = (notification: NotificationPreferences) => {
    updateNotifications({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      NotificationPreferences: [notification],
    });
  };

  const cardOptions = [
    {
      appId: AppId.order,
      label: Strings.ORDER_UPDATES,
      infoMessage:
        Strings[
          `ORDER_UPDATES_INFO${
            UltimateConfig.APP === AppName.PHARMCONNECT ? '' : '_ZONO'
          }`
        ],
    },
    {
      appId: AppId.claim,
      label: Strings.RETURNS_UPDATES,
      infoMessage:
        Strings[
          `RETURNS_UPDATES_INFO${
            UltimateConfig.APP === AppName.PHARMCONNECT ? '' : '_ZONO'
          }`
        ],
    },
  ];

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      {notificationsResponse.isFetching ||
      notificationsResponse.isUninitialized ? (
        <View style={[globalStyles.flex1, globalStyles.justifyContentCenter]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        cardOptions.map((option) => (
          <NotificationCard
            key={option.label}
            appId={option.appId}
            label={option.label}
            infoMessage={option.infoMessage}
            allNotifications={
              notificationsResponse.data?.NotificationPreferences ?? []
            }
            onUpdateNotification={onUpdateNotification}
            isSeller={workspace.isSeller}
          />
        ))
      )}
    </SafeAreaView>
  );
};

export const NotificationSettingScreen = React.memo(NotificationSettingView);

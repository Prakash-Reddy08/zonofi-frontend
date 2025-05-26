import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  ACTUAL_WIDTH,
  AccountStackNavProps,
  ScreenWrapper,
  TopHeader,
} from '@zonofi/zono-app';
import {
  AppId,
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

const NotificationSettingView: React.FC<
  AccountStackNavProps<'NotificationSettingScreen'>
> = ({ navigation }) => {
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
      infoMessage: Strings.ORDER_UPDATES_INFO_ZONO,
    },
    {
      appId: AppId.claim,
      label: Strings.RETURNS_UPDATES,
      infoMessage: Strings.RETURNS_UPDATES_INFO_ZONO,
    },
  ];

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].grey97Opacity }]}
    >
      <TopHeader
        headerText={Strings.NOTIFICATION_SETTINGS}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        headerTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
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
            isSeller={workspace?.isSeller}
          />
        ))
      )}
    </ScreenWrapper>
  );
};

export const NotificationSettingScreen = React.memo(NotificationSettingView);

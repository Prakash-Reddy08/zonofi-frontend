import { NotificationPreferences } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Switch } from 'react-native-paper';
import { CheckBoxWithLabel } from './checkbox-with-label';
import { AppId, NotificationPreference, PartyType } from '../types';
import React from 'react';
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

interface NotificationCard {
  label: string;
  infoMessage: string;
  appId: AppId;
  allNotifications: NotificationPreferences[];
  onUpdateNotification: (notification: NotificationPreferences) => void;
}

export const NotificationCard: React.FC<NotificationCard> = ({
  label,
  infoMessage,
  appId,
  allNotifications,
  onUpdateNotification,
}) => {
  const [isSwitchOn, setIsSwitchOn] = React.useState(true);
  const [notification, setNotification] =
    React.useState<NotificationPreferences>();

  const onHandleNotification = (key: string) => {
    setNotification((prev) => ({
      ...prev,
      [key]: !prev?.[key],
    }));
  };

  const allSelectionHandler = React.useCallback(
    (value: boolean) => {
      if (value) {
        setNotification({ ...trueNotification, appId });
      } else {
        setNotification({
          ...falseNotification,
          appId,
        });
      }
    },
    [appId]
  );

  const notificationOptions = React.useMemo(
    () => [
      [
        {
          label: Strings.EMAIL,
          isSelected: notification?.isEmail,
          onPress: () => onHandleNotification(NotificationPreference.IS_EMAIL),
        },
        {
          label: Strings.WEB,
          isSelected: notification?.isWeb,
          onPress: () => onHandleNotification(NotificationPreference.IS_WEB),
        },
      ],
      [
        {
          label: Strings.APP,
          isSelected: notification?.isNative,
          onPress: () => onHandleNotification(NotificationPreference.IS_NATIVE),
        },
        {
          label: Strings.SMS,
          isSelected: notification?.isSms,
          onPress: () => onHandleNotification(NotificationPreference.IS_SMS),
        },
      ],
    ],
    [notification]
  );

  React.useEffect(() => {
    const foundNotification = allNotifications?.find(
      (notification) =>
        notification.appId === appId &&
        notification.partyType === PartyType.BUYER
    );
    if (foundNotification) {
      setNotification(foundNotification);
    }
  }, [allNotifications, appId]);

  React.useEffect(() => {
    if (!isEmpty(notification)) {
      onUpdateNotification(notification);
    }
  }, [notification]);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.mT14,
        globalStyles.mH16,
        globalStyles.borderRd8,
        globalStyles.shadowLight,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mV16]}>
        <Text
          style={[
            globalStyles.poppinMedium16,
            { color: colors['lightTheme'].lightBlack },
          ]}
        >
          {label}
        </Text>
        <Switch
          trackColor={{
            false: colors['lightTheme'].grey,
            true: colors['lightTheme'].primary,
          }}
          thumbColor={colors['lightTheme'].white}
          onValueChange={(value) => {
            allSelectionHandler(value);
            setIsSwitchOn(value);
          }}
          value={isSwitchOn}
        />
      </View>
      <Text
        style={[
          globalStyles.poppinRegular12,
          { color: colors['lightTheme'].spanishGray },
        ]}
      >
        {infoMessage}
      </Text>
      <View style={[globalStyles.gap12, globalStyles.m16]}>
        {notificationOptions.map((notification, index) => (
          <View key={index} style={[globalStyles.flexRow]}>
            {notification.map((item, index) => (
              <CheckBoxWithLabel
                disabled={!isSwitchOn}
                key={`${index}${infoMessage}`}
                label={item.label}
                isSelected={item.isSelected}
                onPress={item.onPress}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

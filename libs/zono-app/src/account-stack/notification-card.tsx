import { NotificationPreferences } from '@zonofi/seller-rtk-store';
import { Strings } from '../locales';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Switch } from 'react-native-paper';
import { CheckBoxWithLabel } from './checkbox-with-label';
import { AppId, NotificationPreference, PartyType } from '../types';
import React from 'react';
import { isNull, isUndefined } from 'lodash';
import { Text } from '../common';

const trueNotification = {
  isEmail: true,
  isNative: true,
  isSms: true,
  isWeb: true,
  isWhatsappNotificationEnabled: true,
  partyType: PartyType.BUYER,
};

const falseNotification = {
  isEmail: false,
  isNative: false,
  isSms: false,
  isWeb: false,
  isWhatsappNotificationEnabled: false,
  partyType: PartyType.BUYER,
};

interface NotificationCard {
  label: string;
  infoMessage?: string;
  appId: AppId;
  allNotifications: NotificationPreferences[];
  onUpdateNotification: (notification: NotificationPreferences) => void;
  isSeller: boolean;
}

const isDefined = (value) => {
  return !(isUndefined(value) || isNull(value));
};

export const NotificationCard: React.FC<NotificationCard> = ({
  label,
  infoMessage = '',
  appId,
  allNotifications,
  onUpdateNotification,
  isSeller,
}) => {
  const partyType = React.useMemo(
    () => (isSeller ? PartyType.SELLER : PartyType.BUYER),
    [isSeller],
  );

  const currentNotification = React.useMemo(() => {
    return allNotifications?.find(
      (notification) =>
        notification.appId === appId &&
        notification.partyType ===
          (isSeller ? PartyType.SELLER : PartyType.BUYER),
    );
  }, [allNotifications, isSeller]);

  const isAnyNotificationChecked = React.useMemo(() => {
    if (
      currentNotification?.[NotificationPreference.IS_EMAIL] ||
      currentNotification?.[NotificationPreference.IS_NATIVE] ||
      currentNotification?.[NotificationPreference.IS_SMS] ||
      currentNotification?.[NotificationPreference.IS_WEB] ||
      currentNotification?.[NotificationPreference.IS_WHATSAPP]
    )
      return true;
    return false;
  }, [currentNotification]);

  const [isSwitchOn, setIsSwitchOn] = React.useState(isAnyNotificationChecked);

  const onHandleNotification = (
    key: keyof Pick<
      NotificationPreferences,
      | 'isEmail'
      | 'isNative'
      | 'isSms'
      | 'isWeb'
      | 'isWhatsappNotificationEnabled'
    >,
  ) => {
    if (isDefined(currentNotification?.[key])) {
      const value = currentNotification?.[key];
      const tempNotification = {
        ...currentNotification,
        [key]: !value,
        partyType,
      };
      onUpdateNotification(tempNotification);
    }
  };

  const allSelectionHandler = React.useCallback(
    (value: boolean) => {
      if (value) {
        onUpdateNotification({ ...trueNotification, appId, partyType });
      } else {
        onUpdateNotification({
          ...falseNotification,
          appId,
          partyType,
        });
      }
    },
    [appId],
  );

  const notificationOptions = React.useMemo(
    () => [
      [
        {
          label: Strings.EMAIL,
          isSelected: currentNotification?.isEmail,
          onPress: () => onHandleNotification(NotificationPreference.IS_EMAIL),
        },
        {
          label: Strings.WEB,
          isSelected: currentNotification?.isWeb,
          onPress: () => onHandleNotification(NotificationPreference.IS_WEB),
        },
      ],
      [
        {
          label: Strings.APP,
          isSelected: currentNotification?.isNative,
          onPress: () => onHandleNotification(NotificationPreference.IS_NATIVE),
        },
        {
          label: Strings.SMS,
          isSelected: currentNotification?.isSms,
          onPress: () => onHandleNotification(NotificationPreference.IS_SMS),
        },
      ],
      [
        {
          label: Strings.WHATSAPP,
          isSelected: currentNotification?.isWhatsappNotificationEnabled,
          onPress: () =>
            onHandleNotification(NotificationPreference.IS_WHATSAPP),
        },
      ],
    ],
    [currentNotification],
  );

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.mT14,
        globalStyles.mH16,
        globalStyles.borderRd8,
        globalStyles.shadowEffect,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mV16]}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].lightBlack },
          ]}
        >
          {label}
        </Text>
        <Switch
          trackColor={{
            false: colors['lightTheme'].grey,
            true: colors['lightTheme'].brandiesBlue,
          }}
          thumbColor={colors['lightTheme'].white}
          onValueChange={(value) => {
            allSelectionHandler(value);
            setIsSwitchOn(value);
          }}
          value={isSwitchOn}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
      </View>
      {infoMessage && (
        <Text
          style={[
            globalStyles.ttHovesRegular10,
            { color: colors['lightTheme'].spanishGray },
          ]}
        >
          {infoMessage}
        </Text>
      )}

      <View style={[globalStyles.gap12, globalStyles.m16]}>
        {notificationOptions.map((notification, index) => (
          <View key={index} style={[globalStyles.flexRow]}>
            {notification.map((item, index) => (
              <CheckBoxWithLabel
                disabled={false}
                key={index}
                label={item.label}
                isSelected={item.isSelected || false}
                onPress={item.onPress}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

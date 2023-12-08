import { NotificationPreferences } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Switch } from 'react-native-paper';
import { CheckBoxWithLabel } from './checkbox-with-label';
import { NotificationPreference } from '../types';
import React from 'react';

interface NotificationCard {
  label: string;
  infoMessage: string;
  notification: NotificationPreferences;
  setNotification: (key: string) => void;
  allSelectionHandler: (value: boolean) => void;
}

export const NotificationCard: React.FC<NotificationCard> = ({
  label,
  infoMessage,
  notification,
  setNotification,
  allSelectionHandler,
}) => {
  const [isSwitchOn, setIsSwitchOn] = React.useState(true);
  const notificationOptions = [
    [
      {
        label: Strings.EMAIL,
        isSelected: notification?.isEmail,
        onPress: () => setNotification(NotificationPreference.IS_EMAIL),
      },
      {
        label: Strings.WEB,
        isSelected: notification?.isWeb,
        onPress: () => setNotification(NotificationPreference.IS_WEB),
      },
    ],
    [
      {
        label: Strings.APP,
        isSelected: notification?.isNative,
        onPress: () => setNotification(NotificationPreference.IS_NATIVE),
      },
      {
        label: Strings.SMS,
        isSelected: notification?.isSms,
        onPress: () => setNotification(NotificationPreference.IS_SMS),
      },
    ],
  ];

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.mT14,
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
            true: colors['lightTheme'].crayolaBlue,
          }}
          thumbColor={colors['lightTheme'].white}
          onValueChange={(value) => {
            allSelectionHandler(value);
            setIsSwitchOn(value);
          }}
          value={isSwitchOn}
          style={{ height: 20 }}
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

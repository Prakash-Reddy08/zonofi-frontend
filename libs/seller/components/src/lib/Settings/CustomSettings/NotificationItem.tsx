import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { NotificationType } from './NotificationSettings';
import { Switch } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '../../Assets';
interface NotificationItem {
  notificationType: NotificationType;
  isSelected: boolean;
  emailSelected: boolean;
  webSelected: boolean;
  smsSelected: boolean;
  appSelected: boolean;
}

interface NotificationItemProps {
  notificationType: NotificationType;
  notificationList: NotificationItem[];
  setNotification: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
}

export enum Notifications {
  EMAIL = 'Email',
  WEB = 'Web',
  SMS = 'SMS',
  APP = 'App',
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notificationType,
  notificationList,
  setNotification,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const notifications = [
    Notifications.EMAIL,
    Notifications.WEB,
    Notifications.SMS,
    Notifications.APP,
  ];
  const notification = notificationList.find(
    (x) => x.notificationType === notificationType
  );

  const renderNotification = (type: string) => {
    switch (type) {
      case Notifications.EMAIL:
        return renderCheckBox(
          Notifications.EMAIL,
          notification.emailSelected,
          (selected: boolean) =>
            setNotification(
              notificationList.map((x) =>
                x.notificationType === notificationType
                  ? { ...x, emailSelected: selected }
                  : x
              )
            )
        );
      case Notifications.WEB:
        return renderCheckBox(
          Notifications.WEB,
          notification.webSelected,
          (selected: boolean) =>
            setNotification(
              notificationList.map((x) =>
                x.notificationType === notificationType
                  ? { ...x, webSelected: selected }
                  : x
              )
            )
        );
      case Notifications.SMS:
        return renderCheckBox(
          Notifications.SMS,
          notification.smsSelected,
          (selected: boolean) =>
            setNotification(
              notificationList.map((x) =>
                x.notificationType === notificationType
                  ? { ...x, smsSelected: selected }
                  : x
              )
            )
        );
      case Notifications.APP:
        return renderCheckBox(
          Notifications.APP,
          notification.appSelected,
          (selected: boolean) =>
            setNotification(
              notificationList.map((x) =>
                x.notificationType === notificationType
                  ? { ...x, appSelected: selected }
                  : x
              )
            )
        );
      default:
        return null;
    }
  };

  const renderCheckBox = (
    type: string,
    selected: boolean,
    onChange: (selected: boolean) => void
  ) => {
    return (
      <View style={styles.row}>
        <TouchableOpacity onPress={() => onChange(!selected)}>
          <Image
            source={{ uri: selected ? SVGS.CheckBoxBlueSVG : SVGS.CheckBox }}
            style={styles.checkBox}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.text,
            { color: theme.enableEdit ? theme.input.label : '#808285' },
          ]}
        >
          {type}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderBottomColor: theme.enableEdit ? theme.input.border : '#DFE0E0',
        },
      ]}
    >
      <View style={[styles.row, { width: '25%' }]}>
        <Switch
          value={notification.isSelected}
          onValueChange={() =>
            notificationType === NotificationType.SELECT_ALL_UPDATES
              ? setNotification(
                  notificationList.map((x) => ({
                    ...x,
                    isSelected: !x.isSelected,
                  }))
                )
              : setNotification(
                  notificationList.map((x) =>
                    x.notificationType === notificationType
                      ? { ...x, isSelected: !x.isSelected }
                      : x
                  )
                )
          }
          style={[
            styles.switch,
            {
              backgroundColor: notification.isSelected ? '#4481B4' : '#808285',
            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: '#4481B4' }}
          thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
        />
        <Text
          style={[
            styles.notificationType,
            {
              color: theme.enableEdit ? '#ededed' : theme.text.primary,
              fontFamily:
                notificationType !== NotificationType.SELECT_ALL_UPDATES
                  ? 'Fira Sans, Bold'
                  : '',
            },
          ]}
        >
          {notificationType}
        </Text>
      </View>
      <View style={styles.container2}>
        {notificationType !== NotificationType.SELECT_ALL_UPDATES &&
          notifications.map((type) => renderNotification(type))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 72.8,
    borderRadius: 2,
    borderBottomColor: '#DFE0E0',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  switch: { height: 24, borderRadius: 14 },
  text: {
    color: '#9295A5',
    fontSize: 14,
    textAlign: 'left',
    width: '65%',
  },
  notificationType: {
    fontSize: 16,
    fontFamily: 'Fira Sans, Regular',
    color: '#FFFFFF',
    width: 100,
    marginLeft: 10,
    minWidth: 128,
  },
  container2: {
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '75%',
    height: '100%',
    flexDirection: 'row',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBox: {
    height: 16,
    width: 16,
    marginRight: 8,
  },
});

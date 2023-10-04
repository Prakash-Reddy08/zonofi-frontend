import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Switch } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';
import { Notification_, NotificationType } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';

interface NotificationItemProps {
  notificationType: NotificationType | any;
  notificationDescription: string;
  notificationList: Notification_[];
  setNotification: (item: Notification_[]) => void;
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
  notificationDescription,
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
    (x) => x?.notificationType === notificationType
  );

  const renderNotification = (type: string) => {
    switch (type) {
      case Notifications.EMAIL:
        return renderCheckBox(
          Notifications.EMAIL,
          notification?.emailSelected,
          notification?.isDisabled,
          (selected: boolean) => {
            const updatedList = notificationList.map((x) => {
              if (
                !notification?.webSelected &&
                !notification?.smsSelected &&
                !notification?.appSelected &&
                !selected
              ) {
                return { ...x, isSelected: false, isDisabled: true };
              } else {
                return { ...x, isSelected: true, isDisabled: false };
              }
            });
            return setNotification(
              updatedList?.map((x) =>
                x?.notificationType === notificationType
                  ? { ...x, emailSelected: selected }
                  : x
              )
            );
          }
        );
      case Notifications.WEB:
        return renderCheckBox(
          Notifications.WEB,
          notification?.webSelected,
          notification?.isDisabled,
          (selected: boolean) => {
            const updatedList = notificationList.map((x) => {
              if (
                !notification?.emailSelected &&
                !notification?.smsSelected &&
                !notification?.appSelected &&
                !selected
              ) {
                return { ...x, isSelected: false, isDisabled: true };
              } else {
                return { ...x, isSelected: true, isDisabled: false };
              }
            });
            return setNotification(
              updatedList?.map((x) =>
                x?.notificationType === notificationType
                  ? { ...x, webSelected: selected }
                  : x
              )
            );
          }
        );
      case Notifications.SMS:
        return renderCheckBox(
          Notifications.SMS,
          notification?.smsSelected,
          notification?.isDisabled,
          (selected: boolean) => {
            const updatedList = notificationList.map((x) => {
              if (
                !notification?.emailSelected &&
                !notification?.appSelected &&
                !notification?.webSelected &&
                !selected
              ) {
                return { ...x, isSelected: false, isDisabled: true };
              } else {
                return { ...x, isSelected: true, isDisabled: false };
              }
            });
            return setNotification(
              updatedList?.map((x) =>
                x?.notificationType === notificationType
                  ? { ...x, smsSelected: selected }
                  : x
              )
            );
          }
        );
      case Notifications.APP:
        return renderCheckBox(
          Notifications.APP,
          notification?.appSelected,
          notification?.isDisabled,
          (selected: boolean) => {
            const updatedList = notificationList.map((x) => {
              if (
                !notification?.emailSelected &&
                !notification?.smsSelected &&
                !notification?.webSelected &&
                !selected
              ) {
                return { ...x, isSelected: false, isDisabled: true };
              } else {
                return { ...x, isSelected: true, isDisabled: false };
              }
            });
            return setNotification(
              updatedList?.map((x) =>
                x?.notificationType === notificationType
                  ? { ...x, appSelected: selected }
                  : x
              )
            );
          }
        );
      default:
        return null;
    }
  };

  const renderCheckBox = (
    type: string,
    selected: boolean,
    isDisabled: boolean,
    onChange: (selected: boolean) => void
  ) => {
    return (
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onChange(!selected)}
          disabled={isDisabled}
        >
          <Image
            source={{
              uri:
                isDisabled && selected
                  ? SVGS.ChechBoxGreySVG
                  : selected
                  ? SVGS.CheckBoxBlueSVG
                  : SVGS.CheckBox,
            }}
            style={styles.checkBox}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.text,
            {
              color: theme.enableEdit ? theme.input.label : '#808285',
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {type}
        </Text>
      </View>
    );
  };

  const getObj = () => {
    let isTrue;
    return notificationList.map((x) => {
      if (x?.notificationType === NotificationType.SELECT_ALL_UPDATES) {
        isTrue = x?.isSelected;
      }
      return {
        ...x,
        isSelected: !isTrue,
        isDisabled: isTrue,
      };
    });
  };
  const getObj_ = () => {
    const updatedList = notificationList.map((x) => {
      if (x?.notificationType === notificationType) {
        const isTrue = x.isSelected;
        if (isTrue) {
          return { ...x, isSelected: !x?.isSelected, isDisabled: true };
        } else {
          return { ...x, isSelected: !x?.isSelected, isDisabled: false };
        }
      } else {
        return x;
      }
    });
    if (
      updatedList
        .filter(
          (x) => x.notificationType !== NotificationType.SELECT_ALL_UPDATES
        )
        .every((x) => x.isSelected === false)
    ) {
      return updatedList.map((x) =>
        x?.notificationType === NotificationType.SELECT_ALL_UPDATES
          ? { ...x, isSelected: false }
          : x
      );
    } else if (
      updatedList
        .filter(
          (x) => x.notificationType !== NotificationType.SELECT_ALL_UPDATES
        )
        .every((x) => x.isSelected === true)
    ) {
      return updatedList.map((x) =>
        x?.notificationType === NotificationType.SELECT_ALL_UPDATES
          ? { ...x, isSelected: true }
          : x
      );
    } else {
      return updatedList;
    }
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
      <View style={[styles.row, { width: '50%' }]}>
        <Switch
          value={notification?.isSelected}
          onValueChange={() =>
            notificationType === NotificationType.SELECT_ALL_UPDATES
              ? setNotification(getObj())
              : setNotification(getObj_())
          }
          style={[
            styles.switch,
            {
              backgroundColor: notification?.isSelected ? '#4481B4' : '#808285',

            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: '#4481B4' }}
          thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
        />
        <View style={{flexDirection: 'column', width: '100%'}}>
        <Text
          style={[
            styles.notificationType,
            {
              color: theme.enableEdit ? '#ededed' : theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }
                
          ]}
        >
          {notificationType}
        </Text>
        <Text
          style={[
            styles.notificationType,
            {
              color: theme.enableEdit ? '#ededed' : 'rgb(128, 130, 133)',
              fontFamily: theme.fontConfig.regular.fontFamily,
              width: '100%',
              fontSize: 12,
            }
                
          ]}
        >
          {notificationDescription}
        </Text>

        </View>
        
      </View>
      <View style={styles.container2}>
        {notificationType !== NotificationType.SELECT_ALL_UPDATES &&
          notifications?.map((type) => renderNotification(type))}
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
    width: '50%',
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

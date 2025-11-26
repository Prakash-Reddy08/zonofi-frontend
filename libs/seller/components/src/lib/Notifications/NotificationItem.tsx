import React, { useContext } from 'react';
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Switch } from 'react-native-paper';
import { Environment, ThemeContext } from '@zonofi/shared';
import { Notification_, NotificationType } from '@zonofi/seller-rtk-store';
import { SVGS } from '../Assets';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';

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
  WhatsApp = 'WhatsApp',
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notificationType,
  notificationList,
  notificationDescription,
  setNotification,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const notifications = [
    Notifications.EMAIL,
    Notifications.WEB,
    Notifications.SMS,
    Notifications.APP,
    Notifications.WhatsApp,
  ];
  const notification = notificationList.find(
    (x) => x?.notificationType === notificationType
  );

  const renderCheckBox = (type, selected, isDisabled, onChange) => (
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
                  ? isPharmConnect
                    ? SVGS.CheckBoxBlueSVG
                    : Z_SVGS.CheckSelected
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

  const handleSelectionChange = (selectedKey, newValue) => {
    const updatedList = notificationList.map((x) => {
      if (x?.notificationType === notificationType) {
        const isSelectedKey = x[selectedKey];
        if (
          !x.emailSelected &&
          !x.webSelected &&
          !x.smsSelected &&
          !x.appSelected &&
          !x.whatsappSelected &&
          !newValue
        ) {
          return { ...x, isSelected: false, isDisabled: true };
        } else {
          return {
            ...x,
            isSelected: true,
            isDisabled: false,
            [selectedKey]: newValue,
          };
        }
      } else return x;
    });
    return setNotification(
      updatedList.map((x) =>
        x?.notificationType === notificationType
          ? { ...x, [selectedKey]: newValue }
          : x
      )
    );
  };

  const renderNotification = (type) => {
    const selectedKey = `${type.toLowerCase()}Selected`;
    const isSelected = notification?.[selectedKey];
    const isDisabled = notification?.isDisabled;

    return renderCheckBox(type, isSelected, isDisabled, (selected) =>
      handleSelectionChange(selectedKey, selected)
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
              backgroundColor: notification?.isSelected
                ? theme.selectedTab.color
                : '#808285',
            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: theme.selectedTab.color }}
          thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
        />
        <View style={{ flexDirection: 'column', width: '100%' }}>
          <Text
            style={[
              styles.notificationType,
              {
                color: theme.enableEdit ? '#ededed' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            {notificationType}
          </Text>
          <Text
            style={[
              styles.notificationType,
              {
                color: theme.enableEdit ? '#ededed' : 'rgb(128, 130, 133)',
                width: '100%',
                fontSize: 12,
                maxWidth: '85%',
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {notificationDescription}
          </Text>
        </View>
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

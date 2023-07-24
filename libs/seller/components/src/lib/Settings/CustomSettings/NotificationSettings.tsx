import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

import _ from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  isWeb,
  colors,
} from '@zonofi/shared';

import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import { NotificationItem } from './NotificationItem';
import {
  getUserPreferencesState,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';

export enum NotificationType {
  SELECT_ALL_UPDATES = 'Select All',
  ACCOUNT_UPDATES = 'Account Updates',
  ORDER_UPDATES = 'Order Updates',
  RETURNS_UPDATES = 'Returns Updates',
  TICKETS_UPDATES = 'Ticket Updates',
}

const isWebPlatform = isWeb();

export const NotificationSettings: React.FC = () => {
  const userData = useAppSelector(getUserPreferencesState);
  const workspaceId = useAppSelector(getWorkspaceId);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [isSaveActive, setIsSaveActive] = useState(false);

  const n_types = [
    NotificationType.SELECT_ALL_UPDATES,
    NotificationType.ACCOUNT_UPDATES,
    NotificationType.ORDER_UPDATES,
    NotificationType.RETURNS_UPDATES,
    NotificationType.TICKETS_UPDATES,
  ];

  const notifications_ = n_types.map((type, index) => ({
    notificationType: type,
    isSelected: true,
    emailSelected: true,
    webSelected: true,
    smsSelected: true,
    appSelected: true,
    isDisabled: false,
  }));

  const [notifications, setNotifications] = useState(notifications_);

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={() => {}}
        >
          <Text
            style={[
              {
                color: colors.white.color,
                letterSpacing: 0,
                fontSize: 16,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  return (
    <LinearGradientCard cardStyle={styles.modalContent}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        scrollEnabled={!open}
      >
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginBottom: 3,
          }}
        >
          Notification Settings
        </Text>
        <Text
          style={[
            styles.text2,
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          Configure notification settings for your firm
        </Text>
        <View
          style={[
            styles.notificationsContainer,
            { borderColor: theme.enableEdit ? theme.input.border : '#DFE0E0' },
          ]}
        >
          {n_types.map((item) => (
            <NotificationItem
              notificationList={notifications}
              notificationType={item}
              setNotification={(item) => {
                setIsSaveActive(true);
                setNotifications(item);
              }}
            />
          ))}
        </View>
        {renderButton()}
      </ScrollView>
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: isWebPlatform ? 20 : 30,
    paddingHorizontal: 30,
    width: '120%',
    height: '94%',
    borderRadius: 5,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  text2: {
    fontSize: 12,
    color: '#808285',
    marginBottom: 20,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderRadius: 5,
    marginTop: 25,
    width: '75vw',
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
    height: 364,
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

import React, { useEffect, useState, useContext } from 'react';
import { Text, View, Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  FIRM_DETAILS,
  GSTPROFILE,
  NOTIFICATION_SETTINGS,
  PAYMENTS
} from './constants';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

export default (props) => {
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const { activeTab, setActiveTab } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [firmHover, setFirmHover] = useState(false);
  const [settingsHover, setSettingsHover] = useState(false);
  const [gstHover, setGstHover] = useState(false);
  const [paymentHover, setPaymentHover] = useState(false);
  useEffect(() => {
    if (activeTab === FIRM_DETAILS) {
      setFirmHover(true);
    }
  }, [activeTab]);
  const isFirmDetailsActive = activeTab === FIRM_DETAILS;
  const isPaymentActive = activeTab === PAYMENTS;
  const isGSTProfileActive = activeTab === GSTPROFILE;
  const isSettingsActive = activeTab === NOTIFICATION_SETTINGS;

  const settingsActiveStyle = isSettingsActive ? styles.buttonActive : {};
  const firmDetailsActiveStyle = isFirmDetailsActive ? styles.buttonActive : {};
  const paymentActiveStyle = isPaymentActive ? styles.buttonActive : {};
  const GSTProfileActiveStyle = isGSTProfileActive ? styles.buttonActive : {};
  const firmDetailsFont = isFirmDetailsActive ? fonts.semiBold : fonts.regular;
  const GSTProfileFont = isGSTProfileActive ? fonts.semiBold : fonts.regular;
  const settingsFont = isSettingsActive ? fonts.semiBold : fonts.regular;
  const userprofileFont = isPaymentActive ? fonts.semiBold : fonts.regular;

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <Pressable
        style={[
          styles.button,
          firmDetailsActiveStyle,
          {
            backgroundColor:
              firmHover || isFirmDetailsActive
                ? theme.enableEdit
                  ? '#1A1B23'
                  : theme.linearGradient.secondary
                : '',
            marginTop: 15    
          },
        ]}
        onPress={() => {
          setActiveTab(FIRM_DETAILS);
          AnalyticsService.logEvent({
            category: 'Setting',
            action: 'firm_details',
          });
        }}
      >
        <div
          onMouseEnter={() => setFirmHover(true)}
          onMouseLeave={() => setFirmHover(false)}
          style={{
            width: '100%',
            padding: 5,
          }}
        >
          <Text
            style={[
              styles.title,
              firmDetailsFont,
              { color: theme.text.primary },
            ]}
          >
            Personal & Firm Details
          </Text>
        </div>
      </Pressable>
      <Pressable
        style={[
          styles.button,
          GSTProfileActiveStyle,
          {
            backgroundColor:
              gstHover || isGSTProfileActive
                ? theme.enableEdit
                  ? '#1A1B23'
                  : theme.linearGradient.secondary
                : '',
          },
        ]}
        onPress={() => setActiveTab(GSTPROFILE)}
      >
        <div
          onMouseEnter={() => setGstHover(true)}
          onMouseLeave={() => setGstHover(false)}
          style={{
            width: '100%',
            padding: 5,
          }}
        >
          <Text
            style={[
              styles.title,
              GSTProfileFont,
              { color: theme.text.primary },
            ]}
          >
            GST Portal Credentials
          </Text>
        </div>
      </Pressable>

      <Pressable
        onPress={() => setActiveTab(PAYMENTS)}
        style={[
          styles.button,
          paymentActiveStyle,
          {
            backgroundColor:
              paymentHover || isPaymentActive
                ? theme.enableEdit
                  ? '#1A1B23'
                  : theme.linearGradient.secondary
                : '',
          },
        ]}
      >
        <div
          onMouseEnter={() => setPaymentHover(true)}
          onMouseLeave={() => setPaymentHover(false)}
          style={{
            width: '100%',
            padding: 5,
          }}
        >
          <Text
            style={[
              styles.title,
              userprofileFont,
              { color: theme.text.primary },
            ]}
          >
            Payment Settings
          </Text>
        </div>
      </Pressable>
      <Pressable
        style={[
          styles.button,
          settingsActiveStyle,
          {
            backgroundColor:
              settingsHover || isSettingsActive
                ? theme.enableEdit
                  ? '#1A1B23'
                  : theme.linearGradient.secondary
                : '',
          },
        ]}
        onPress={() => {
          setActiveTab(NOTIFICATION_SETTINGS);
          AnalyticsService.logEvent({
            category: 'Setting',
            action: 'settings',
          });
        }}
      >
        <div
          onMouseEnter={() => setSettingsHover(true)}
          onMouseLeave={() => setSettingsHover(false)}
          style={{
            width: '100%',
            padding: 5,
          }}
        >
          <Text
            style={[styles.title, settingsFont, { color: theme.text.primary}]}
          >
            Notification Settings
          </Text>
        </div>
      </Pressable>
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    width: 206,
    height: '89.3%',
    borderRadius: 5,
    marginTop: 20,
    marginLeft: 10,
  },
  button: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonActive: {
    borderRightWidth: 3,
    borderRightColor: '#F39C26',
  },
  icon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  title: {
    color: '#fff',
    alignSelf: 'center',
    marginLeft: 8,
    fontSize: 12,
  },
  usersTab: {},
  userName: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 27,
    marginTop: 24,
  },
  userPhone: {
    color: '#9295a5',
    fontSize: 12,
    lineHeight: 14,
    marginLeft: 27,
  },
});

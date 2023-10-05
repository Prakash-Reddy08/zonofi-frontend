import React, { useEffect, useState, useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useNavigate } from 'react-router-dom';
import {
  FIRM_DETAILS,
  GSTPROFILE,
  NOTIFICATION_SETTINGS,
  PAYMENTS,
} from './constants';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { ThemeContext, ALL_ROUTES } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  getWorkspace,
  useAppSelector,
  getKycStatus,
} from '@zonofi/seller-rtk-store';

export default (props) => {
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const { activeTab, setActiveTab } = props;
  const currentTheme = useContext(ThemeContext);
  const workspace = useAppSelector(getWorkspace);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const userType = useGetLoggedInUserType();
  const kycStatus = useAppSelector(getKycStatus);
  const isFirmDetailsActive = activeTab === FIRM_DETAILS;
  const isPaymentActive = activeTab === PAYMENTS;
  const isGSTProfileActive = activeTab === GSTPROFILE;
  const isSettingsActive = activeTab === NOTIFICATION_SETTINGS;

  const firmDetailsFont = isFirmDetailsActive ? fonts.semiBold : fonts.regular;
  const GSTProfileFont = isGSTProfileActive ? fonts.semiBold : fonts.regular;
  const settingsFont = isSettingsActive ? fonts.semiBold : fonts.regular;
  const userprofileFont = isPaymentActive ? fonts.semiBold : fonts.regular;

  const isApproved = kycStatus === 'APPROVED';

  const TabItem = ({ text, onPress, isShow, detailsActive, font }) => {
    return isShow ? (
      <Hoverable>
        {({ hovered }) => (
          <TouchableOpacity
            onPress={() => onPress()}
            style={[
              styles.button,
              {
                backgroundColor:
                  hovered || detailsActive
                    ? theme.enableEdit
                      ? '#1A1B23'
                      : theme.linearGradient.secondary
                    : '',
              },
            ]}
          >
            <View
              style={{
                width: '100%',
                padding: 5,
              }}
            >
              <Text style={[styles.title, font, { color: theme.text.primary }]}>
                {text}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </Hoverable>
    ) : null;
  };

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <TabItem
        text={'Personal & Firm Details'}
        onPress={() => {
          setActiveTab(FIRM_DETAILS);
          navigate(ALL_ROUTES.FIRM_DETAILS.path);
          AnalyticsService.logEvent({
            category: 'Setting',
            action: 'firm_details',
          });
        }}
        isShow={true}
        detailsActive={isFirmDetailsActive}
        font={firmDetailsFont}
      />
      <TabItem
        text={'GST Portal Credentials'}
        onPress={() => {
          setActiveTab(GSTPROFILE);
          navigate(ALL_ROUTES.CREDENTIALS.path);
        }}
        isShow={workspace?.isSeller}
        detailsActive={isGSTProfileActive}
        font={GSTProfileFont}
      />

      <TabItem
        text={'Payment Settings'}
        onPress={() => {
          navigate(ALL_ROUTES.PAYMENTS.path);
          setActiveTab(PAYMENTS);
        }}
        isShow={userType !== 'cfa' && isApproved}
        detailsActive={isPaymentActive}
        font={userprofileFont}
      />

      <TabItem
        text={'Notification Settings'}
        onPress={() => {
          setActiveTab(NOTIFICATION_SETTINGS);
          navigate(ALL_ROUTES.NOTIFICATIONS.path);
          AnalyticsService.logEvent({
            category: 'Setting',
            action: 'settings',
          });
        }}
        isShow={true}
        detailsActive={isSettingsActive}
        font={settingsFont}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    width: 206,
    height: '96%',
    borderRadius: 5,
    marginTop: 20,
    marginLeft: 10,
  },
  button: {
    height: 45,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  title: {
    color: '#fff',
    marginLeft: 14,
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

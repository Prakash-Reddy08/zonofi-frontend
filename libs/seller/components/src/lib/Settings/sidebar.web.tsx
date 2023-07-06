import React, { useEffect, useState, useContext } from 'react';
import { Text, View, Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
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
  const [profile, setProfile] = useState(false);
  useEffect(() => {
    if (activeTab === FIRMDETAILS) {
      setFirmHover(true);
    }
  }, [activeTab]);
  const isFirmDetailsActive = activeTab === FIRMDETAILS;
  const isUserProfileActive = activeTab === USERPROFILE;
  const isGSTProfileActive = activeTab === GSTPROFILE;
  const isSettingsActive = activeTab === CUSTOMSETTINGS;

  const settingsFontColor = isSettingsActive ? theme.highlight.text : '#909195';
  const settingsActiveStyle = isSettingsActive ? styles.buttonActive : {};
  const firmDetailsActiveStyle = isFirmDetailsActive ? styles.buttonActive : {};
  const userProfileActiveStyle = isUserProfileActive ? styles.buttonActive : {};
  const GSTProfileActiveStyle = isGSTProfileActive ? styles.buttonActive : {};
  const firmDetailsFont = isFirmDetailsActive ? fonts.semiBold : fonts.regular;
  const GSTProfileFont = isGSTProfileActive ? fonts.semiBold : fonts.regular;
  const settingsFont = isSettingsActive ? fonts.semiBold : fonts.regular;
  const userprofileFont = isUserProfileActive ? fonts.semiBold : fonts.regular;
  const firmDetailsFontColor = isFirmDetailsActive
    ? theme.highlight.text
    : '#909195';
  const GSTProfileFontColor = isGSTProfileActive
    ? theme.highlight.text
    : '#909195';
  const userProfileFontColor = isUserProfileActive
    ? theme.highlight.text
    : '#909195';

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
        onPress={() => setActiveTab(USERPROFILE)}
        style={[
          styles.button,
          userProfileActiveStyle,
          {
            backgroundColor:
              profile || isUserProfileActive
                ? theme.enableEdit
                  ? '#1A1B23'
                  : theme.linearGradient.secondary
                : '',
          },
        ]}
      >
        <div
          onMouseEnter={() => setProfile(true)}
          onMouseLeave={() => setProfile(false)}
          style={{
            width: '100%',
            padding: 5,
          }}
        >
          <Icon
            type="ionicon"
            name="person"
            size={12}
            color={userProfileFontColor}
            style={styles.icon}
          />

          <Text
            style={[
              styles.title,
              userprofileFont,
              { color: userProfileFontColor },
            ]}
          >
            Profile
          </Text>
        </div>
      </Pressable>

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
          },
        ]}
        onPress={() => {
          setActiveTab(FIRMDETAILS);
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
          <Icon
            type="entypo"
            name="shop"
            size={12}
            color={firmDetailsFontColor}
            style={styles.icon}
          />
          <Text
            style={[
              styles.title,
              firmDetailsFont,
              { color: firmDetailsFontColor },
            ]}
          >
            Firm Details
          </Text>
        </div>
      </Pressable>
      {/* <Pressable style={[styles.button, styles.buttonActive]}>
        <Icon type='ionicon'
          name='settings-sharp'
          size={12}
          color='#fff'
          style={styles.icon}
        />
        <Text style={styles.title}>Firm Location</Text>
      </Pressable>
      <Pressable
        style={[styles.button, userProfileActiveStyle]}
        onPress={() => setActiveTab(USERPROFILE)}
      >
        <Icon type='font-awesome'
          name='user-circle-o'
          size={12}
          color={userProfileFontColor}
          style={styles.icon}
        />
        <Text style={[styles.title, userProfileFont, {color: userProfileFontColor}]}>User Profile</Text>
      </Pressable> */}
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
          <Icon
            type="foundation"
            name="page"
            size={12}
            color={GSTProfileFontColor}
            style={styles.icon}
          />
          <Text
            style={[
              styles.title,
              GSTProfileFont,
              { color: GSTProfileFontColor },
            ]}
          >
            GST portal credentials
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
          setActiveTab(CUSTOMSETTINGS);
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
          <Icon
            type="ionicon"
            name="settings-sharp"
            size={12}
            color={settingsFontColor}
            style={styles.icon}
          />
          <Text
            style={[styles.title, settingsFont, { color: settingsFontColor }]}
          >
            Settings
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
    // backgroundColor: '#21222b',
    // borderTopColor: '#34353e',
  },
  button: {
    marginTop: 15,
    height: 29,
    flexDirection: 'row',
  },
  buttonActive: {
    // backgroundColor: '#F39C26',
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

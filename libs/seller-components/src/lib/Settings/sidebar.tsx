import React from 'react';
import { Text, View, Pressable, Image } from 'react-native';
//Todo
import { Entypo, FontAwesome, Foundation, Ionicons } from '@expo/vector-icons';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
//todo
import { MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import Logo from '../../Assets/ZonoSettingsLogo.png';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
} from './constants';
import RenderImage from './renderProfileImage';
import { AnalyticsService } from '@zonofi/seller-helpers';
import { Email } from '../Icons';

export default (props) => {
  const theme = useTheme() as any;
  const { fonts } = theme;
  const {
    setActiveTab,
    firstName,
    profilePic,
    phone,
    userData,
    updateUserToServer,
    throwError,
  } = props;

  const firmDetailsFont = fonts.regular;
  const userProfileFont = fonts.regular;
  const GSTProfileFont = fonts.regular;

  const firmDetailsFontColor = '#fff';
  const userProfileFontColor = '#fff';
  const GSTProfileFontColor = '#fff';

  const renderLogo = () => <Image style={styles.logo} source={Logo as any} />;

  const renderProfileImageSection = () => {
    return (
      <View style={styles.profileImageView}>
        <RenderImage
          userData={userData}
          updateUserToServer={updateUserToServer}
          throwError={throwError}
        />
        <Text style={[styles.name, theme.fonts.semiBold]}> {firstName} </Text>
        <Text style={[styles.phone, theme.fonts.regular]}>
          {' '}
          +91 {phone.slice(3)}{' '}
        </Text>
        <Pressable
          style={[styles.editProfileButton]}
          onPress={() => {
            setActiveTab(USERPROFILE);
            AnalyticsService.logEvent({ action: 'edit_profile' });
          }}
        >
          <Text style={[styles.editProfileText, fonts.regular]}>
            EDIT PROFILE
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      {renderProfileImageSection()}
      <LinearGradient
        colors={['#21222b', '#000000']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={styles.linearGradient}
      >
        <Pressable
          style={[styles.button]}
          onPress={() => setActiveTab(FIRMDETAILS)}
        >
          <Entypo
            name="shop"
            size={28}
            color={firmDetailsFontColor}
            style={styles.icon}
          />
          <View>
            <Text style={[styles.title, firmDetailsFont]}>Firm Details</Text>
            <Text style={[styles.subtitle, firmDetailsFont]}>
              Firm name, Area, State, Pincode...
            </Text>
          </View>
          <MaterialIcons
            style={styles.angleIcon}
            name="keyboard-arrow-right"
            color="#9395a4"
            size={30}
          />
        </Pressable>
        <Pressable
          style={[styles.button]}
          onPress={() => setActiveTab(GSTPROFILE)}
        >
          <Foundation
            name="page"
            size={28}
            color={GSTProfileFontColor}
            style={styles.icon}
          />
          <View>
            <Text style={[styles.title, GSTProfileFont]}>
              GST Portal Credentials
            </Text>
            <Text style={[styles.subtitle, GSTProfileFont]}>
              View all GST portal credentials
            </Text>
          </View>
          <MaterialIcons
            style={styles.angleIcon}
            name="keyboard-arrow-right"
            color="#9395a4"
            size={30}
          />
        </Pressable>
        <Pressable
          style={[styles.button]}
          onPress={() => setActiveTab(CUSTOMSETTINGS)}
        >
          <Ionicons
            name="settings-sharp"
            size={30}
            color={'white'}
            style={styles.icon}
          />
          <View>
            <Text style={[styles.title, GSTProfileFont]}>Settings</Text>
            <Text style={[styles.subtitle, GSTProfileFont]}>
              Communication Preferences
            </Text>
          </View>
          <MaterialIcons
            style={styles.angleIcon}
            name="keyboard-arrow-right"
            color="#9395a4"
            size={30}
          />
        </Pressable>
        <View style={styles.logoView}>
          {renderLogo()}
          <Text style={[styles.version, fonts.regular]}>V2.0</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {},
  profileImageView: {
    backgroundColor: '#020203',
    top: -1,
  },
  button: {
    marginTop: 25,
    flexDirection: 'row',
  },
  buttonActive: {
    backgroundColor: '#1a1b23',
    borderRightWidth: 3,
    borderRightColor: '#00c17f',
  },
  icon: {
    alignSelf: 'center',
    marginLeft: 13,
    marginTop: 'auto',
    marginBottom: 'auto',
    marginRight: 10,
    width: 40,
    textAlign: 'center',
  },
  angleIcon: {
    marginLeft: 'auto',
    marginRight: 15,
    alignSelf: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 19,
  },
  subtitle: {
    color: '#9295a5',
    fontSize: 12,
  },
  name: {
    marginTop: 15,
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
  },
  phone: {
    marginTop: -2,
    color: '#9295a5',
    fontSize: 16,
    textAlign: 'center',
  },
  imageStyle: {
    marginTop: 25,
    width: 100,
    height: 100,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 5,
    backgroundColor: '#9295a5',
  },
  editProfileButton: {
    backgroundColor: '#202C33',
    alignSelf: 'center',
    paddingHorizontal: 14,
    marginTop: 6,
    marginBottom: 20,
    borderRadius: 4,
  },
  editProfileText: {
    alignSelf: 'center',
    color: '#a1a3b4',
    fontSize: 12,
    lineHeight: 19,
  },
  linearGradient: {
    height: 507,
  },
  logoView: {
    marginTop: 'auto',
    marginBottom: 40,
    marginLeft: 'auto',
    marginRight: 'auto',
    alignItems: 'center',
  },
  version: {
    marginTop: 10,
    color: '#9295a5',
    fontSize: 12,
    lineHeight: 19,
    letterSpacing: 1.2,
  },
  logo: {
    width: 90,
    height: 25,
  },
});

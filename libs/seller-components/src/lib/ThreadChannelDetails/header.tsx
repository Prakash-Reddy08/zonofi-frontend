import React from 'react';
import {
  Text,
  Pressable,
  View,
  Platform,
  TouchableOpacity,
} from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
//todo
import {
  Ionicons,
  MaterialIcons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import CustomAvatar from '../CustomAvatar';
import { imageTitle, titleTruncate, isWeb } from '@zonofi/seller-helpers';

export default (props) => {
  const {
    goBack = () => {},
    title,
    membersCount,
    accessType,
    onPressEdit,
    onCloseChannelDetails,
    onShowChannelDetailsModal,
    isDefaultChannel,
    profilePic,
    role,
    isMemberNotPresent,
  } = props;

  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h3 } = fontSize;
  console.log('role', role);

  return (
    <View>
      {!isWeb() ? (
        <View
          style={{
            backgroundColor: isWeb() ? '#21222b' : '#020203',
            height: 70,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={colors.white}
              size={32}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 8,
              }}
            />
          </Pressable>
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={title}
            source={profilePic}
            title={imageTitle(title, 1)}
          />
          <Pressable
            style={{
              width: '62%',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  h3,
                  styles.marginLeftStyles,
                  { color: colors.white },
                ]}
              >
                {titleTruncate(title, 20)}
              </Text>
              {accessType === 'PVT' && (
                <Icon
                  type="material"
                  name="lock"
                  size={18}
                  color="#fff"
                  style={styles.iconstyle}
                />
              )}
            </View>
            {accessType === 'PVT' && (
              <Text
                style={[
                  fonts.semiBold,
                  styles.subTitleTextStyle,
                  fontSize.p10,
                  { color: '#9295a5', letterSpacing: 1.2 },
                ]}
              >
                {membersCount} TEAM MEMBERS
              </Text>
            )}
          </Pressable>

          {!isMemberNotPresent && (
            <View
              style={{
                flexDirection: 'row',
                width: '16%',
              }}
            >
              <Pressable onPress={onPressEdit} style={styles.editIconStyle}>
                {role === 'admin' && (
                  <Icon
                    type="material"
                    name="mode-edit"
                    size={24}
                    color="#fff"
                  />
                )}
              </Pressable>

              {isDefaultChannel && (
                <Pressable
                  onPress={onShowChannelDetailsModal}
                  style={styles.verticalDotStyle}
                >
                  <Icon
                    type="material-community"
                    name="dots-vertical"
                    size={24}
                    color="#fff"
                  />
                </Pressable>
              )}
            </View>
          )}
          <Appbar.Content title="" />
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            height: 65,
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p1,
              { color: '#9295a5', letterSpacing: 2.1 },
            ]}
          >
            THREAD INFORMATION
          </Text>
          <TouchableOpacity onPress={onCloseChannelDetails}>
            <Icon
              type="ionicon"
              name="close"
              color="#9295a5"
              size={26}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: -5,
              }}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
  marginLeftStyles: {
    marginLeft: '12rem',
  },
  subTitleTextStyle: {
    marginLeft: '12rem',
    marginTop: Platform.select({
      web: '4rem',
      android: '-4rem',
    }),
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '20rem',
    marginLeft: '5rem',
  },
  iconstyle: {
    paddingLeft: '5rem',
    alignSelf: 'center',
  },
  editIconStyle: {
    marginLeft: '9rem',
    width: '50%',
  },
  verticalDotStyle: {
    marginLeft: '1.7%',
  },
});

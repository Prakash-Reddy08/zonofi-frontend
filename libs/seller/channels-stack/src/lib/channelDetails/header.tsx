import React, { useContext } from 'react';
import {
  Text,
  Pressable,
  View,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { colors, imageTitle, isWeb, titleTruncate, ThemeContext } from '@zonofi/shared';
import { ChannelType } from '@zonofi/seller-rtk-store';
import { CustomAvatar } from '@zonofi/seller-chats-stack';
import { ThreadChannelMemberItem } from '@zonofi/seller-components';

export interface HeaderProps {
  goBack: () => void;
  title: string;
  membersCount: number;
  accessType: string;
  onPressEdit: any;
  onShowChannelDetailsModal: () => void;
  isDefaultChannel: any;
  role: string;
  isMemberNotPresent?: boolean;
  channelId: string;
  onCloseChannelDetails?: () => void;
  channelType?: string;
}
export const Header: React.FC<HeaderProps> = ({
  goBack,
  title,
  membersCount,
  accessType,
  onPressEdit,
  onShowChannelDetailsModal,
  isDefaultChannel,
  role,
  isMemberNotPresent,
  channelId,
  onCloseChannelDetails,
  channelType,
}) => {
  // Style definition

  const themeOld = useTheme() as any;
  const { colors, fonts, fontSize } = themeOld;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { h3 } = fontSize;
  console.log('role', role);

  return (
    <View>
      {!isWeb() ? (
        <View
          style={{
            backgroundColor: isWeb() ? theme.communication.background : theme.communication.background,
            height: 80,
            flexDirection: 'row',
            alignItems: 'center',
            paddingTop: 20,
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
              }}
            />
          </Pressable>

          <CustomAvatar
            style={[styles.imageStyle]}
            userName={title}
            title={imageTitle(title)}
            // source={avatar}
            channelID={channelId}
            // contentType={contentType}
          />

          <Pressable
            style={{
              width: '62%',
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  // h3,
                  styles.marginLeftStyles,
                  { color: colors.white, fontSize: 20 },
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
                width: '13.2%',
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
            backgroundColor: theme.communication.sideListBackground,
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p1,
              { color: theme.text.primary , letterSpacing: 2.1 },
            ]}
          >
            {channelType === ChannelType.Thread
              ? 'THREAD INFORMATION'
              : 'CHANNEL INFORMATION'}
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

const styles = StyleSheet.create({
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
    marginLeft: 12,
  },
  subTitleTextStyle: {
    marginLeft: 12,
    marginTop: Platform.select({
      web: 4,
      android: -4,
    }),
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 5,
    color: colors.white.color,
  },
  iconstyle: {
    paddingLeft: 5,
    alignSelf: 'center',
  },
  editIconStyle: {
    marginLeft: 8,
    width: '50%',
  },
  verticalDotStyle: {
    // marginLeft: '2.7%',
  },
});

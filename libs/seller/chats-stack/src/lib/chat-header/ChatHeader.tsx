import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, Platform } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { CustomAvatar } from '../../lib';
import { colors, imageTitle, isWeb, titleTruncate } from '@zonofi/shared';
import Svg, { Path } from 'react-native-svg';
import _ from 'lodash';
import { ThemeContext } from '@zonofi/shared';
import { Channel, Thread } from '@zonofi/seller-rtk-store';

interface ChatHeaderProps {
  goBack?: () => void;
  channel: Channel | Thread;
  navigateToChannelDetailsScreen?: () => void;
  navigateToOrders?: () => void;
  navigateToClaims?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  goBack,
  channel,
  navigateToChannelDetailsScreen,
  navigateToOrders = () => {},
  navigateToClaims = () => {},
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [iconName, setIconName] = useState('');
  const formattedTitle = _.startCase(
    _.camelCase(channel?.channelName ?? 'unknown')
  );

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  //TODO : MOVE TO ASSETS
  function OrderIcon() {
    return (
      <Svg width="24.891" height="24.891" viewBox="0 0 24.891 24.891">
        <Path
          id="Path_812"
          data-name="Path 812"
          d="M466.051,1332.314a1.132,1.132,0,0,1,1.131-1.131h4.526a1.131,1.131,0,1,1,0,2.263h-4.526A1.132,1.132,0,0,1,466.051,1332.314Zm13.577-3.394H459.263V1342.5a1.132,1.132,0,0,0,1.131,1.131h18.1a1.132,1.132,0,0,0,1.131-1.131Zm-15.884-5.657a1.132,1.132,0,0,0-.884.424l-2.375,2.97H478.4l-2.375-2.97a1.132,1.132,0,0,0-.884-.424Zm-2.65-.989a3.391,3.391,0,0,1,2.65-1.274h11.4a3.391,3.391,0,0,1,2.65,1.274l3.351,4.188a3.4,3.4,0,0,1,.743,2.12V1342.5a3.394,3.394,0,0,1-3.394,3.394h-18.1A3.394,3.394,0,0,1,457,1342.5v-13.914a3.4,3.4,0,0,1,.743-2.12Z"
          transform="translate(-457 -1321)"
          fill="#9295a5"
          fill-rule="evenodd"
        />
      </Svg>
    );
  }

  return (
    <View
      style={[
        {
          backgroundColor: theme.communication.sideListBackground,
          borderBottomColor: theme.communication.border,
        },
        styles.container,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={goBack}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={theme.text.primary}
            size={35}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.text.primary,
            }}
          />
        </TouchableOpacity>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={_.startCase(_.camelCase(channel?.channelName ?? 'unknown'))}
          source={channel?.avatar}
          title={imageTitle(
            _.startCase(_.camelCase(channel?.channelName ?? 'unknown')),
            1
          )}
          channelID={channel?.id}
          contentType={channel?.contentType}
        />
        <TouchableOpacity onPress={navigateToChannelDetailsScreen}>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={[
                styles.marginLeftStyles,
                { color: theme.text.primary, fontSize: 20, fontWeight: 600 },
              ]}
            >
              {isWeb()
                ? titleTruncate(formattedTitle, 45)
                : titleTruncate(formattedTitle, 22)}
            </Text>
            {channel?.accessType === 'PVT' && (
              <Icon
                type="material"
                name="lock"
                size={18}
                color={theme.text.primary}
                style={styles.iconstyle}
              />
            )}
          </View>
          {channel?.accessType === 'PVT' && (
            <Text
              style={[
                styles.subTitleTextStyle,
                {
                  color: theme.text.primary,
                  letterSpacing: 1.2,
                  fontSize: 10,
                },
              ]}
            >
              {channel?.members?.length} TEAM MEMBERS
            </Text>
          )}
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', width: 200 }}>
        {channel?.appId === 'ORDAPP01' && (
          <TouchableOpacity
            style={{
              marginLeft: 20,
            }}
            // @ts-ignore
            onMouseEnter={() => {
              setIconName('Order View');
              setIsHovered(true);
            }}
            onMouseLeave={() => {
              setIconName('');
              setIsHovered(false);
            }}
            onPress={navigateToOrders}
          >
            <OrderIcon />
            {isHovered && iconName === 'Order View' && (
              <Text
                style={{
                  position: 'absolute',
                  color:  theme.text.primary,
                  top: 40,
                  zIndex: 2,
                  fontSize: 10,
                  textAlign: 'center',
                  marginLeft: -15,
                  minWidth: 60,
                }}
              >
                {iconName}
              </Text>
            )}
          </TouchableOpacity>
        )}
        {channel?.appId === 'CLMAPP01' && (
          <TouchableOpacity
            // @ts-ignore
            onMouseEnter={() => {
              setIconName('Claim View');
              setIsHovered(true);
            }}
            onMouseLeave={() => {
              setIconName('');
              setIsHovered(false);
            }}
            style={{
              marginLeft: 20,
            }}
            onPress={navigateToClaims}
          >
            <OrderIcon />
            {isHovered && iconName === 'Claim View' && (
              <Text
                style={{
                  position: 'absolute',
                  color:  theme.text.primary,
                  top: 40,
                  zIndex: 2,
                  fontSize: 10,
                  textAlign: 'center',
                  marginLeft: -15,
                  minWidth: 60,
                }}
              >
                {iconName}
              </Text>
            )}
          </TouchableOpacity>
        )}
        <TouchableOpacity
          // @ts-ignore
          onMouseEnter={() => {
            setIconName('Add Team');
            setIsHovered(true);
          }}
          onMouseLeave={() => {
            setIconName('');
            setIsHovered(false);
          }}
          onPress={navigateToChannelDetailsScreen}
          style={{
            marginLeft: 20,
          }}
        >
          <Icon
            type="material-community"
            name="information-outline"
            size={30}
            color="#9295a5"
          />
          {isHovered && iconName === 'Add Team' && (
            <Text
              style={{
                position: 'absolute',
                color: theme.text.primary,
                top: 35,
                zIndex: 2,
                fontSize: 10,
                textAlign: 'center',
                marginLeft: -15,
                minWidth: 60,
              }}
            >
              {iconName}
            </Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={navigateToChannelDetailsScreen}>
          <TouchableOpacity
            // @ts-ignore
            onMouseEnter={() => {
              setIconName('TimeLine');
              setIsHovered(true);
            }}
            onMouseLeave={() => {
              setIconName('');
              setIsHovered(false);
            }}
            onPress={() => {}}
            style={{
              position: 'relative',
              marginLeft: 20,
            }}
          >
            <Icon
              type="entypo"
              name="back-in-time"
              size={30}
              color="#9295a5"
            />
            {isHovered && iconName === 'TimeLine' && (
              <Text
                style={{
                  position: 'absolute',
                  color:  theme.text.primary,
                  top: 35,
                  // right: 2,
                  zIndex: 2,
                  fontSize: 10,
                  textAlign: 'center',
                  marginLeft: -15,
                  minWidth: 60,
                }}
              >
                {iconName}
              </Text>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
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
  container: {
    // backgroundColor: 'rgb(32, 33, 42)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '8vh',
    position: 'fixed',
    top: '8px',
    zIndex: '999',
    width: '42vw',
    borderBottomWidth: '4px',
    borderStyle: 'solid',
  },
});

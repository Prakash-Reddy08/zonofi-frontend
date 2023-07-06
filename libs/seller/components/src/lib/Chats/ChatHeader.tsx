// @ts-nocheck
import React, { useState } from 'react';
import {
  Text,
  Pressable,
  View,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import { OrderIcon } from '../Icons';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import { imageTitle, isWeb, titleTruncate } from '@zonofi/shared';
import { AnalyticsService } from '@zonofi/seller-utilities';

export default (props) => {
  const {
    goBack = () => {},
    title,
    membersCount,
    accessType,
    avatar,
    navigateToChannelDetailsScreen,
    channelID,
    contentType,
    id,
    appId,
    isOrder,
    isClaim,
    openEvents,
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const [iconName, setIconName] = useState('');
  // Style definition
  const theme = useTheme();
  const navigation = useNavigation();
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const { h3 } = fontSize;

  const navigateTo = (screen, appId, id) => {
    navigation.reset({
      routes: [{ name: 'principal' }],
    });
    navigation.navigate('principal', {
      screen: screen,
      params: {
        appId: appId,
        id: id,
        // principal: true,
      },
    });
  };

  return (
    <View>
      {!isWeb() && <StatusBar backgroundColor="#020203" />}
      {isWeb() ? (
        <Pressable
          onPress={navigateToChannelDetailsScreen}
          style={{
            backgroundColor: '#20212a',
            height: 65,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 20,
            borderLeftColor: '#34353e',
            borderLeftWidth: 1,
            borderRightColor: '#34353e',
            borderRightWidth: 1,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomAvatar
              style={[styles.imageStyle]}
              userName={title}
              source={avatar}
              title={imageTitle(title, 1)}
              channelID={channelID}
              contentType={contentType}
            />
            <Pressable onPress={navigateToChannelDetailsScreen}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  style={[
                    fonts.regular,
                    h3,
                    styles.marginLeftStyles,
                    { color: colors.white, alignItems: 'center' },
                  ]}
                >
                  {isWeb()
                    ? titleTruncate(title, 45)
                    : titleTruncate(title, 22)}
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
          </View>
          <View style={{ flexDirection: 'row' }}>
            {isOrder ? (
              <TouchableOpacity
                onMouseEnter={() => {
                  setIconName('Order View');
                  setIsHovered(true);
                }}
                onMouseLeave={() => {
                  setIconName('');
                  setIsHovered(false);
                }}
                style={{
                  paddingRight: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -4,
                  width: 50,
                  position: 'relative',
                }}
                onPress={() => {
                  navigateTo('order', appId, id);
                  AnalyticsService.logEvent({
                    category: 'Orders',
                    action: 'orders_page',
                  });
                }}
              >
                <OrderIcon />
                {isHovered && iconName === 'Order View' && (
                  <Text
                    style={{
                      position: 'absolute',
                      color: 'white',
                      top: 40,
                      zIndex: 2,
                      fontSize: 10,
                      textAlign: 'center',
                      width: '110%',
                    }}
                  >
                    {iconName}
                  </Text>
                )}
              </TouchableOpacity>
            ) : null}
            {isClaim ? (
              <TouchableOpacity
                onMouseEnter={() => {
                  setIconName('Claim View');
                  setIsHovered(true);
                }}
                onMouseLeave={() => {
                  setIconName('');
                  setIsHovered(false);
                }}
                style={{
                  paddingRight: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -4,
                  width: 50,
                  position: 'relative',
                }}
                onPress={() => {
                  navigateTo('claims', appId, id);
                  AnalyticsService.logEvent({
                    category: 'Claims',
                    action: 'claims_page',
                  });
                }}
              >
                <OrderIcon />
                {isHovered && iconName === 'Claim View' && (
                  <Text
                    style={{
                      position: 'absolute',
                      color: 'white',
                      top: 40,
                      zIndex: 2,
                      fontSize: 10,
                      textAlign: 'center',
                      width: '110%',
                    }}
                  >
                    {iconName}
                  </Text>
                )}
              </TouchableOpacity>
            ) : null}
            <Pressable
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
                position: 'relative',
              }}
            >
              <Icon
                type="material-community"
                name="information-outline"
                size={30}
                color="#9295a5"
                style={{ marginRight: 18 }}
              />
              {isHovered && iconName === 'Add Team' && (
                <Text
                  style={{
                    position: 'absolute',
                    color: 'white',
                    top: 35,
                    zIndex: 2,
                    fontSize: 10,
                    textAlign: 'center',
                  }}
                >
                  {iconName}
                </Text>
              )}{' '}
            </Pressable>
            <Pressable onPress={navigateToChannelDetailsScreen}>
              <Pressable
                onMouseEnter={() => {
                  setIconName('TimeLine');
                  setIsHovered(true);
                }}
                onMouseLeave={() => {
                  setIconName('');
                  setIsHovered(false);
                }}
                onPress={openEvents}
                style={{
                  position: 'relative',
                }}
              >
                <Icon
                  type="entypo"
                  name="back-in-time"
                  size={30}
                  color="#9295a5"
                  style={{ marginRight: 18 }}
                />
                {isHovered && iconName === 'TimeLine' && (
                  <Text
                    style={{
                      position: 'absolute',
                      color: 'white',
                      top: 35,
                      // right: 2,
                      zIndex: 2,
                      fontSize: 10,
                      textAlign: 'center',
                    }}
                  >
                    {iconName}
                  </Text>
                )}
              </Pressable>
            </Pressable>
          </View>
        </Pressable>
      ) : (
        <Appbar.Header
          style={{
            backgroundColor: '#020203',
            height: 65,
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={colors.white}
              size={32}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </Pressable>
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={title}
            source={avatar}
            title={imageTitle(title, 1)}
            channelID={channelID}
            contentType={contentType}
          />
          <Pressable onPress={navigateToChannelDetailsScreen}>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  h3,
                  styles.marginLeftStyles,
                  { color: colors.white },
                ]}
              >
                {isWeb() ? titleTruncate(title, 45) : titleTruncate(title, 22)}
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

          <Appbar.Content title="" />

          <View style={{ flexDirection: 'row' }}>
            {isOrder ? (
              <TouchableOpacity
                style={{
                  marginRight: 30,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  linkTo(`/admin/channels/ordersappmobileview?id=${id}`);
                }}
              >
                <OrderIcon />
              </TouchableOpacity>
            ) : null}
            {isClaim ? (
              <TouchableOpacity
                style={{
                  marginRight: 30,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  linkTo(`/admin/channels/claimsappmobileview?id=${id}`);
                }}
              >
                <OrderIcon />
              </TouchableOpacity>
            ) : null}
            <Pressable onPress={navigateToChannelDetailsScreen}>
              <Icon
                type="material-community"
                name="information-outline"
                size={30}
                color="#9295a5"
                style={{ marginRight: 18 }}
              />
            </Pressable>
          </View>
        </Appbar.Header>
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
});

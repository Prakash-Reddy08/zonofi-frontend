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
import { CustomAvatar } from '../../lib';
import { imageTitle, isWeb, titleTruncate } from '@zonofi/shared';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg';
import _ from 'lodash';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export default (props) => {
  const {
    title,
    membersCount,
    goBack = () => {},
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

  // Style definition
  const theme = useTheme();
  const { colors, fonts } = theme;
  const linkTo = useLinkTo();
  const navigation = useNavigation();

  // const navigateTo = (screen, appId, id) => {
  //   navigation.reset({
  //     routes: [{ name: 'principal' }],
  //   });
  //   navigation.navigate('principal', {
  //     screen: screen,
  //     params: {
  //       appId: appId,
  //       id: id,
  //       // principal: true,
  //     },
  //   });
  // };

  //TO-DO
  //This is temporary
  const formattedTitle = _.startCase(_.camelCase(title));

  function OrderIcon({ color = '#a1a3b4', width = 21.243, height = 22.979 }) {
    return (
      <Svg
        xmlns="http://www.w3.org/2000/svg"
        width="24.891"
        height="24.891"
        viewBox="0 0 24.891 24.891"
      >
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
    <View style={{ marginTop: 12 }}>
      {<StatusBar backgroundColor="#020203" />}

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
            //@ts-ignore
            color={colors.white}
            size={35}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}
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

                styles.marginLeftStyles,
                //@ts-ignore
                { color: colors.white, fontSize: 20 },
              ]}
            >
              {isWeb()
                ? titleTruncate(formattedTitle, 45)
                : titleTruncate(formattedTitle, 22)}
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
                fonts.medium,
                styles.subTitleTextStyle,
                {
                  color: '#9295a5',
                  letterSpacing: 1.2,
                  fontSize: 10,
                },
              ]}
            >
              {membersCount?.count ? membersCount?.count : membersCount } TEAM MEMBERS 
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
                navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
                  screen: SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
                  params: {},
                });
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
                navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
                  screen: SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN,
                  params: {},
                });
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

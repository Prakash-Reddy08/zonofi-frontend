import React, { useContext, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {
  getLoginTime,
  getSelectedPrincipal,
  getUserData,
  useAppSelector,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import { Avatar, ThemeContext, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { handleResize } from '../helpers';
import moment from 'moment';

const Info = ({ icon = <View />, text = '', fontStyle = {} }) => (
  <View style={[styles.flexRow, styles.alignCenter, { marginVertical: 2 }]}>
    <Text style={fontStyle}>
      {icon}
      {text}
    </Text>
  </View>
);

export const CustomerInfoCard: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const navigate = useNavigate();
  const fontSize = useMemo(() => handleResize(), [window.innerWidth]);
  const lastLoginTime = moment(useAppSelector(getLoginTime));
  const [fetchUser, userDetails] = useLazyGetUserQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  let formattedDatetime;

  if (moment().isSame(moment(lastLoginTime), 'day')) {
    formattedDatetime = 'Today, ' + moment(lastLoginTime).format('hh:mm A');
  } else {
    formattedDatetime = moment(lastLoginTime).format('DD MMM YY, hh:mm A');
  }

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
    });
  },[])

  
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.zonoWhite.color,
        },
      ]}
    >
      <View
        style={[
          styles.flexRow,
          styles.alignCenter,
          { paddingHorizontal: 16, paddingTop: 10 },
        ]}
      >
        {userData?.profilePic ? (
          <Image
            source={{ uri: userData?.profilePic }}
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
        ) : (
          <Avatar
            title={userData?.firstName ? userData.firstName : 'N/A'}
            size={60}
          />
        )}
        <View style={[{ paddingLeft: 20 }]}>
          <Info
            icon={
              <Icon
                name="account"
                type="material-community"
                size={fontSize?.md}
                color={colors.gray.primary}
                style={{ marginRight: 4 }}
              />
            }
            text={
              userDetails?.data?.firstName ? _.startCase(_.camelCase(userDetails?.data?.firstName)) :
              userData?.firstName
                ? _.startCase(_.camelCase(userData.firstName))
                : 'N/A'
            }
            fontStyle={{
              ...theme.fontConfig.semiBold,
              fontSize: fontSize?.lg,
              color: theme.text.primary,
            }}
          />
          <Info
            icon={
              <Icon
                name="phone"
                type="entypo"
                size={fontSize?.md}
                color={colors.gray.primary}
                style={{ marginRight: 4 }}
              />
            }
            text={`+91 ${userData?.mobile?.slice(3) ?? ''}`}
            fontStyle={{
              ...theme.fontConfig.regular,
              fontSize: fontSize?.sm,
              color: colors.gray.primary,
            }}
          />
          <Info
            icon={
              <Icon
                name="mail"
                type="entypo"
                size={fontSize?.md}
                color={colors.gray.primary}
                style={{ marginRight: 4 }}
              />
            }
            text={userData?.email ? userData.email : 'N/A'}
            fontStyle={{
              ...theme.fontConfig.regular,
              fontSize: fontSize?.sm,
              color: colors.gray.primary,
            }}
          />
        </View>
      </View>
      <View
        style={[
          styles.flexRow,
          styles.justifyBetween,
          styles.alignCenter,
          styles.padHorizontal10,
          {
            backgroundColor: colors.chineseWhite.opacity40,
            alignContent: 'flex-end',
          },
        ]}
      >
        <Text
          style={{
            ...theme.fontConfig.regular,
            fontSize: fontSize?.xs,
            color: theme.text.primary,
          }}
        >
          {`Last login : ${formattedDatetime}`}
        </Text>
        <TouchableOpacity
          onPress={() => navigate('/admin/myAccount/firmDetails')}
        >
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: fontSize?.xs,
              color: colors.steelBlue.color,
            }}
          >
            My Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  alignCenter: {
    alignItems: 'center',
  },
  width100Percent: {
    width: '100%',
  },
  card: {
    width: '32%',
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    borderColor: '#C9CCD680',
    borderWidth: 1,
    borderRadius: 8,
  },
  padHorizontal10: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});

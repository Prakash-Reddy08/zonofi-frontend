import React, { useContext, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import {
  getLoginTime,
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetDocumentsQuery,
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
  const workspaceId = useAppSelector(getWorkspace).id;
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  let formattedDatetime;

  useEffect(() => {
    getProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: workspaceId,
      workspaceId: workspaceId,
      documentType: 'customer',
    });
  }, []);
  if (moment().isSame(moment(lastLoginTime), 'day')) {
    formattedDatetime = 'Today, ' + moment(lastLoginTime).format('hh:mm A');
  } else {
    formattedDatetime = moment(lastLoginTime).format('DD MMM YYYY, hh:mm A');
  }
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
        style={{
          width: 8,
          height: '100%',
          backgroundColor: colors.zonoDigitalBlue.color,
          borderTopLeftRadius: 8,
          borderBottomLeftRadius: 8,
        }}
      ></View>
      <View
        style={[
          styles.flexRow,
          { paddingHorizontal: 16, paddingTop: 16, alignItems: 'flex-start' },
        ]}
      >
        {!_.isEmpty(profileResponse?.data) ? (
          <Image
            source={{ uri: profileResponse?.data[0]?.url }}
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
            text={
              userData?.firstName
                ? _.startCase(_.camelCase(userData.firstName))
                : 'N/A'
            }
            fontStyle={{
              ...theme.fontConfig.regular,
              fontSize: fontSize?.md,
              color: theme.text.primary,
            }}
          />
          <Info
            text={`+91 ${userData?.mobile?.slice(3) ?? ''}`}
            fontStyle={{
              ...theme.fontConfig.regular,
              fontSize: fontSize?.sm,
              color: colors.gray.primary,
              paddingBottom: 5,
            }}
          />
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: fontSize?.xs,
              color: colors.slateGray.color,
            }}
          >
            {`Last login : ${formattedDatetime}`}
          </Text>
        </View>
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
    flexDirection: 'row',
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

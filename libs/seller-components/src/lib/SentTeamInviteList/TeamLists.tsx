import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import CustomAvatar from '../CustomAvatar';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { imageTitle } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';

const TeamLists = ({ item }) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  let userName = item?.name ?? 'unknown';
  let mobile = item?.mobile ?? '999999999';
  let profilePic = item?.profilePic ?? '';
  let status = item.inviteStatus !== 'A' ? 'Invite Pending' : null;
  return (
    <View>
      <TouchableOpacity
        activeOpacity={1}
        style={[styles.container, { backgroundColor: colors.bgColor1 }]}
      >
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={userName}
          source={profilePic}
          title={imageTitle(userName)}
        />
        <View style={styles.margin13}>
          <Text style={[fontSize.p2, fonts.semiBold, { color: colors.white }]}>
            {userName}
          </Text>
          <Text style={[styles.font12, fonts.regular, { color: colors.white }]}>
            +91 {mobile}
          </Text>
        </View>
        <View style={styles.statusView}>
          <Text
            style={[fonts.regular, fontSize.p1, { color: 'red', width: 80 }]}
          >
            {status}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: '12rem',
  },
  imageStyle: {
    width: '50rem',
    height: '50rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4rem',
    marginLeft: '20rem',
  },
  margin13: {
    marginLeft: '13rem',
    justifyContent: 'center',
  },
  font12: {
    fontSize: '12rem',
  },
  statusView: {
    position: 'absolute',
    right: '0rem',
    alignSelf: 'center',
  },
});

export default TeamLists;

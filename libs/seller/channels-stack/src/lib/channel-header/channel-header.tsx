import React from 'react';
import {
  TouchableOpacity,
  View,
  StatusBar,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Avatar, fontConfig, imageTitle } from '@zonofi/shared';
import _ from 'lodash';
import { colors } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
export const ChannelHeader = (props: any) => {
  const navigation = useNavigation();
  const { user } = props;
  const userName = user ?? 'Unknown';
  const theme = useTheme();
  // const { colors } = theme;
  let title = imageTitle(userName);
  const workspace = useAppSelector(getWorkspace);

  return (
    <View style={{ marginTop: 10 }}>
      <StatusBar
        backgroundColor="#020203"
        //@ts-ignore
        barStyle="#020203"
      />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <TouchableOpacity
          onPress={() => {
            // navigation.navigate('Drawer', {screen: ''});
            //@ts-ignore
            navigation.openDrawer();
          }}
        >
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={_.startCase(_.camelCase(userName))}
          titleStyle={[
            {
              color: colors.platinum.color,
              fontSize: 24,
              letterSpacing: 1.4,
              ...fontConfig.default.condensedRegular,
            },
          ]}
        />
        {/* <View style={[styles.chatBox, {backgroundColor: colors.bgColor1}]}>
          <Icon name="chat-bubble" color={colors.textColor1} />
          <Text
            style={[
              theme.fonts.medium,
              {
                fontSize: 10,
                letterSpacing: 1.5,
                color: colors.textColor1,
              },
            ]}>
            {' '}
            NEW CHAT
          </Text>
        </View> */}
        {/* <View style={[styles.searchIconView]}>
          <Icon
            name="search"
            color={colors.textColor1}
            size={24}
            iconStyle={{alignItems: 'center', justifyContent: 'center'}}
          />
        </View> */}
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 15,
    marginRight: -5,
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
});

export default ChannelHeader
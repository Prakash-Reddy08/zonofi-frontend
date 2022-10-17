import React from 'react';
import { TouchableOpacity, View, StatusBar, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

import CustomAvatar from '../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
const WorkspaceHeader = (props) => {
  const navigation = useNavigation();
  const { user } = props;
  let userName = user ?? 'Unknown';
  const theme = useTheme();
  const { colors } = theme;
  return (
    <View>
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
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={userName}
            source={''}
            title={imageTitle(userName)}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={userName}
          titleStyle={[
            theme.fonts.regular,
            //@ts-ignore
            theme.fontSize.h1,
            //@ts-ignore
            { color: colors.textColor1 },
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
export default WorkspaceHeader;

import { Channel } from '@zonofi/seller-rtk-store';
import { ThemeContext, imageTitle, isWeb, titleTruncate } from '@zonofi/shared';
import React, { useContext } from 'react';

import { View, Text, Platform, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { CustomAvatar } from '../../lib';

/* eslint-disable-next-line */
export interface ForwardChatChannelItemProps {
  onChannelPress: (channel: Channel) => void;
  selectedChannels: any;
  channel: Channel;
}

export const ForwardChatChannelItem: React.FC<ForwardChatChannelItemProps> = ({
  onChannelPress,
  selectedChannels,
  channel,
}) => {
  const themeOld = useTheme();
  const  { fonts , colors} = themeOld;

  const currentTheme = useContext(ThemeContext);
  const { theme} = currentTheme


  const [isOpenModal, setIsOpenModal] = React.useState(false);
  let channelName = channel?.channelName;
  let title = imageTitle(channelName, 1);
  //@ts-ignore
  // let titleFontstyle = fontSize.h4;
  //@ts-ignore

  // let fontSize = isWeb() ? fontSize.p0 : fontSize.p1;
  let unreadMessageCountFontStyle = channel?.unreadMessageCount
    ? //@ts-ignore

    fonts.bold
    : fonts.regular;
  let unreadMessageCountFontColor = channel?.unreadMessageCount
    ? //@ts-ignore

      colors.white
    : '#9295a5';

  const isSelected = selectedChannels.get(channel.id);

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <CustomAvatar
            style={styles.imageStyle}
            userName={channelName}
            title={title}
            source={''}
            //@ts-ignore
            titleStyle={[ fonts.semiBold]}
          />
          <Text
            style={[
              unreadMessageCountFontStyle,

              {
                color: unreadMessageCountFontColor,
                alignItems: 'center',
                textTransform: 'capitalize',
                fontSize: 15,
                marginLeft: 5,
              },
            ]}
          >
            {isWeb()
              ? titleTruncate(channelName, 32)
              : titleTruncate(channelName, 43)}
          </Text>
        </View>

        <View>
          <TouchableOpacity
            style={styles.container}
            onPress={() => {
              onChannelPress(channel);
            }}
          >
            <View
              style={[
                styles.radioIconStyle,
                isSelected
                  ? { backgroundColor: '#00c17f' }
                  : { borderWidth: 1.5,  backgroundColor: theme.communication.foreground, borderColor: '#34353e' },
              ]}
            >
              {
                <Icon
                  type="octicon"
                  name="check"
                  style={[
                    styles.ionIconStyle,
                    isSelected ? { color: '#fff' } : { color: '#4a4c57' },
                  ]}
                />
              }
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    // paddingHorizontal: '22rem',
    paddingTop: '5rem',
    paddingBottom: '5rem',
    marginTop: '3rem',
    alignItems: 'center',
  },
  itemStyle: {
    paddingVertical: '9rem',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: '32rem',
    height: '32rem',
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '15rem',
    marginRight: Platform.select({
      web: '5rem',
      android: '10rem',
    }),
  },
  unreadmsgCountView: {
    width: '22rem',
    height: '22rem',
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginLeft: '12rem',
    alignSelf: 'center',
  },
  radioIconStyle: {
    height: '36rem',
    width: '36rem',
    borderRadius: '18rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    backgroundColor: '#34353e',
  },
  ionIconStyle: {
    color: '#fff',
    fontSize: '22rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

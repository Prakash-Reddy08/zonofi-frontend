import React, { useState } from 'react';
import { Text, View, TouchableOpacity, Platform } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { Octicons } from '@expo/vector-icons';
import CustomAvatar from '../../Common/Components/CustomAvatar';
import { imageTitle } from '../../Common/Utils/image';
import { isWeb } from '../../Common/Utils/config';
import { titleTruncate } from '../../Common/Utils/titleTruncate';


const ChannelItem = (props) => {
  const theme = useTheme();
  const {
    channel,
    onChannelPress,
    handleLeaveChannel,
    selectedChannels
  } = props;
  const [isOpenModal, setIsOpenModal] = useState(false);
  let channelName = channel?.channelName;
  let title = imageTitle(channelName, 1);
  let titleFontstyle = theme.fontSize.h4;
  let fontSize = isWeb() ? theme.fontSize.p0 : theme.fontSize.p1;
  let unreadMessageCountFontStyle = channel?.unreadMessageCount
    ? theme.fonts.bold
    : theme.fonts.regular;
  let unreadMessageCountFontColor = channel?.unreadMessageCount
    ? theme.colors.white
    : '#9295a5';

  const leaveChannel = () => {
    handleLeaveChannel(channel);
    setIsOpenModal(false);
  };

  const isSelected = selectedChannels.get(channel.id)

  return (
    <View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center'
          }} >
          <CustomAvatar
            style={styles.imageStyle}
            userName={channelName}
            title={title}
            source={''}
            titleStyle={[titleFontstyle, theme.fonts.semiBold]}
          />
          <Text
            style={[
              unreadMessageCountFontStyle,


              {
                color: unreadMessageCountFontColor,
                alignItems: 'center',
                textTransform: 'capitalize',
                fontSize: 15,
                marginLeft: 5
              },
            ]}>
            {isWeb()
              ? titleTruncate(channelName, 32)
              : titleTruncate(channelName, 43)}
          </Text>
        </View>


        <View>
          <TouchableOpacity
            style={styles.container}
            onPress={() => {
              onChannelPress(channel)
            }}>
            <View
              style={[
                styles.radioIconStyle,
                isSelected
                  ? { backgroundColor: '#00c17f' }
                  : { borderWidth: 1.5, borderColor: '#34353e' },]}>
              {
                <Octicons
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

  }, ionIconStyle: {
    color: '#fff',
    fontSize: '22rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChannelItem;

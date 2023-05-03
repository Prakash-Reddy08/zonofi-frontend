import TouchableOpacityWithLink from '../TouchableOpacityWithLink';
import React from 'react';
import { Text, View, Platform } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

// removed seller store

// import { channelsOperations } from '@zonofi/seller-store';
import ChannelItem from './ChannelItem';
import CustomAvatar from '../CustomAvatar';
import { isWeb, titleTruncate } from '@zonofi/seller-helpers';
import _orderBy from 'lodash/orderBy';
import moment from 'moment';

const ChannelListItem = (props) => {
  const theme = useTheme();
  const { item, onChannelPress, selectedChannelId } = props;
  //@ts-ignore
  let fontSize = isWeb() ? theme.fontSize.p0 : theme.fontSize.p1;

  const renderItem = (item) => {
    // let channels = item?.channels
    //   ? //@ts-ignore
    //     channelsOperations.getChannelsById(item?.channels)
    //   : [];
    // let orderedChannels = _orderBy(
    //   channels,
    //   [
    //     (channel) => {
    //       return channel?.unreadMessageCount || 0;
    //     },
    //     (channel) => {
    //       return channel?.latestMessageTime || 0;
    //     },
    //     (channel) => {
    //       return channel?.updatedDate ? moment(channel.updatedDate) : '';
    //     },
    //   ],
    //   ['desc', 'desc', 'desc']
    // );
    return (
      <View>
        {/* {orderedChannels.map((channel, index) => {
          let unreadMessageCountFontStyle = channel?.unreadMessageCount
            ? //@ts-ignore
              theme.fonts.bold
            : theme.fonts.regular;
          let unreadMessageCountFontColor = channel?.unreadMessageCount
            ? //@ts-ignore
              theme.colors.white
            : '#9295a5';
          let isSelectedChannelId =
            selectedChannelId === channel?.id ? true : false;

          return (
            <View>
              //@ts-ignore
              <TouchableOpacityWithLink
                containerStyle={[styles.container]}
                isSelectedChannelId={isSelectedChannelId}
                onPress={() => {
                  if (channel) {
                    onChannelPress(channel);
                    // linkTo(`/admin/reports`);
                    // navigation.navigate()
                  }
                }}
                to={undefined}
                action={undefined}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CustomAvatar
                    style={styles.imageStyle}
                    source={''}
                    //@ts-ignore
                    titleStyle={[
                      //@ts-ignore

                      theme.fontSize.h4,
                      //@ts-ignore

                      theme.fonts.semiBold,
                      styles.title,
                    ]}
                  />
                  <Text
                    style={[
                      unreadMessageCountFontStyle,
                      fontSize,
                      {
                        color: unreadMessageCountFontColor,
                        alignItems: 'center',
                      },
                    ]}
                  >
                    {isWeb()
                      ? titleTruncate(channel?.channelName, 32)
                      : titleTruncate(channel?.channelName, 43)}
                  </Text>
                </View>
              </TouchableOpacityWithLink>
              {channel?.unreadMessageCount &&
              channel?.unreadMessageCount !== '0' ? (
                <View style={styles.unreadmsgCountView}>
                  <Text
                    style={[
                      //@ts-ignore

                      theme.fonts.semiBold,
                      //@ts-ignore

                      theme.fontSize.p0,
                      {
                        //@ts-ignore

                        color: theme.colors.white,
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                    ]}
                  >
                    {channel.unreadMessageCount}
                  </Text>
                </View>
              ) : null}
            </View>
          );
        })} */}
      </View>
    );
  };
  return (
    <View>
      <ChannelItem principalItem={item} linkedWorkspace={true} />
      {renderItem(item)}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingLeft: Platform.select({
      web: '40rem',
      android: '50rem',
    }),
    alignItems: 'center',
    paddingVertical: '6rem',
  },
  imageStyle: {
    width: '22rem',
    height: '22rem',
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginRight: Platform.select({
      web: '3rem',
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
    position: 'absolute',
    right: '20rem',
    top: '6rem',
  },
});

export default ChannelListItem;

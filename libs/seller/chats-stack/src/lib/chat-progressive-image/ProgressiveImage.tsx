import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, Pressable, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getChannelById,
  getMediaItemById,
  getMessageById,
  updateMediaItem,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { useTheme } from 'react-native-paper';
import { FastImage } from '@zonofi/shared';
import {
  getDownloadUrlAndHeaders,
  getSignedUrl,
} from '@zonofi/seller-utilities';
import _ from 'lodash';

export const ProgressiveImage = (props) => {
  const { containerStyle, imageStyle, mediaID, messageId } = props;
  const media = getMediaItemById(mediaID);
  const messageData = getMessageById(messageId);
  const mediaItem = messageData?.media?.find((x) => x?._id === mediaID);

  const channel = getChannelById(messageData?.cId);
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const [uri, setUri] = useState('');
  const [headers, setHeaders] = useState({});
  async function checkInFileStorageAndDownload() {
    await getDownloadUrlAndHeaders(
      mediaItem,
      messageData?.cId,
      messageData._id,
      onSuccess,
      onError
    );
  }
  const downloadMedia = async () => {
    if (mediaItem?.path) {
      setUri(mediaItem?.path);
    } else {
      if (_.isUndefined(media?.content)) {
        const response = await getSignedUrl(
          mediaItem,
          channel.parentChannelId ? channel.parentChannelId : messageData.cId,
          messageData._id
        );
        if (response) {
          const updateData = { ...messageData };
          const mediaData = updateData?.media.map((x) => {
            if (x._id === mediaID) {
              return { ...x, sSts: 'D' };
            }
          });
          updateData.media = mediaData;
          dispatch(
            updateMessages({
              messages: [updateData],
              channelID: updateData.cId,
            })
          );
          setUri(response);
        }

        if (mediaItem?.sSts === 'U') {
          // const response11 = await DownloadFromS3(response);
          //checkInFileStorageAndDownload();
        }
      }
    }
  };

  // const uploadFailedMedia = () => {
  //   if (mediaItem.messageID) {
  //     // const message = messagesOperations.getQueueMessagesById([
  //     //   mediaItem.messageID,
  //     // ]);
  //     // console.log('msg in upload failed', message);
  //     // processMessagesToPubnub([message]);
  //   }
  // };

  useEffect(() => {
    downloadMedia();
  }, [mediaItem?.sSts, mediaID]);

  const onSuccess = (data) => {
    console.log('data in PImage', data);
    if (data.uri) {
      setUri(data.uri);
      setHeaders(data.headers);
    }

    dispatch(
      updateMediaItem({
        id: mediaItem?._id,
        content: data.uri,
      })
    );
  };

  const onError = () => {
    // dispatch(
    //   //@ts-ignore
    //   mediaOperations.updateMediaItem({
    //     mediaID: mediaItem?.mediaID,
    //     isLoading: false,
    //     storageStatus: 'DF',
    //   })
    // );
  };

  // console.log('PI Props', mediaItem.mediaID);
  const FastImageContainer = props.pinchable ? Image : FastImage;
  return (
    <View style={[styles.container, containerStyle]}>
      <View>
        <FastImageContainer
          style={[imageStyle]}
          resizeMode={'cover'}
          key={new Date().getTime()}
          source={{
            uri: uri,
            headers: headers,
          }}
          //@ts-ignore
          tempHeaders={mediaItem?.tempHeaders}
          onError={(e) => console.log('error in loading image', e)}
        />
        {mediaItem?.sSts === 'P' && (
          <View
            style={[
              imageStyle,
              {
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#21222b',
                position: 'absolute',
                borderWidth: 1,
                borderColor: '#9295a5',
              },
            ]}
          >
            <ActivityIndicator size={50} color="#00ac47" />
          </View>
        )}
        {['UF'].includes(mediaItem?.sSts) && (
          <View
            style={[
              imageStyle,
              {
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                position: 'absolute',
              },
            ]}
          >
            <Pressable
              // onPress={uploadFailedMedia}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                // backgroundColor: '#21222b',
              }}
            >
              <Icon type="antdesign" name="upload" size={25} color="#9295a5" />
              <Text
                //@ts-ignore
                style={[fonts.regular, fontSize.p2, { color: colors.white }]}
              >
                Upload failed
              </Text>
            </Pressable>
          </View>
        )}
        {['DF'].includes(mediaItem?.sSts) && (
          <View
            style={[
              imageStyle,
              {
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#21222b',
                position: 'absolute',
              },
            ]}
          >
            <Pressable
              onPress={downloadMedia}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            >
              <Icon
                type="antdesign"
                name="download"
                size={25}
                color="#9295a5"
              />
              <Text
                //@ts-ignore
                style={[fonts.regular, fontSize.p2, { color: colors.white }]}
              >
                Download Failed
              </Text>
            </Pressable>
          </View>
        )}
        {mediaItem?.sSts === 'N' && (
          <View
            style={[
              imageStyle,
              {
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#21222b',
                position: 'absolute',
              },
            ]}
          >
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Icon type="material" name="report" size={24} color="#9295a5" />
              <Text
                //@ts-ignore
                style={[fonts.regular, fontSize.p2, { color: colors.white }]}
              >
                No image found
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  loadingIcon: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageActive: {
    flex: 1,
    resizeMode: 'contain',
  },
  image: {
    width: '280rem',
    height: '250rem',
    borderRadius: '13rem',
    margin: '3rem',
    backgroundColor: '#F5FCFF',
  },
  retry: {
    fontSize: '16rem',
    fontFamily: 'FiraSans-Bold',
    color: '#fff',
    textAlign: 'center',
  },
  circle: {
    fontSize: '24rem',
    color: '#fff',
  },
  container: {
    padding: '2.4rem',
  },
  opacity: {
    flexDirection: 'row',
    backgroundColor: '#00000050',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
});

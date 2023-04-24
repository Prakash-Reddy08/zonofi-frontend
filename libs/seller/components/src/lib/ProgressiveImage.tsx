import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, Pressable, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';

// removed seller store

// import { dispatch, mediaOperations } from '@zonofi/seller-store';
import { isWeb, mediaService, FastImage } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';

const ProgressiveImage = (props) => {
  const { containerStyle, imageStyle, mediaID } = props;
  //@ts-ignore
  const mediaItem = mediaOperations.getMediaItemById(mediaID);
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const [uri, setUri] = useState('');
  const [headers, setHeaders] = useState({});

  const downloadMedia = () => {
    if (mediaItem?.localPath) {
      setUri(mediaItem?.localPath);
    } else {
      // async function checkInFileStorageAndDownload() {
      //   mediaService.getDownloadUrlAndHeaders(mediaItem, onSuccess, onError);
      // }

      // if (isWeb() && mediaItem) {
      //   mediaService.downloadMediaWeb(mediaItem, onSuccessWeb, onError);
      // }

      // if (!isWeb()) {
      //   checkInFileStorageAndDownload();
      // }
    }
  };

  const uploadFailedMedia = () => {
    if (mediaItem.messageID) {
      // const message = messagesOperations.getQueueMessagesById([
      //   mediaItem.messageID,
      // ]);
      // console.log('msg in upload failed', message);
      // processMessagesToPubnub([message]);
    }
  };

  useEffect(() => {
    downloadMedia();
  }, [mediaItem?.localPath, mediaID]);

  // const onSuccess = (data) => {
  //   console.log('data in PImage', data);
  //   if (data.uri) {
  //     setUri(data.uri);
  //     setHeaders(data.headers);
  //   }

  //   dispatch(
  //     mediaOperations.updateMediaItem({
  //       mediaID: mediaItem?.mediaID,
  //       isLoading: false,
  //       storageStatus: 'D',
  //       contentUrl: mediaItem?.contentUrl,
  //       localPath: data.uri ? data.uri : uri,
  //       //@ts-ignore
  //       tempHeaders: data.headers,
  //     })
  //   );
  // };

  // const onSuccessWeb = (url) => {
  //   if (url) {
  //     setUri(url);
  //   }
  //   console.log('on success', url, mediaItem);
  //   dispatch(
  //     //@ts-ignore
  //     mediaOperations.updateMediaItem({
  //       mediaID: mediaItem?.mediaID,
  //       isLoading: false,
  //       storageStatus: 'D',
  //       contentUrl: mediaItem?.contentUrl,
  //       localPath: url ? url : '',
  //     })
  //   );
  // };

  // const onError = () => {
  //   dispatch(
  //     //@ts-ignore
  //     mediaOperations.updateMediaItem({
  //       mediaID: mediaItem?.mediaID,
  //       isLoading: false,
  //       storageStatus: 'DF',
  //     })
  //   );
  // };

  // console.log('PI Props', mediaItem.mediaID);
  const FastImageContainer = props.pinchable ? Image : FastImage;
  return (
    <View style={[styles.container, containerStyle]}>
      <View>
        <FastImageContainer
          style={[imageStyle]}
          resizeMode={imageStyle.resizeMode || 'cover'}
          key={new Date().getTime()}
          source={{
            uri: uri,
            headers: headers,
          }}
          //@ts-ignore
          tempHeaders={mediaItem?.tempHeaders}
          onError={(e) => console.log('error in loading image', e)}
        />
        {mediaItem?.storageStatus === 'P' && (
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
        {['UF'].includes(mediaItem?.storageStatus) && (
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
              onPress={uploadFailedMedia}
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
        {['DF'].includes(mediaItem?.storageStatus) && (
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
        {mediaItem?.storageStatus === 'N' && (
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

export default ProgressiveImage;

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

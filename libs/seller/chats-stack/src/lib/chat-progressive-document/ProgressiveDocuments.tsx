import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import {
  isWeb,
  // mediaService,
} from '@zonofi/shared';

import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getMediaItemById } from '@zonofi/seller-rtk-store';

export const convertBytesToSize = (bytes) => {
  let size = '';
  if (bytes < 1024) {
    size = bytes + ' Bytes';
  } else if (bytes < 1048576) {
    size = (bytes / 1024).toFixed(3) + ' KB';
  } else if (bytes < 1073741824) {
    size = (bytes / 1048576).toFixed(2) + ' MB';
  } else {
    size = (bytes / 1073741824).toFixed(3) + ' GB';
  }
  return size;
};

export const ProgressiveDocuments = (props) => {
  const { currentMessage } = props;

  const [pdfUrl, setPdfUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const data = currentMessage?.data;
  const media = data?.items[0];
  const orderTitle = media?.contentUrl?.substring(
    media.contentUrl.lastIndexOf('/') + 1,
    media.contentUrl.lastIndexOf('.')
  );
  const mediaItem = getMediaItemById(media);

  const channelTitle = mediaItem?.contentUrl;
  const onSuccess = (url) => {
    console.log('onSuccessurl', url);
    setPdfUrl(url);
  };
  const title = mediaItem ? channelTitle : orderTitle;
  console.log('mediaItem', mediaItem);

  const onError = () => {};
  //TO-DO
  // {
  //   mediaItem
  //     ? mediaService.downloadMediaWeb(mediaItem, onSuccess, onError)
  //     : mediaService.getDocumentUrl(media, onSuccess, onError);
  // }
  const contentType = mediaItem?.mimeType === 'application/pdf' && 'pdf';
  const downloadAndOpenApps = async () => {
    //TO-DO
    // const response = await DocumentDownloader.downloadAndOpenDocuments(
    //   pdfUrl,
    //   `${mediaItem.messageID}.${contentType}`,
    //   mediaItem.mimeType
    // );
    // console.log('response', response);
    // if (response) {
    //   setIsLoading(false);
    // }
  };
  // console.log(
  //   'isLoading',
  //   isLoading,
  //   mediaItem?.size,
  //   convertBytesToSize(mediaItem?.size)
  // );
  return isWeb() ? (
    <View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'rgb(33, 34, 43)',
          borderRadius: 6,
          //@ts-ignore
          border: '2px rgba(162, 167, 172, 0.11) solid',
          paddingVertical: 10,
          paddingHorizontal: 10,
          width: 400,
          marginTop: 5,
          marginLeft: '0.26rem',
        }}
      >
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          <Icon
            type="antdesign"
            name="pdffile1"
            size={25}
            color="#c82031"
            style={{ marginRight: 5 }}
          />
          <Text
            style={{
              fontFamily: 'regular',
              color: 'white',
              textAlign: 'left',
              fontSize: 12,
            }}
          >
            {title}
            {
              //@ts-ignore
              mediaItem?.size ? ` (${convertBytesToSize(mediaItem?.size)})` : ''
            }
          </Text>
        </View>
        {/* <Icon type='antdesign' name="download" size={20} color="#a1a3b4" /> */}
      </View>
    </View>
  ) : (
    <TouchableOpacity
      onPress={() => {
        setIsLoading(true);
        downloadAndOpenApps();
      }}
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgb(33, 34, 43)',
        borderRadius: 6,
        //@ts-ignore
        border: '2px rgba(162, 167, 172, 0.11) solid',
        paddingVertical: 10,
        paddingHorizontal: 8,
        width: 260,
        marginTop: 5,
        marginLeft: '2%',
      }}
    >
      <View
        style={{
          flexWrap: 'wrap',
          flex: 0.7,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
          }}
        >
          <Icon
            type="antdesign"
            name="pdffile1"
            size={30}
            color="#c82031"
            style={{ marginRight: 2 }}
          />
          <Text
            numberOfLines={2}
            style={{
              fontFamily: 'regular',
              color: 'white',
              textAlign: 'center',
              fontSize: 12,
            }}
          >
            {`${title} ${
              //@ts-ignore
              mediaItem?.size ? ` (${convertBytesToSize(mediaItem?.size)})` : ''
            }`}
          </Text>
        </View>
      </View>
      <View
        style={{
          flex: 0.3,
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
        }}
      >
        {isLoading ? (
          <ActivityIndicator
            size="small"
            color="#2a9ed4"
            style={styles.loadingStyle}
          />
        ) : (
          <Icon type="antdesign" name="download" size={20} color="#a1a3b4" />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  editIcon: {
    marginRight: '10rem',
  },
  loadingStyle: {
    marginLeft: '9rem',
    marginRight: '6rem',
  },
});

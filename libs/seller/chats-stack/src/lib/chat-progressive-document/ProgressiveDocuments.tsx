import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getSignedUrl } from '@zonofi/seller-utilities';
import { ThemeContext, isWeb, shareFile } from '@zonofi/shared';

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
  const { currentMessage, channelItem } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(false);

  const media = currentMessage?.media
    ? (currentMessage?.media[0] as Media)
    : null;
  const orderTitle = media?.cUrl?.substring(
    media.cUrl.lastIndexOf('/') + 1,
    media.cUrl.lastIndexOf('.')
  );

  const channelTitle = media?.cUrl;

  const title = media ? channelTitle : orderTitle;

  const setLoadingFalse = (state: boolean) => {
    setIsLoading(state);
  };

  const downloadFile = async () => {
    // const message = getMessageById(messageID);
    // const mediaItem = message.media.find((x) => x._id === mediaID);
    const media = currentMessage?.media[0] as Media;
    const fileUrl = await getSignedUrl(
      media,
      channelItem?.id,
      currentMessage._id
    );
    if (fileUrl && isWeb()) {
      await Linking.openURL(fileUrl);
      setLoadingFalse(false);
    } else {
      shareFile(
        media.name,
        fileUrl,
        '',
        setLoadingFalse,
        true,
        media.mime,
        true
      );
    }
  };

  return (
    media && (
      <TouchableOpacity
        onPress={() => {
          setIsLoading(true);
          downloadFile();
        }}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          // backgroundColor: 'rgb(33, 34, 43)',
          borderRadius: 6,
          //@ts-ignore
          border: '2px rgba(162, 167, 172, 0.11) solid',
          paddingVertical: 10,
          paddingHorizontal: 8,
          postion: 'absolute',
          width: 260,
          height: 50,
          marginTop: 5,
          marginLeft: '2%',
          zIndex: 999,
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
                color: theme.text.primary,
                textAlign: 'center',
                fontSize: 12,
              }}
            >
              {`${title} ${
                media?.size ? ` (${convertBytesToSize(media?.size)})` : ''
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
    )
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

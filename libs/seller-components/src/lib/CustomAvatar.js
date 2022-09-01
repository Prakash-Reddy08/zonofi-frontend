import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import FastImage from '../../Media/FastImage';
import { useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
import { hash } from '../Utils/hash';
import { mediaService } from '../../Media/MediaService';
import { FontAwesome } from '@expo/vector-icons';

const CustomAvatar = (props) => {
  const theme = useTheme();
  const {
    userName,
    style,
    source,
    title,
    titleStyle,
    channelThreadCheck,
  } = props;
  useEffect(() => {
    if (!_isEmpty(source)) {
      downloadMedia();
    }
  }, [source]);
  const [uri, setUri] = useState('');
  const colors = [
    theme.colors.listItemColor1,
    theme.colors.listItemColor2,
    theme.colors.listItemColor3,
    theme.colors.listItemColor4,
    theme.colors.listItemColor5,
    theme.colors.listItemColor6,
    theme.colors.listItemColor7,
    theme.colors.listItemColor8,
    theme.colors.listItemColor9,
    theme.colors.listItemColor10,
    theme.colors.listItemColor11,
  ];
  const downloadMedia = async () => {
    let mediaItem = { ...source };
    if (source.userID) {
      mediaItem.destination = 'users';
    }
    mediaService.downloadMediaWeb(mediaItem, onSuccessWeb, onError);
  };

  const onSuccessWeb = (url) => {
    if (url) {
      setUri(url);
    }
  };

  const onError = () => {
    console.log('error');
  };

  let bgColor = colors[hash(userName)];
  const renderImage = () => {
    if (!_isEmpty(source)) {
      return (
        <FastImage
          style={style}
          source={{
            uri: uri,
            // uri: 'https://unsplash.it/400/400?image=1',
            headers: {},
            // priority: FastImage.priority.normal,
          }}
          // resizeMode={FastImage.resizeMode.contain}
          onError={(e) => console.log('error in loading image', e)}
        />
      );
    } else {
      return (
        <View
          style={[style, { backgroundColor: title ? bgColor : 'transparent' }]}>
          {channelThreadCheck ? (
            <FontAwesome name="group" size={22} color="whitesmoke" />
          ) : (
            <Text
              style={[
                theme.fonts.medium,
                theme.fontSize.h3,
                titleStyle,
                {
                  color: title ? theme.colors.white : bgColor,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}>
              {title ? title : '#'}
            </Text>
          )}
        </View>
      );
    }
  };
  return <View>{renderImage()}</View>;
};
export default CustomAvatar;

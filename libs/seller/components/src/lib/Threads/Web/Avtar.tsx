import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { FastImage, hash, mediaService } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
//todo
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
const CustomAvatar = (props) => {
  const theme2 = useTheme();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { userName, style, source, title, titleStyle, contentType, channelID } =
    props;
  useEffect(() => {
    if (!_isEmpty(source)) {
      downloadMedia();
    }
  }, [source]);
  const [uri, setUri] = useState('');
  const colors = [
    //@ts-ignore
    theme2.colors.listItemColor1,
    //@ts-ignore
    theme2.colors.listItemColor2,
    //@ts-ignore
    theme2.colors.listItemColor3,
    //@ts-ignore
    theme2.colors.listItemColor4,
    //@ts-ignore
    theme2.colors.listItemColor5,
    //@ts-ignore
    theme2.colors.listItemColor6,
    //@ts-ignore
    theme2.colors.listItemColor7,
    //@ts-ignore
    theme2.colors.listItemColor8,
    //@ts-ignore
    theme2.colors.listItemColor9,
    //@ts-ignore
    theme2.colors.listItemColor10,
    //@ts-ignore
    theme2.colors.listItemColor11,
  ];
  const downloadMedia = async () => {
    let mediaItem = { ...source };
    if (source.userID) {
      mediaItem.destination = 'users';
    }

    // removed seller store

    // mediaService.downloadMediaWeb(mediaItem, onSuccessWeb, onError);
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
          style={[
            style,
            {
              //@ts-ignore
              backgroundColor: title ? bgColor : theme.header.primary,
            },
          ]}
        >
          <Text
            style={[
              theme2.fonts.medium,
              //@ts-ignore
              theme2.fontSize.h3,
              titleStyle,
              {
                //@ts-ignore
                color: title ? theme.text.primary : bgColor,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            <Icon
              type="font-awesome"
              name="group"
              size={22}
              color="whitesmoke"
            />
          </Text>
        </View>
      );
    }
  };
  return <View>{renderImage()}</View>;
};
export default CustomAvatar;

import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
import Icon from 'react-native-easy-icon';
import { hash } from '@zonofi/seller-utilities';
import { FastImage, ThemeContext } from '@zonofi/shared';

const CustomAvatar = (props) => {
  const themeOld = useTheme();
  const { theme } = useContext(ThemeContext);
  const {
    userName,
    style,
    source,
    title,
    titleStyle,
    channelThreadCheck,
    skipDownload = false,
  } = props;
  useEffect(() => {
    if (!_isEmpty(source) && !skipDownload) {
      downloadMedia();
    }
    if (skipDownload) {
      setUri(source);
    }
  }, [source]);
  const [uri, setUri] = useState('');
  let colors = [
    //@ts-ignore
    themeOld.colors.listItemColor1,
    //@ts-ignore
    themeOld.colors.listItemColor2,
    //@ts-ignore
    themeOld.colors.listItemColor3,
    //@ts-ignore
    themeOld.colors.listItemColor4,
    //@ts-ignore
    themeOld.colors.listItemColor5,
    //@ts-ignore
    themeOld.colors.listItemColor6,
    //@ts-ignore
    themeOld.colors.listItemColor7,
    //@ts-ignore
    themeOld.colors.listItemColor8,
    //@ts-ignore
    themeOld.colors.listItemColor9,
    //@ts-ignore
    themeOld.colors.listItemColor10,
    //@ts-ignore
    themeOld.colors.listItemColor11,
  ];
  if (props.isDark) {
    //@ts-ignore
    colors = themeOld.colors.bgInnerColorsList;
  }
  const downloadMedia = async () => {
    let mediaItem = { ...source };
    if (source.userID) {
      mediaItem.destination = 'users';
    }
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

  let bgColor = colors[hash(userName, colors.length)];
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
          style={[style, { backgroundColor: title ? bgColor : 'transparent' }]}
        >
          {channelThreadCheck ? (
            <Icon
              type="font-awesome"
              name="group"
              size={22}
              color="whitesmoke"
            />
          ) : (
            <Text
              style={[
                theme.fontConfig.light,

                titleStyle,
                {
                  //@ts-ignore
                  color: title ? themeOld.colors.white : bgColor,
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                },
              ]}
            >
              {title ? title : '#'}
            </Text>
          )}
        </View>
      );
    }
  };
  return <View>{renderImage()} </View>;
};
export default CustomAvatar;

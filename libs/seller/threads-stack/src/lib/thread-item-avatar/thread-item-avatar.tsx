import React, { useEffect, useState, useContext } from 'react';
import { Text, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import { FastImage, hash, mediaService } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
//todo
import Icon from 'react-native-easy-icon';
const CustomAvatar = (props) => {
  const themeOld = useTheme();
  
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { colors, fonts, fontSize } = themeOld
  const { userName, style, source, title, titleStyle } = props;
  useEffect(() => {
    if (!_isEmpty(source)) {
      downloadMedia();
    }
  }, [source]);
  const [uri, setUri] = useState('');
  const colorsList = [
    //@ts-ignore
    theme.listItems.listItemColor1,
    //@ts-ignore
    theme.listItems.listItemColor2,
    //@ts-ignore
    theme.listItems.listItemColor3,
    //@ts-listItems
    theme.listItems.listItemColor4,
    //@ts-ignore
    theme.listItems.listItemColor5,
    //@ts-ignore
    theme.listItems.listItemColor6,
    //@ts-ignore
    theme.listItems.listItemColor7,
    //@ts-ignore
    theme.listItems.listItemColor8,
    //@ts-ignore
    theme.listItems.listItemColor9,
    //@ts-ignore
    theme.listItems.listItemColor10,
    //@ts-ignore
    theme.listItems.listItemColor11,
  ];

  
  const downloadMedia = async () => {
    const mediaItem = { ...source };
    if (source.userID) {
      mediaItem.destination = 'users';
    }
    // mediaService.downloadMediaWeb(mediaItem, onSuccessWeb, onError);
  };

  const onSuccessWeb = (url: string) => {
    if (url) {
      setUri(url);
    }
  };

  const onError = () => {
    console.log('error');
  };

  const bgColor = colorsList[hash(userName)];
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
              backgroundColor: title ? bgColor : colors.listItemColor7,
            },
          ]}
        >
          <Text
            style={[
              fonts.medium,
              //@ts-ignore
              fontSize.h3,
              titleStyle,
              {
                //@ts-ignore
                color: title ? colors.white : bgColor,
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

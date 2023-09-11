import React from 'react';
import { Pressable, Text, View, StatusBar, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import { imageTitle } from '@zonofi/shared';

interface IProps {
  title: string;
  onAddNewButtonClick: () => void;
  profilePic: string;
}

export default (props: IProps) => {
  const { title, onAddNewButtonClick, profilePic } = props;

  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { headerBgColor, textColor1, bgColor1 } = colors;
  const { bold, medium } = fonts;
  const { h1 } = fontSize;

  return (
    <View>
      <StatusBar backgroundColor={headerBgColor} barStyle={headerBgColor} />
      <Appbar.Header style={{ backgroundColor: headerBgColor }}>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={title}
          source={profilePic}
          title={imageTitle(title)}
        />
        <Appbar.Content
          title={title + ' Team'}
          titleStyle={[bold, h1, { color: textColor1 }]}
        />
        <Pressable
          style={[styles.chatBox, { backgroundColor: bgColor1 }]}
          onPress={onAddNewButtonClick}
        >
          <Icon name="chat-bubble" type="material-community" color={textColor1} />
          <Text
            style={[
              medium,
              {
                fontSize: 10,
                letterSpacing: 1.5,
                color: textColor1,
                marginLeft: 10,
              },
            ]}
          >
            Add
          </Text>
        </Pressable>
        <View
          style={[styles.searchIconView, { backgroundColor: colors.bgColor1 }]}
        >
          <Icon name="search" type="material" color={colors.textColor1} size={24} />
        </View>
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 15,
    marginRight: -5,
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
});

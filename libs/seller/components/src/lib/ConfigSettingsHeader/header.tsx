import React from 'react';
import {Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

export default (props) => {
  const theme = useTheme() as any;

  return (
    <View>
      <StatusBar backgroundColor="#2D2F39" />
      <Appbar.Header
        style={{ backgroundColor:"#2D2F39" }}
      >
        <Pressable onPress={props.goBack}>
          <Icon
            name="chevron-back"
            color={theme.colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={props.title}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles['marginLeftStyles'],
            { color: theme.colors.white },
          ]}
        />
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
  marginLeftStyles: {
    marginLeft: '-20rem',
  },
});

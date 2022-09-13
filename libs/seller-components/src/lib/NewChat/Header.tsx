import React from 'react';
import { View, StatusBar, Pressable } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import { Ionicons } from '@expo/vector-icons';

import { isWeb } from '@zonofi/seller-helpers';

const isWebPlatform = isWeb();

export default (props) => {
  const { headerTitle = 'Start New Chat With...', goBack = () => {} } = props;
  const theme = useTheme() as any;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWebPlatform ? '#21222b' : '#020203' }}
      >
        {!isWebPlatform && (
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.colors.white}
              size={30}
              style={styles.imageStyle}
            />
          </Pressable>
        )}
        <Appbar.Content
          title={headerTitle}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles.marginLeftStyles,
            { color: theme.colors.white },
          ]}
        />
        {/* <View style={[styles.searchIconView, {backgroundColor: 'transparent'}]}>
          <Icon type='material'
            name="search"
            color={theme.colors.textColor1}
            size={30}
          />
        </View> */}
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
  },
  marginLeftStyles: {
    marginLeft: isWebPlatform ? '15rem' : '-15rem',
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: '10rem',
  },
});

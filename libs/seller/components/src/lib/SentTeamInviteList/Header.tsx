import React from 'react';
import { View, StatusBar, Pressable } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-utilities';

const isWebPlatform = isWeb();

export default (props) => {
  const { headerTitle, goBack = () => {} } = props;
  const theme = useTheme() as any;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWebPlatform ? '#21222b' : '#020203' }}
      >
        {!isWeb() && (
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.colors.white}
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
        {/* {isWebPlatform && // ZONO-459 remove search icon on mobile
        <View style={[styles.searchIconView, {backgroundColor: 'transparent'}]}>
          <Icon type='material' name='search' color={theme.colors.textColor1} size={30} />
        </View>
        } */}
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
    fontSize: '32rem',
  },
  marginLeftStyles: {
    marginLeft: isWeb() ? '7rem' : '-15rem',
    marginTop: '-3rem',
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

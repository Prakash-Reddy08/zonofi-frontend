import React from 'react';
import { Pressable, View, StatusBar } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
//todo
import Icon from 'react-native-easy-icon';

import { isWeb } from '@zonofi/seller-helpers';

const isWebPlatform = isWeb();

export default (props) => {
  const { goBack = () => {} } = props;
  const theme = useTheme() as any;

  const styleProp = isWebPlatform ? { alignItems: 'center' } : {};

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWeb() ? '#21222b' : '#020203' }}
      >
        <Pressable onPress={goBack}>
          <Icon
            name="chevron-back"
            type="ionicon"
            color={theme.colors.white}
            style={styles.iconStyle}
          />
        </Pressable>
        <Appbar.Content
          title={'Firm Location'}
          style={styleProp as any}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles.marginLeftStyles,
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
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32rem',
  },
  marginLeftStyles: {
    marginLeft: '-15rem',
    marginTop: '-1.5rem',
  },
});

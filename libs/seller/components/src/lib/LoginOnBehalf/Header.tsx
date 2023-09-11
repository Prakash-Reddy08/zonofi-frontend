import React from 'react';
import { Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';

import { isWeb } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

export default (props) => {
  const { goBack = () => {} } = props;

  // Style definition
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;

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
            //@ts-ignore
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={'Login On Behalf'}
          titleStyle={[
            fonts.regular,
            h1,
            styles.marginLeftStyles,
            //@ts-ignore
            { color: colors.white },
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
    marginLeft: '-10rem',
  },
});

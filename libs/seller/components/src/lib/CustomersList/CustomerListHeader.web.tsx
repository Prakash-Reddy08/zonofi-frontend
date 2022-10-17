import { Appbar, useTheme } from 'react-native-paper';
import React from 'react';
import { Pressable, StatusBar, View } from 'react-native';
import { isWeb } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';

export const CustomersListHeaderWeb = (props) => {
  const { goBack = () => {} } = props;
  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;

  const { h1 } = fontSize;
  return (
    <View>
      <StatusBar backgroundColor="#020203" />

      <Appbar.Header
        style={{
          backgroundColor: isWeb() ? '#21222b' : '#020203',
          height: 80,
        }}
      >
        <Pressable onPress={goBack}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={props.title}
          titleStyle={[
            fonts.regular,
            h1,
            styles.marginLeftStyles,
            { color: colors.white },
          ]}
        />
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
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 15,
    marginRight: -5,
  },
  marginLeftStyles: {
    marginLeft: '-10rem',
  },
});

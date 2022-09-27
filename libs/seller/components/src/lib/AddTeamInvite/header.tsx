import React from 'react';
import { Text, Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import { isWeb } from '@zonofi/zono-money-helpers';

export default (props) => {
  const { goBack = () => {} } = props;
  const theme = useTheme() as any;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWeb() ? '#21222b' : '#020203' }}
      >
        <Pressable onPress={goBack}>
          <Icon
            name="chevron-back"
            color={theme.colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={'Add Team'}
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

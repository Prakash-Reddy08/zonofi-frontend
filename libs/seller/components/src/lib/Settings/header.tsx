import React from 'react';
import { View, StatusBar, TouchableOpacity } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

const Header = (props: any) => {
  const theme: any = useTheme();
  const { fonts } = theme;
  return (
    <View>
      <StatusBar backgroundColor={'#020203'} />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <TouchableOpacity onPress={props.goBack}>
          <Icon
            name="chevron-back"
            type="ionicon"
            color={'#fff'}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={props.title}
          titleStyle={[fonts.regular, styles.title]}
        />
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
  title: {
    color: '#fff',
    marginLeft: -12,
    fontSize: 26,
  },
});

export default Header;

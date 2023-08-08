import React from 'react';
import { View, StatusBar, TouchableOpacity } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';

interface headerProps {
  goBack: () => void;
  title: string;
}

const Header = (props: headerProps) => {
  const theme: any = useTheme();
  const { colors } = theme;
  return (
    <View>
      <StatusBar backgroundColor={'#020203'} />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <TouchableOpacity onPress={props.goBack}>
          <Icon
            name="chevron-back"
            type="ionicon"
            color={colors.white}
            size={32}
            style={styles.iconStyle}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={props.title}
          titleStyle={[
            theme.fonts.bold,
            theme.fontSize.h1,
            styles.textStyle,
            { color: colors.white },
          ]}
        />
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32rem',
  },
  textStyle: {
    marginLeft: '-14rem',
    marginTop: '-5rem',
  },
});

export default Header;

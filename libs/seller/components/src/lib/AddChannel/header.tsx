import React from 'react';
import { View, StatusBar, TouchableOpacity } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { titleTruncate } from '../helpers';

interface headerProps {
  goBack: () => void;
  title: string;
}

const Header = (props: headerProps) => {
  const theme: any = useTheme();
  const { title } = props;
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
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={titleTruncate(title, 20)}
          titleStyle={[
            theme.fonts.bold,
            theme.fontSize.h1,
            { color: colors.white, marginLeft: -12, marginTop: -4 },
          ]}
        />
      </Appbar.Header>
    </View>
  );
};

export default Header;
// const styles = StyleSheet.create({});

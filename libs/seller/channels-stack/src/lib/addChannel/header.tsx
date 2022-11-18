import React from 'react';
import {View, StatusBar, TouchableOpacity} from 'react-native';
import {Appbar, useTheme} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import { titleTruncate } from '@zonofi/shared';

interface headerProps {
  goBack: () => void;
  title: string;
}

const Header = (props: headerProps) => {
  const theme: any = useTheme();
  const {title} = props;
  const {colors} = theme;
  return (
    <View>
      <StatusBar backgroundColor={'#020203'} />
      <Appbar.Header statusBarHeight={0} style={{backgroundColor: '#020203'}}>
        <TouchableOpacity onPress={props.goBack}>
          <Icon
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{alignItems: 'center', justifyContent: 'center'}}
          />
        </TouchableOpacity>
        <Appbar.Content
          title={titleTruncate(title, 20)}
          titleStyle={[
            theme.fonts.bold,
            theme.fontSize.h1,
            {color: colors.white, marginLeft: -12, marginTop: -4},
          ]}
        />
      </Appbar.Header>
    </View>
  );
};

// const styles = StyleSheet.create({});

export default Header;

import React from 'react';
import { View, StatusBar } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';

export default (props) => {
  const { headerTitle = 'Cheque Book Report' } = props;
  const theme = useTheme() as any;
  const navigation = useNavigation();

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <Icon
          type="foundation"
          name="clipboard-pencil"
          color={theme.colors.white}
          size={32}
          style={styles.imageStyle}
        />
        <Appbar.Content
          title={headerTitle}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles.marginLeftStyles,
            { color: theme.colors.white },
          ]}
        />
        <View
          style={[styles.searchIconView, { backgroundColor: 'transparent' }]}
        >
          <Icon
            type="entypo"
            onPress={() => navigation.goBack()}
            name="cross"
            color="#9295a5"
            size={28}
          />
        </View>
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
    marginLeft: '15rem',
  },
  marginLeftStyles: {
    marginLeft: '-10rem',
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

import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Pressable, View, StatusBar, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

export default (props) => {
  const navigation = useNavigation();

  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { h1 } = fontSize;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <Pressable onPress={() => navigation.goBack()}>
          <Icon
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={'Create new channel'}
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

const styles = StyleSheet.create({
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
    marginLeft: '-3%',
  },
});

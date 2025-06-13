import React, { useContext } from 'react';
import { Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext } from '@zonofi/shared';

export default (props) => {
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <StatusBar backgroundColor={theme.header.primary} />
      <View
        style={{
          backgroundColor: theme.header.primary,
          flexDirection: 'row',
          alignItems: 'center',
          width: '100%',
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
        }}
      >
        <Pressable onPress={props.goBack}>
          <Icon
            name="chevron-back"
            color={theme.text.primary}
            size={32}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 10,
            }}
          />
        </Pressable>
        <Appbar.Content
          title={props.title}
          titleStyle={[
            theme2.fonts.regular,
            theme2.fontSize.h1,
            styles['marginLeftStyles'],
            { color: theme.text.primary },
          ]}
        />
      </View>
    </LinearGradient>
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

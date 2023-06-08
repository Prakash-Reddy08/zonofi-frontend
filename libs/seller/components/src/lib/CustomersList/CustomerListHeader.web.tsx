import { Appbar, useTheme } from 'react-native-paper';
import React, { useContext } from 'react';
import { Pressable, StatusBar, View } from 'react-native';
import { isWeb } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

export const CustomersListHeaderWeb = (props) => {
  const { goBack = () => {} } = props;
  // Style definition
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const { h1 } = fontSize;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary, width: '100%' }]}
      >
        <StatusBar backgroundColor={theme.header.primary }/>

        <View
          style={{
            backgroundColor: isWeb() ? theme.header.primary : '#020203',
            height: 42,
            flexDirection: 'row',
            width: '100%',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.text.primary}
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
              { color: theme.text.primary },
            ]}
          />
        </View>
      </View>
    </LinearGradient>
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
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
});

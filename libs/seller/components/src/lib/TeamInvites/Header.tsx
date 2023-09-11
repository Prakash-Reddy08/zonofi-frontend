import React, { useContext } from 'react';
import { View, StatusBar, Pressable, Text } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

const isWebPlatform = isWeb();

export default (props) => {
  const { headerTitle, goBack = () => {} } = props;
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[
          styles.mainView,
          { backgroundColor: theme.header.primary, minHeight: 45 },
        ]}
      >
        <StatusBar backgroundColor={theme.header.primary} />
        {!isWebPlatform ? (
          <Appbar.Header
            style={{
              backgroundColor: '#020203',
              minHeight: 45,
            }}
          >
            {!isWeb() && (
              <Pressable onPress={goBack}>
                <Icon
                  type="ionicon"
                  name="chevron-back"
                  color={theme.text.primary}
                  style={styles.imageStyle}
                />
              </Pressable>
            )}
            <Appbar.Content
              title={headerTitle}
              titleStyle={[
                theme2.fonts.regular,
                theme2.fontSize.h1,
                styles.marginLeftStyles,
                { color: theme.text.primary },
              ]}
            />
            {/* {isWebPlatform && // ZONO-459 remove search icon on mobile
                <View style={[styles.searchIconView, {backgroundColor: 'transparent'}]}>
                  <Icon type='material' name='search' color={theme2.colors.textColor1} size={30} />
                </View>
                } */}
          </Appbar.Header>
        ) : (
          <View>
            <Text
              style={[
                styles.headerTitle,
                theme2.fonts.regular,

                { color: theme.text.secondary, fontWeight: 600 },
              ]}
            >
              {headerTitle}
            </Text>
            {props?.titleDiscription && (
              <Text
                style={[
                  theme2.fonts.regular,
                  {
                    color: theme.enableEdit ? theme.text.secondary : '#9295A5',
                    fontSize: 12,
                    marginLeft: 10,
                  },
                ]}
              >
                {props?.titleDiscription}
              </Text>
            )}
          </View>
        )}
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
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32rem',
  },
  marginLeftStyles: {
    marginLeft: isWeb() ? '7rem' : '-15rem',
    marginTop: '-3rem',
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
  mainView: {
    flexDirection: 'row',
    // backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
  headerTitle: {
    fontSize: 20,
    marginLeft: 8,
    fontWeight: 600,
  },
});

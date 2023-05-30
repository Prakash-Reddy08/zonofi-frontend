import React, { useEffect, useState, useContext } from 'react';
import { Text, Pressable, View, StatusBar, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

export default (props) => {
  const {
    goBack = () => {},
    title,
    editable = false,
    editHeading = () => {},
  } = props;
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [edit, setEdit] = useState(false);
  const [heading, setHeading] = useState(title);
  const [text, setText] = useState(title);
  console.log(title, 'title');
  useEffect(() => {
    setHeading(title);
  }, [title]);

  useEffect(() => {
    editHeading(heading);
  }, [heading]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
        <StatusBar backgroundColor={theme.header.primary} />
        <View
          style={{
            backgroundColor: isWeb() ? theme.header.primary : '#020203',
            flexDirection: 'row',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.text.secondary}
              size={32}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </Pressable>
          <Appbar.Content
            title={
              edit ? (
                <View style={[styles.inputContainer]}>
                  <TextInput
                    value={text}
                    onChangeText={(text) => setText(text)}
                    style={[
                      theme2.fonts.regular,
                      theme2.fontSize.h1,
                      {
                        color: theme.text.primary,
                        borderColor: theme.input.border,
                      },
                    ]}
                    autoFocus
                  />
                </View>
              ) : (
                heading
              )
            }
            titleStyle={[
              theme2.fonts.regular,
              theme2.fontSize.h1,
              styles.marginLeftStyles,

              { color: theme.text.secondary },
            ]}
          />
          <View>
            {editable &&
              (edit ? (
                <View style={styles.buttonsContainer}>
                  <Pressable
                    style={styles.buttonStyle}
                    onPress={() => {
                      setHeading(text);
                      setEdit(false);
                    }}
                  >
                    <Text
                      style={[
                        theme2.fonts.regular,
                        theme2.fontSize.p3,
                        fontConfig.default.segoeRegular,
                        { color: theme2.colors.white },
                      ]}
                    >
                      SAVE
                    </Text>
                  </Pressable>
                  <Pressable
                    style={styles.buttonStyle}
                    onPress={() => {
                      setText(heading);
                      setEdit(false);
                    }}
                  >
                    <Text
                      style={[
                        theme2.fonts.regular,
                        theme2.fontSize.p3,
                        { color: theme2.colors.white},
                      ]}
                    >
                      CANCEL
                    </Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable
                  style={{ marginHorizontal: '2%', marginRight: 10 }}
                  onPress={() => setEdit(true)}
                >
                  <Icon
                    type="simple-line-icon"
                    name="pencil"
                    color={theme.text.primary}
                    size={30}
                  />
                </Pressable>
              ))}
          </View>
        </View>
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
    marginLeft: '-10rem',
    marginTop: '-2rem',
  },
  mainView: {
    flexDirection: 'row',
    // backgroundColor: '#2D2F39',
    // justifyContent: 'space-between',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '12%',
    justifyContent: 'space-between',
    marginHorizontal: '2%',
  },
  buttonStyle: {
    borderRadius: 6,
    backgroundColor: '#404353',
    paddingHorizontal: '10%',
    paddingVertical: '3%',
    marginRight: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    borderColor: '#404353',
    padding: '0.5%',
    borderWidth: 1,
    borderRadius: 10,
  },
});

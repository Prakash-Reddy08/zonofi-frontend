import React, { useEffect, useState } from 'react';
import { Text, Pressable, View, StatusBar, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';

export default (props) => {
  const {
    goBack = () => {},
    title,
    editable = false,
    editHeading = () => {},
  } = props;
  const theme = useTheme() as any;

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
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWeb() ? '#21222b' : '#020203' }}
      >
        <Pressable onPress={goBack}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={theme.colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={
            edit ? (
              <View style={styles.inputContainer}>
                <TextInput
                  value={text}
                  onChangeText={(text) => setText(text)}
                  style={[
                    theme.fonts.regular,
                    theme.fontSize.h1,
                    { color: theme.colors.white },
                  ]}
                  autoFocus
                />
              </View>
            ) : (
              heading
            )
          }
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles.marginLeftStyles,
            { color: theme.colors.white },
          ]}
        />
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
                    theme.fonts.regular,
                    theme.fontSize.p3,
                    { color: theme.colors.white },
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
                    theme.fonts.regular,
                    theme.fontSize.p3,
                    { color: theme.colors.white },
                  ]}
                >
                  CANCEL
                </Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={{ marginHorizontal: '2%' }}
              onPress={() => setEdit(true)}
            >
              <Icon
                type="simple-line-icon"
                name="pencil"
                color={theme.colors.white}
                size={30}
              />
            </Pressable>
          ))}
      </Appbar.Header>
    </View>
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

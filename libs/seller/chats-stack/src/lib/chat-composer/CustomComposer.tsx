//@ts-nocheck
import React, { useContext } from 'react';
import { Platform, TextInput } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';

const MIN_COMPOSER_HEIGHT = Platform.select({
  ios: 33,
  android: 41,
});
const DEFAULT_PLACEHOLDER = 'Type a message...';

export const Composer = (props) => {
  const themeOld = useTheme();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // constructor(props) {
  //   super(props);
  //   this.state = {
  //     textValue: null,
  //     contactID: null,
  //   };
  // }

  const onContentSizeChange = (e) => {
    const { contentSize } = e.nativeEvent;

    // Support earlier versions of React Native on Android.
    if (!contentSize) {
      return;
    }

    if (
      !contentSize ||
      contentSize.width !== contentSize.width ||
      contentSize.height !== contentSize.height
    ) {
      // eslint-disable-next-line no-const-assign
      //@ts-ignore
      contentSize = contentSize;
      //   this.props.onInputSizeChanged(this.contentSize);
    }
  };

  const onChangeText = (text) => {
    // this.setState({ textValue: text });
    // this.props.onTextChanged(text);
    props.onTextChange(text);
  };

  //@ts-ignore
  const { colors, fonts, fontSize } = themeOld;
  // var actionsStyle =
  //   props.ActionsEnabled ||
  //   props.keyboardState ||
  //   props.VoiceEnabled
  //     ? styles.actionsComposer
  //     : null;
  return (
    <TextInput
      testID={props.placeholder}
      onFocus={() => {
        props.handleSearchBarActive(true);
        props.setKeyboardState(true);
      }}
      // value={this.state.textValue}
      accessible
      accessibilityLabel={props.placeholder}
      placeholder={props.textFieldLabel}
      placeholderTextColor={props.placeholderTextColor}
      multiline
      onChange={(e) => onContentSizeChange(e)}
      onContentSizeChange={(e) => onContentSizeChange(e)}
      onChangeText={(text) => onChangeText(text)}
      style={[
        // styles.textInput,
        props.textInputStyle,
        styles.defaultStyles,
        fonts.regular,
        // actionsStyle,
        {
          flexDirection: 'row',
          //@ts-ignore
          color: theme.text.primary,
          paddingLeft: 15,
          alignSelf: 'center',
          // paddingTop: 10,
          // borderRadius: 20,
          // backgroundColor: '#34353e',
          //alignItems: (this.props.VoiceEnabled || this.props.ActionsEnabled)? "flex-start": "center",
          justifyContent: 'flex-start',
          // letterSpacing: 0.5,
        },
      ]}
      autoFocus={props.textInputAutoFocus}
      value={props.text + props.tempText}
      enablesReturnKeyAutomatically
      underlineColorAndroid="transparent"
      keyboardAppearance={props.keyboardAppearance}
      {...props.textInputProps}
    />
  );
};

const styles = EStyleSheet.create({
  actionsComposer: {
    justifyContent: 'flex-end',
    // marginLeft: 10,
  },
  textInput: {
    flex: 1,
    // width: 100,
    // marginLeft: 5,
    // lineHeight: 16,
    paddingLeft: 10,
    marginTop: Platform.select({
      ios: 6,
      android: 2,
    }),
    marginBottom: Platform.select({
      ios: 5,
      android: 2,
    }),
  },
  defaultStyles: {
    minHeight: Platform.select({
      ios: 50,
      //@ts-ignore
      android: '50rem',
      web: 40,
    }),
    ...Platform.select({
      web: {
        outlineWidth: 0,
        outlineColor: 'transparent',
        outlineOffset: 0,
        paddingTop: 10,
      },
    }),
    maxHeight: Platform.select({
      ios: 50,
      //@ts-ignore
      android: '120rem',
      web: 120,
    }),
    // width: 50,
    // - fontSize: 18,
    //marginTop: 30,
    borderRadius: '5rem',
    marginRight: 10,
    marginBottom: 0,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

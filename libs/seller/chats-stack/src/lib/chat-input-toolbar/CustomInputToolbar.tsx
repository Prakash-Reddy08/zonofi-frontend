import React, { useState, useContext } from 'react';
import { View, Keyboard, Text, Platform, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import _isEmpty from 'lodash/isEmpty';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Send } from 'react-native-gifted-chat';
import { Composer, CustomSendButton } from '../../lib';
import { isWeb, ThemeContext } from '@zonofi/shared';
import { transparent } from 'react-native-paper/lib/typescript/styles/colors';

export const InputToolbar = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [position, setPosioton] = useState('absolute');
  const [textFieldLabel, setTextFieldLabel] = useState(false);
  const [keyboardState, setKeyboardState] = useState(false);
  const [showRenderTools, setShowRenderTools] = useState(true);
  const [opacity, setOpacity] = useState(1);
  const [showPopover1, setShowPopover1] = useState(false);
  const [showPopover2, setShowPopover2] = useState(false);
  const [text, setText] = useState('');
  const [tempText, setTempText] = useState('');
  const [actionsEnabled, setActionsEnabled] = useState(false);

  const { hideInput } = props;

  const actionsEnable = (ActionsEnabled) => {
    setActionsEnabled(ActionsEnabled);
  };

  const renderPlusIcon = () => {
    //margin = this.props.VoiceEnabled? : -3;
    return (
      <TouchableOpacity
        style={styles.plusIconStyle}
        onPress={() => {
          if (isWeb()) {
            props.pickImagesFromGallery();
          } else {
            props.onOpenActionSheet();
          }
        }}
      >
        <Icon
          type="entypo"
          name="attachment"
          color="#9295a5"
          style={styles.iconStyle}
        />
      </TouchableOpacity>
    );
  };

  const onActionsPress = () => {
    actionsEnabled ? actionsEnable(false) : actionsEnable(true);
    if (keyboardState) {
      Keyboard.dismiss();
      setKeyboardState(false);
    }
  };

  const renderCustomActions = () => {
    var style =
      actionsEnabled || keyboardState
        ? null
        : [props.customActionsContainer, props.containerStyle];
    return (
      <TouchableOpacity
        style={[
          style,
          {
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}
        onPress={onActionsPress}
      >
        {renderPlusIcon()}
      </TouchableOpacity>
    );
  };

  const setTextEmpty = () => {
    setText('');
  };

  const renderSend = () => {
    //this.props.voiceEnable(0);
    if (props.renderSend) {
      return (
        <CustomSendButton
          props={props}
          text={text}
          setTextEmpty={setTextEmpty}
          keyboardState={keyboardState}
          margin={undefined}
        />
      );
    }
    return <Send {...props} />;
  };

  const handleSearchBarActive = () => {
    actionsEnable(false);
    setTimeout(() => {
      setTextFieldLabel(true);
      setShowRenderTools(false);
      setOpacity(0);
      setShowPopover1(false);
      setShowPopover2(false);
    }, 200);
  };

  const onTextChanged = (text) => {
    setText(text);
  };

  const renderChatFooter = () => {
    if (props.renderChatFooter) {
      return props.renderChatFooter(props.isReply);
    }
    return null;
  };

  const keyPress = (e) => {
    console.log('key code', e.keyCode);
    if (e.keyCode === 13 && !e.shiftKey) {
      e.preventDefault();

      console.log('enter pressed', e.target.value, props);
      setTextEmpty();
      props.storeAndSend([
        {
          text: e.target.value,
        },
      ]);
      // put the login here
    }
  };

  const renderComposer = () => {
    return (
      <Composer
        textFieldLabel={'Type a message...'}
        textInputStyle={[
          {
            backgroundColor: theme.communication.foreground,
            color: theme.text.primary,
          },
          styles.composer,
          styles.smallFont,
        ]}
        textInputProps={{
          placeholderTextColor: theme.text.primary,
          onKeyPress: keyPress,
        }}
        handleSearchBarActive={handleSearchBarActive}
        {...props}
        text={text}
        onTextChange={onTextChanged}
        ActionsEnabled={actionsEnabled}
        setKeyboardState={setKeyboardState}
        tempText={tempText}
      />
    );
  };

  const isReply = !_isEmpty(props.replyingFor)
    ? styles.borderRadiusBottomInputContainer
    : styles.borderRadiusTopInputContainer;

  const footerColor = !_isEmpty(props.replyingFor)
    ? styles.footerBgColor
    : styles.footerReplyBgColor;

  return (
    <View
      style={
        !actionsEnabled
          ? [
              styles.container,
              props.containerStyle,
              footerColor,
              {
                position: position,
              },
            ]
          : [
              styles.container,
              footerColor,
              {
                position: 'absolute',
              },
            ]
      }
    >
      {!hideInput ? (
        <View
          style={[
            styles.primary,
            //  props.primaryStyle
          ]}
        >
          {renderCustomActions()}
          <View
            style={[
              {
                backgroundColor: theme.communication.foreground,
                //  'cyan',
                // width: '37vw'
                // theme.communication.foreground
              },
              styles.inputContainer,
              isReply,
            ]}
          >
            {/* {renderChatFooter()} */}
            {renderComposer()}
            {renderSend()}
          </View>
        </View>
      ) : (
        <View
          style={
            isWeb()
              ?[ {
                 backgroundColor: theme.communication.containerBg
                 }, styles.disabledChatWeb]
              : styles.disabledChatMobile
          }
        >
          <Text style={[styles.blockedText, { color: theme.text.primary}]}>
            You can't send messages as you are no longer member of this chat.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  actionsButtons: {
    paddingRight: 50,
  },
  toolBar: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    borderRadius: 5,
  },
  voiceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 80,
    height: 220,
  },
  circularbutton: {
    marginRight: 20,
    marginLeft: 5,
  },
  plusIconStyle: {
    width: Platform.select({
      ios: '36rem',
      android: '40rem',
      web: '60rem',
    }),
    marginTop: Platform.select({
      web: '10rem',
    }),
    paddingLeft: '18rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '22rem',
  },
  webChatContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  webChatDisabled: {
    width: 262,
    height: 36,
    borderRadius: 5,
    justifyContent: 'center',
    backgroundColor: '#242a2e',
  },
  inviteButton: {
    backgroundColor: '#34aa54',
    width: 117,
    height: 36,
    marginLeft: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inviteText: {
    fontSize: 14,
    lineHeight: 16,
  },
  chatsDisabledText: {
    lineHeight: 14,
    fontSize: 12,
    color: '#4e555a',
    marginLeft: 11,
  },
  crossIconStyle: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  langtext: {
    fontSize: 11,
    fontFamily: 'FiraSans-Bold',
    color: '#ffffff',
  },
  voiceButton: {
    marginRight: 40,
    height: 120,
    width: 120,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    borderRadius: 60,
    borderColor: 'white',
    elevation: 0,
  },
  mic: {
    fontSize: 30,
    padding: 15,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#4297d6',
    borderRadius: 35,
  },
  languageButtons: {
    flexDirection: 'row',
  },
  langTopRow: {
    paddingRight: 10,
  },
  actionsButtonSize: {
    backgroundColor: '#3686c1',
    borderRadius: 5,
    width: 33,
    height: 33,
  },
  actionsButtonSizeWithoutBackground: {
    width: 33,
    height: 33,
  },
  actionsIcon: {
    color: '#ffffff',
    fontSize: 20,
    marginRight: -5,
    marginLeft: 12,
  },
  actionsIconWithoutBackground: {
    color: '#3686c1',
    fontSize: 33,
    marginRight: -5,
    marginLeft: 0,
  },
  buttonSize: {
    width: 50,
    height: 30,
    justifyContent: 'center',
    backgroundColor: '#727272',
    borderRadius: 5,
  },
  langButtonTopPad: {
    marginBottom: 10,
    width: 50,
    height: 30,
  },
  actionsButtonsRow: {
    marginBottom: 35,
  },
  container: {
    bottom: 30,
    left: 0,
    right: 0,
    zIndex: 111,
    // minHeight: '75rem',
    justifyContent: 'center',
    flex: 1,
    paddingBottom: '5rem',
    backgroundColor: 'transparent',
    // position: 'fixed',
    marginTop: 0,
    height: 90,
    paddingTop: 0,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  footerBgColor: {
    backgroundColor: Platform.select({
      ios: 'transparent',
      android: 'transparent',
    }),
  },
  footerReplyBgColor: {
    backgroundColor: Platform.select({
      ios: 'transparent',
      android: '#000',
    }),
  },
  borderRadiusBottomInputContainer: {
    borderBottomLeftRadius: '25rem',
    borderBottomRightRadius: '25rem',
  },
  borderRadiusTopInputContainer: {
    borderRadius: '25rem',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.98,
    marginLeft: Platform.select({
      ios: '10rem',
      android: '12rem',
      web: '0rem',
    }),
    marginTop: Platform.select({
      ios: '0rem',
      android: '2rem',
      web: '13rem',
    }),
  },
  accessory: {
    height: 44,
  },
  popoverText: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 18,
    padding: 6,
    // fontFamily: 'FiraSans-Regular',
  },
  popoverIcon: {
    position: 'absolute',
    color: '#4298d8',
    fontSize: 40,
    top: 10,
  },
  popoverConatiner: {
    backgroundColor: '#4298d8',
    color: '#fff',
    borderRadius: 6,
    position: 'absolute',
    fontSize: 30,
    top: -35,
  },
  composer: {
    borderRadius: '30rem',
    // borderWidth: 1,
    // borderColor: '#ededed',
    fontSize: '15rem',
    flex: 1,
    // width: 300,
    minHeight: '40rem',
    paddingLeft: '5rem',
    marginTop: Platform.select({
      ios: 6,
      android: 0,
    }),
    marginBottom: Platform.select({
      ios: 5,
      android: 0,
    }),
  },
  smallFont: { fontSize: 14 },
  bigFont: { fontSize: 18 },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    // fontFamily: 'FiraSans-SemiBold',
    marginBottom: 3,
    letterSpacing: 1.65,
  },
  disabledChatWeb: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 8,
    width: '70%',
    alignSelf: 'center',
    marginTop: '10%',
  },
  disabledChatMobile: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 6,
    paddingVertical: 7,
    paddingHorizontal: 7,
    width: '90%',
    alignSelf: 'center',
  },
  blockedText: {
    fontSize: 15,
    margin: 'auto',
    textAlign: 'center',
  },
});

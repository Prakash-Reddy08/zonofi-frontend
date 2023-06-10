// import { Z_SVGS } from '@zonofi/seller-design-system';
import React, { useContext } from 'react';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';

export const CustomSendButton = ({
  props,
  text,
  setTextEmpty,
  margin,
  keyboardState,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const messageBody = text.trim();
  const msgEntered = messageBody.length > 0;
  var marginTop = margin || keyboardState ? 0 : 0;
  const onSend = props.storeAndSend;

  return (
    <TouchableOpacity
      testID="send"
      accessible
      accessibilityLabel="send"
      style={{
        height: 35,
        // width: '9%',
        justifyContent: 'flex-end',
        marginTop: marginTop,
        backgroundColor: theme.communication.userChatBubbleBg ,
        marginRight: 15,
        borderRadius: 5,
      }}
      disabled={!msgEntered}
      onPress={() => {
        setTextEmpty();
        onSend([
          {
            text: messageBody,
          },
        ]);
      }}
    >
      <View
        style={{
          // marginBottom: 6,
          height: margin || keyboardState ? '100%' : '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* {keyboardState || msgEntered ? (
          <Icon type="ionicon" name="md-send" size={20} color="#87E2BD" />
        ) : (
          <Z_SVGS.Microphone />
        )} */}
        <Icon type="ionicon" name="md-send" size={20} color={theme.communication.sendIcon} />
      </View>
    </TouchableOpacity>
  );
};

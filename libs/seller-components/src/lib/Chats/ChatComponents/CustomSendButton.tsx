import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

const CustomSendButton = ({
  props,
  text,
  setTextEmpty,
  margin,
  keyboardState,
}) => {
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
        // backgroundColor: '#3686c1',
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
        <Icon
          type="feather"
          name="send"
          size={20}
          style={{
            transform: [{ rotate: '45deg' }],
            color: msgEntered ? '#50c9ff' : 'white',
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CustomSendButton;

import React, { useState } from 'react';
import {
  MessagePayload,
  MessageInput as PNMessageInput,
} from '@pubnub/react-chat-components';
import { colors, globalStyles } from '@zonofi/shared';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { View } from 'react-native';
import '../chat-styles.css';
import MessageInputActionsPopUp from '../message-input-actions-pop-up/message-input-actions-pop-up';

/* eslint-disable-next-line */
export interface MessageInputProps {}

export const MessageInput: React.FC<MessageInputProps> = () => {
  const [focus, setFocus] = useState(false);

  const samplePayload: MessagePayload = {
    id: 'message123',
    type: 'text',
    text: 'Hello, check out our new products!',
    createdAt: '2023-12-18T12:00:00Z',
    products: [
      { id: 'prod123', name: 'Product 1' },
      { id: 'prod456', name: 'Product 2' },
    ],
    // ... other properties if needed
  };
  return (
    <View
      style={[
        globalStyles.borderSolid,
        globalStyles.borderRd4,
        globalStyles.pV4,
        globalStyles.pH8,
        globalStyles.mV8,
        {
          borderColor: focus
            ? colors.gray.primary
            : colors.chineseWhite.primary,
        },
      ]}
    >
      <PNMessageInput
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        emojiPicker={<Picker data={emojiData} />}
        placeholder="Type message"
        actionsAfterInput
        wrap="soft"
        extraActionsRenderer={() => <MessageInputActionsPopUp />}
        // onBeforeSend={(val) => samplePayload}
      />
    </View>
  );
};

export default MessageInput;

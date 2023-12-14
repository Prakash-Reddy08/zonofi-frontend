import React, { useState } from 'react';
import { MessageInput as PNMessageInput } from '@pubnub/react-chat-components';
import { colors, globalStyles } from '@zonofi/shared';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import '../chat-styles.css';

/* eslint-disable-next-line */
export interface MessageInputProps {}

export const MessageInput: React.FC<MessageInputProps> = () => {
  const [focus, setFocus] = useState(false);

  return (
    <View
      style={[
        globalStyles.borderSolid,
        globalStyles.borderRd4,
        {
          borderColor: focus
            ? colors.gray.primary
            : colors.chineseWhite.primary,
        },
        globalStyles.pV4,
        globalStyles.pH8,
        globalStyles.mV8,
      ]}
    >
      <PNMessageInput
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        emojiPicker={<Picker data={emojiData} />}
        placeholder="Type message"
        actionsAfterInput
        wrap="soft"
        extraActionsRenderer={() => (
          <Icon
            name="pluscircle"
            type="antdesign"
            size={16}
            color={colors.gray.primary}
            style={[globalStyles.pH8]}
          />
        )}
      />
    </View>
  );
};

export default MessageInput;

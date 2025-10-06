import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../styles';
import { colors } from '@zonofi/common';
import { TouchableEvent } from '../touchable-event';
import { Text } from '../text';
import {
  chatStyles,
  ChatSVGS,
  MessageInputModes,
  MessageModeIterface,
} from '@zonofi/chats-common';

const messageModes: MessageModeIterface[] = [
  {
    key: 'customer' as MessageInputModes,
    icon: <ChatSVGS.UserSmall />,
    title: 'Send to Customer',
  },
  {
    key: 'internal' as MessageInputModes,
    icon: <ChatSVGS.NotePad />,
    title: 'Internal Notes',
  },
];

interface MessageTypeModalProps {
  visible: boolean;
  selectedModes: MessageInputModes;
  onSelectModePress: (item: MessageModeIterface) => void;
  onClosePress?: () => void;
}

export const MessageModeModal: React.FC<MessageTypeModalProps> = ({
  visible,
  selectedModes,
  onSelectModePress,
  onClosePress,
}) => {
  if (!visible) return null;

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClosePress}
    >
      <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onClosePress}>
        <View
          style={[
            {
              position: 'absolute',
              left: ACTUAL_WIDTH * 0.1,
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 9,
              elevation: 10,
              bottom: ACTUAL_HEIGHT * 0.135,
              backgroundColor: colors.white,
              width: ACTUAL_WIDTH * 0.58,
            },
          ]}
        >
          {messageModes?.map((item) => {
            const isSelected = item.key === selectedModes;
            return (
              <TouchableEvent
                key={item.key}
                style={[
                  {
                    gap: 12,
                    paddingVertical: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                  },
                ]}
                onPress={() => onSelectModePress(item)}
              >
                {item?.icon}
                <Text
                  style={[
                    chatStyles.fontMedium14Primary,
                    { color: colors.black, flex: 1 },
                  ]}
                >
                  {item?.title}
                </Text>
                {isSelected && <ChatSVGS.BlueCheck />}
              </TouchableEvent>
            );
          })}
        </View>
      </Pressable>
    </Modal>
  );
};

import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { SVGS } from '../../../assets';
import { colors, globalStyles } from '../../../styles';
import { Text, TouchableEvent } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { MessageTypeData } from '../../../types';

interface MessageTypeModalProps {
  visible: boolean;
  messageTypes: MessageTypeData[];
  selectedType: MessageTypeData | null;
  onSelect: (item: MessageTypeData) => void;
  onClosePress?: () => void;
}

export const MessageTypeModal: React.FC<MessageTypeModalProps> = ({
  visible,
  messageTypes,
  selectedType,
  onSelect,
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
            globalStyles.posAbsolute,
            globalStyles.posLeft12,
            globalStyles.borderRd8,
            globalStyles.pH16,
            globalStyles.pV8,
            globalStyles.shadowEffect,
            {
              bottom: 140,
              backgroundColor: colors['lightTheme'].white,
              width: ACTUAL_WIDTH * 0.58,
            },
          ]}
        >
          {messageTypes?.map((item) => {
            const isSelected = item.key === selectedType?.key;
            return (
              <TouchableEvent
                key={item.key}
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.pV8,
                  globalStyles.gap12,
                ]}
                onPress={() => onSelect(item)}
              >
                {item?.icon}
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].jetBlack, flex: 1 },
                  ]}
                >
                  {item?.title}
                </Text>
                {isSelected && <SVGS.BlueTick />}
              </TouchableEvent>
            );
          })}
        </View>
      </Pressable>
    </Modal>
  );
};

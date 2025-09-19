import React from 'react';
import { View } from 'react-native';
import { SVGS } from '../../../assets';
import { colors, globalStyles } from '../../../styles';
import { Text, TouchableEvent } from '../../../common';
import { ACTUAL_WIDTH } from '../../../constants';
import { MessageTypeData } from '../../../types';

interface MessageTypeModalProps {
  visible: boolean;
  messageTypes: MessageTypeData[];
  selectedType: MessageTypeData | null;
  onSelect: (item: MessageTypeData) => void;
}

export const MessageTypeModal: React.FC<MessageTypeModalProps> = ({
  visible,
  messageTypes,
  selectedType,
  onSelect,
}) => {
  if (!visible) return null;

  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.posLeft12,
        globalStyles.borderRd8,
        globalStyles.pH16,
        globalStyles.pV8,
        {
          bottom: 80,
          backgroundColor: colors['lightTheme'].white,
          shadowColor: colors['lightTheme'].jetBlack,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.15,
          shadowRadius: 4,
          elevation: 5,
          width: ACTUAL_WIDTH * 0.55,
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
  );
};

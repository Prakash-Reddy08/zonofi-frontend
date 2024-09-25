import React from 'react';
import { MessageActionProps } from '@zonofi/chats-common';
import { ACTUAL_HEIGHT } from '../styles';
import { colors } from '@zonofi/common';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { ActionItem } from './action-item';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface MessageActionsNativeProps extends MessageActionProps {
  show: boolean;
  onClose: () => void;
  posY: number;
}

const ACTION_ITEM_HEIGHT = 32;
const MESSAGE_INPUT_HEIGHT = 80;
const YOffSetTop = 100;
const YOffSetBottom = 60;

export const MessageActions: React.FC<MessageActionsNativeProps> = ({
  actions,
  posX,
  posY,
  variant,
  show,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const VIEW_HEIGHT = ACTUAL_HEIGHT - insets.bottom - insets.top;
  const MENU_HEIGHT = ACTION_ITEM_HEIGHT * actions.length;

  const calculateTopPosition = () => {
    let positionY = posY;
    if (posY < YOffSetTop) {
      positionY = YOffSetTop;
    }

    if (
      posY + MENU_HEIGHT + YOffSetBottom >
      VIEW_HEIGHT - MESSAGE_INPUT_HEIGHT
    ) {
      positionY =
        VIEW_HEIGHT - (MENU_HEIGHT + MESSAGE_INPUT_HEIGHT + YOffSetBottom);
    }
    return positionY;
  };

  return (
    <Modal
      transparent={true}
      visible={actions.length > 0 && show}
      onRequestClose={onClose}
    >
      <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onClose}>
        <View
          style={[
            styles.container,
            { top: calculateTopPosition() },
            variant === 'sender' ? { right: posX } : { left: posX },
          ]}
        >
          {actions.map((action, index) => (
            <ActionItem
              key={index}
              {...action}
              onPress={() => {
                action.onPress();
                onClose();
              }}
            />
          ))}
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
    borderRadius: 8,
    position: 'absolute',
    backgroundColor: colors.white,
    width: 100,
    gap: 2,
  },
});

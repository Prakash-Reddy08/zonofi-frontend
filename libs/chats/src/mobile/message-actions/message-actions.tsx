import React from 'react';
import { MessageActionProps } from '../../common';
import { ACTUAL_HEIGHT } from '../styles';
import { colors } from '@zonofi/common';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { ActionItem } from './action-item';

interface MessageActionsNativeProps extends MessageActionProps {
  show: boolean;
  onClose: () => void;
  posY: number;
}

const ACTION_ITEM_HEIGHT = 45;

export const MessageActions: React.FC<MessageActionsNativeProps> = ({
  actions,
  posX,
  posY,
  variant,
  show,
  onClose,
}) => {
  const MENU_HEIGHT = ACTION_ITEM_HEIGHT * actions.length;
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
            { top: posY - MENU_HEIGHT },
            variant === 'sender' ? { right: posX } : { left: posX },
          ]}
        >
          {actions.map((action) => (
            <ActionItem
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
  },
});

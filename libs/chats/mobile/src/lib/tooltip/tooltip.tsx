import React from 'react';
import {
  Modal,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../styles';

interface Props {
  showToolTip: boolean;
  onClose: () => void;
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
  children: JSX.Element;
  containerstyle?: StyleProp<ViewStyle>;
}

export const Tooltip: React.FC<Props> = ({
  showToolTip,
  onClose,
  top,
  left,
  right,
  children,
  containerstyle,
}) => {
  return (
    <Modal
      transparent={true}
      visible={showToolTip}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={[
          {
            height: ACTUAL_HEIGHT,
          },
        ]}
        onPressOut={onClose}
      >
        <View
          style={[
            styles.shadow,
            styles.defaultContainer,
            {
              left: left,
              top: top || 60,
            },
            containerstyle,
          ]}
        >
          {children}
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,
    shadowColor: 'rgba(128, 130, 133, 0.9)',
    elevation: 23,
  },
  defaultContainer: {
    borderRadius: 16,
    paddingVertical: 4,
    position: 'absolute',
    backgroundColor: '#D1D1D180',
    maxWidth: ACTUAL_WIDTH * 0.8,
  },
});

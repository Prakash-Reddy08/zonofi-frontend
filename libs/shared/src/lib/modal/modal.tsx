import React, { useContext } from 'react';
import {
  Modal as NativeModal,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '../contexts/ThemeContext';
import EStyleSheet from 'react-native-extended-stylesheet';

export interface ModalProps {
  open: boolean;
  onClickClose: () => void;
  modalContent?: JSX.Element;
  customModalStyle?: StyleProp<ViewStyle>;
  customModalCloseButtonStyle?: StyleProp<TextStyle>;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClickClose,
  modalContent,
  customModalStyle,
  customModalCloseButtonStyle,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <NativeModal
      transparent={true}
      visible={open}
      onRequestClose={onClickClose}
    >
      <View style={styles.modalContainer}>
        <View
          style={[
            styles.modalMain,
            customModalStyle,
            { backgroundColor: theme.dropDown.background },
          ]}
        >
          {modalContent}
          <View style={styles.closeButtonContainer}>
            <View>
              <Icon
                onPress={onClickClose}
                type="antdesign"
                name="closecircleo"
                size={25}
                style={customModalCloseButtonStyle}
              />
            </View>
          </View>
        </View>
      </View>
    </NativeModal>
  );
};

const styles = EStyleSheet.create({
  modalContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalMain: {
    minWidth: '10%',
    borderRadius: 10,
    padding: '1%',
    position: 'relative',
  },
  closeButtonContainer: {
    position: 'absolute',
    cursor: 'pointer',
    right: 15,
    top: 15,
  },
});

import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  ReactNode,
} from 'react';
import {
  Modal,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { isIos } from '@zonofi/common';

export interface FullScreenModalWrapperHandle {
  present: () => void;
  close: () => void;
}

interface FullScreenModalWrapperProps {
  children: ReactNode;
  backgroundColor?: string;
}

export const FullScreenModalWrapper = forwardRef<
  FullScreenModalWrapperHandle,
  FullScreenModalWrapperProps
>(({ children, backgroundColor }, ref) => {
  const [visible, setVisible] = useState(false);
  const insets = useSafeAreaInsets();

  useImperativeHandle(ref, () => ({
    present: () => setVisible(true),
    close: () => setVisible(false),
  }));

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      statusBarTranslucent
      onRequestClose={() => setVisible(false)}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          behavior={isIos() ? 'padding' : 'height'}
          style={[
            globalStyles.flex1,
            {
              backgroundColor:
                backgroundColor || colors['lightTheme'].background,
              paddingTop: insets.top,
              paddingBottom: insets.bottom,
            },
          ]}
        >
          <View style={globalStyles.flex1}>{children}</View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Modal>
  );
});

import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  ReactNode,
} from 'react';
import { Modal, View, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles'; // adapt as per your app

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
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={[
            globalStyles.flex1,
            {
              paddingTop: insets.top,
              backgroundColor:
                backgroundColor || colors['lightTheme'].background,
            },
          ]}
        >
          {children}
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
});

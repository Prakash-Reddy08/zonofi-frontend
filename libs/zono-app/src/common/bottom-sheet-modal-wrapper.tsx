import { BottomSheetModal, BottomSheetModalProps } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { BlurBackground } from './blur-background';
import { BackHandler } from 'react-native';

interface BottomSheetModalWrapperProps extends BottomSheetModalProps {
  children: React.ReactNode;
  hasBlur?: boolean;
  onBackdropPress?: () => void;
  onBackAction?: () => void;
}

export const BottomSheetModalWrapper = forwardRef(
  (props: BottomSheetModalWrapperProps, ref: Ref<BottomSheetModal>) => {
    const {
      children,
      hasBlur = true,
      onBackdropPress,
      onBackAction,
      ...bottomSheetModalProps
    } = props;

    const blurBackdrop = React.useCallback(
      () => hasBlur && <BlurBackground onPress={onBackdropPress} />,
      [hasBlur],
    );

    const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);

    React.useEffect(() => {
      const backAction = () => {
        if (bottomSheetIndex !== -1) {
          if (onBackAction) {
            onBackAction();
            return true;
          } else {
            //@ts-ignore
            ref?.current?.close();
            return true;
          }
        } else {
          return;
        }
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => backHandler.remove();
    }, [bottomSheetIndex]);

    return (
      <BottomSheetModal
        ref={ref}
        android_keyboardInputMode={'adjustResize'}
        enableDismissOnClose
        {...bottomSheetModalProps}
        backdropComponent={blurBackdrop}
        onChange={(index, position, type) => {
          bottomSheetModalProps?.onChange &&
            bottomSheetModalProps?.onChange(index, position, type);
          setBottomSheetIndex(index);
        }}
        enableDynamicSizing={
          bottomSheetModalProps?.enableDynamicSizing ?? false
        }
      >
        {children}
      </BottomSheetModal>
    );
  },
);

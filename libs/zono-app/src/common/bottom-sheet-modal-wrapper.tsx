import { BottomSheetModal, BottomSheetModalProps } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { BlurBackground } from './blur-background';
import { BackHandler } from 'react-native';

interface BottomSheetModalWrapperProps extends BottomSheetModalProps {
  children: React.ReactNode;
  hasBlur?: boolean;
  onBackdropPress?: () => void;
}

export const BottomSheetModalWrapper = forwardRef(
  (props: BottomSheetModalWrapperProps, ref: Ref<BottomSheetModal>) => {
    const {
      children,
      hasBlur = true,
      onBackdropPress,
      ...bottomSheetModalProps
    } = props;

    const blurBackdrop = React.useCallback(
      () => hasBlur && <BlurBackground onPress={onBackdropPress} />,
      [hasBlur]
    );

    const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);

    React.useEffect(() => {
      const backAction = () => {
        if (bottomSheetIndex !== -1) {
          ref?.current?.close();
          return true;
        } else return;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove();
    }, [bottomSheetIndex]);

    return (
      <BottomSheetModal
        ref={ref}
        {...bottomSheetModalProps}
        backdropComponent={blurBackdrop}
        onChange={(index) => {
          bottomSheetModalProps?.onChange &&
            bottomSheetModalProps.onChange(index);
          setBottomSheetIndex(index);
        }}
      >
        {children}
      </BottomSheetModal>
    );
  }
);

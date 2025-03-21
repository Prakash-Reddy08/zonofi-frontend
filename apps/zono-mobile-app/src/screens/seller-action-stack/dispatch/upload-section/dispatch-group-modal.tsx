import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  colors,
  globalStyles,
  UploadDispatchGroupModalRef,
} from '@zonofi/zono-app';
import React from 'react';
import { Text } from 'react-native';
import { View } from 'react-native';

interface DispatchProps {}
export const DispatchGroupModal = React.forwardRef<
  UploadDispatchGroupModalRef,
  DispatchProps
>((props, ref) => {
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  return (
    <BottomSheetModalWrapper ref={bottomSheetRef}>
      <View>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          hi
        </Text>
      </View>
    </BottomSheetModalWrapper>
  );
});

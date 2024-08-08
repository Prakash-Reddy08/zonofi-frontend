import React, { Ref } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';

interface CreateOrderModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  onClose: () => void;
}

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        enableDynamicSizing
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.pH16, globalStyles.mB16]}>
            <TouchableOpacity onPress={onClose}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <View style={[globalStyles.centerItem]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.CREATE_ORDER}
              </Text>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

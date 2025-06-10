import { ReactNode, Ref, forwardRef, useMemo } from 'react';
import { View, ViewStyle } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalWrapper } from '../common';
import { colors, globalStyles } from '../styles';

interface MemberBottomSheetModalProps {
  onBackdropPress: () => void;
  content: ReactNode;
  containerStyle?: ViewStyle;
}

export const MemberBottomSheetModal = forwardRef(
  (props: MemberBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress, content, containerStyle } = props;
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        topInset={statusBarHeight}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackdropPress={onBackdropPress}
        handleStyle={[
          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <View
            style={[
              globalStyles.flex1,
              globalStyles.pH20,
              { backgroundColor: colors['lightTheme'].cloudedPearl },
              containerStyle,
            ]}
          >
            {content}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

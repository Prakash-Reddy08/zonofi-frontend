import { ReactNode, Ref, forwardRef } from 'react';
import { View, ViewStyle } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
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

    return (
      <BottomSheetModalWrapper
        ref={ref}
        topInset={statusBarHeight}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackdropPress={onBackdropPress}
        handleStyle={[
          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
        handleIndicatorStyle={{ width: 0 }}
        enableDynamicSizing
      >
        <BottomSheetView>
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
  },
);

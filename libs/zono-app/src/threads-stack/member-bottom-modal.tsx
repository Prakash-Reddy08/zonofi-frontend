import { ReactNode, Ref, forwardRef } from "react";
import { View } from "react-native";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { BottomSheetModalWrapper, colors, globalStyles } from "@zonofi/zono-app";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";

interface MemberBottomSheetModalProps {
    ref: React.ForwardedRef<BottomSheetModalMethods>;
    snapPoints: string[];
    onBackdropPress: () => void;
    content: ReactNode;
}

export const MemberBottomSheetModal = forwardRef(
    (props: MemberBottomSheetModalProps, ref: Ref<BottomSheetModal>) => {
        const { snapPoints, onBackdropPress, content } = props
        const insets = useSafeAreaInsets();
        const statusBarHeight = insets.top;

        return (
            <BottomSheetModalWrapper
                ref={ref}
                snapPoints={snapPoints}
                topInset={statusBarHeight}
                hasBlur={false}
                enablePanDownToClose={false}
                onBackdropPress={onBackdropPress}
                handleStyle={[globalStyles.borderRdTop16, { backgroundColor: colors['lightTheme'].cloudedPearl }]}
                handleIndicatorStyle={{ width: 0 }}
                containerStyle={[globalStyles.blurBackgroundStyle]}
            >
                <BottomSheetView style={[globalStyles.flex1]}>
                    <View style={[globalStyles.flex1, globalStyles.pH20, { backgroundColor: colors['lightTheme'].cloudedPearl }]}>
                        {content}
                    </View>
                </BottomSheetView>
            </BottomSheetModalWrapper>
        )
    })
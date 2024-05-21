import { TouchableOpacity, View, StyleSheet, Text, FlatList, useWindowDimensions, LayoutChangeEvent, ScrollView } from "react-native"
import {
    BottomSheetModal,
    BottomSheetView,
    useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useCallback, useState } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { colors, globalStyles } from "../../styles";
import { AnimatedSearchBar, BottomSheetModalWrapper } from "../../common";
import { Strings } from "../../constants";
import { MessageEnvelope } from "@zonofi/seller-rtk-store";
import { Divider } from "react-native-paper";
import ForwardThreadList from "./forward-thread-list";
import { useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ForwardMessageBottomModalProps {
    ref: React.ForwardedRef<BottomSheetModalMethods>;
    forwardMessage: MessageEnvelope
    closeModal: () => void;
}

const ForwardMessageBottomModal = forwardRef(
    (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
        const { forwardMessage, closeModal } = props
        const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
        const insets = useSafeAreaInsets();
        const statusBarHeight = insets.top;
        const {
            animatedHandleHeight,
            animatedSnapPoints,
            animatedContentHeight,
            handleContentLayout,
        } = useBottomSheetDynamicSnapPoints(snapPoints);
        const { width } = useWindowDimensions();

        const [threads, setThreads] = useState([
            { key: 0, entity: 'Ganesh Enterprises', selected: false },
            { key: 1, entity: 'Daxia Healthcare Pvt Ltd', selected: false },
            { key: 2, entity: 'Umang Santapur Pvt Ltd', selected: false },
            { key: 3, entity: 'Yaditasri Traders', selected: false },
            { key: 4, entity: 'Yaditasri Traders', selected: false },
            { key: 5, entity: 'Yaditasri Traders', selected: false }
        ]);

        const [others, setOthers] = useState([
            { key: 0, entity: 'Atmaja Ambi Groups', selected: false },
            { key: 1, entity: 'Bharadvaj & Sons', selected: false },
            { key: 2, entity: 'Yamini Pvt Ltd', selected: false },
            { key: 3, entity: 'Yaditasri Traders', selected: false },
            { key: 4, entity: 'Yaditasri Traders', selected: false },
            { key: 5, entity: 'Yaditasri Traders', selected: false }
        ]);

        const handleSelectAll = () => {
            const allSelected = threads.every(thread => thread.selected) && others.every(other => other.selected);
            const updatedThreads = threads.map(thread => ({ ...thread, selected: !allSelected }));
            const updatedOthers = others.map(other => ({ ...other, selected: !allSelected }));
            setThreads(updatedThreads);
            setOthers(updatedOthers);
        };

        const selectedThreads = [...threads, ...others].filter(item => item.selected).map(item => item.entity).join(', ');

        const bottomViewHeight = 83;
        const containerOffset = useSharedValue({ top: 0, bottom: bottomViewHeight, left: 0, right: 0 });
        const activeOffsetY = [-250, 250];

        return (
            <>
                <BottomSheetModalWrapper
                    ref={ref}
                    index={0}
                    snapPoints={animatedSnapPoints}
                    handleHeight={animatedHandleHeight}
                    contentHeight={animatedContentHeight}
                    onBackdropPress={() => closeModal()}
                    handleComponent={null}
                    topInset={statusBarHeight}
                    activeOffsetY={[-300, 300]}
                >
                    <BottomSheetView
                        style={[globalStyles.flex1]}
                        onLayout={handleContentLayout}
                    >
                        <View style={[globalStyles.pH20]}>
                            <View style={[globalStyles.flexRowAlStartJcSpaceBetn,globalStyles.mT10]}>
                                <TouchableOpacity onPress={() => closeModal()}>
                                    <Text style={[
                                        globalStyles.ttHovesDemiBold16,
                                        { color: colors['lightTheme'].brandiesBlue }
                                    ]}>{Strings.CLOSE}</Text>
                                </TouchableOpacity>

                                <Text style={[
                                    globalStyles.ttHovesDemiBold18,
                                    { color: colors['lightTheme'].secondaryBlack }
                                ]}>{Strings.FORWARD_TO}</Text>

                                <TouchableOpacity onPress={handleSelectAll}>
                                    <Text style={[
                                        globalStyles.ttHovesDemiBold16,
                                        { color: colors['lightTheme'].brandiesBlue }
                                    ]}>{Strings.SELECT_ALL}</Text>
                                </TouchableOpacity>
                            </View>
                            <AnimatedSearchBar
                                placeholder={Strings.SEARCH}
                                onChangeText={() => { }}
                                showSearchIcon
                                hideCancel
                            />
                        </View>
                        <Divider style={[globalStyles.dividerGray]} />
                        <ForwardThreadList
                            data={threads}
                            title={Strings.RECENT_THREADS}
                            updateData={setThreads}
                        />

                        <ForwardThreadList
                            data={others}
                            title={Strings.OTHERS}
                            updateData={setOthers}
                        />
                        <View style={[globalStyles.height32, { backgroundColor: colors['lightTheme'].cloudedPearl }]} />

                        {/* <View style={{
                            height: bottomViewHeight,
                            // position: 'absolute',
                            // bottom: 0,
                            width: '100%',
                            backgroundColor: '#F7F8F9',
                            borderTopWidth: 1,
                            borderTopColor: '#DCDFE4',
                            flexDirection: 'row'
                        }}>
                            <View style={{ width: width / 1.3, height: '100%', paddingVertical: 22, paddingStart: 16 }}>
                                <Text style={[
                                    globalStyles.ttHovesRegular16,
                                    { color: colors['lightTheme'].secondaryBlack }
                                ]}>{selectedThreads}</Text>
                            </View>
                            <TouchableOpacity style={{ width: width / 4, height: '100%', paddingVertical: 22, paddingStart: 8 }}>
                                <Text style={[
                                    globalStyles.ttHovesDemiBold16,
                                    { color: colors['lightTheme'].brandiesBlue }
                                ]}>{Strings.FORWARD}</Text>
                            </TouchableOpacity>
                        </View> */}
                    </BottomSheetView>
                </BottomSheetModalWrapper>
            </>
        );
    }
);

export default ForwardMessageBottomModal
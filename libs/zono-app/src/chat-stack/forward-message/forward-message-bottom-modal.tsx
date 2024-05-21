import { TouchableOpacity, View, Text, useWindowDimensions, ScrollView } from "react-native"
import {
    BottomSheetModal,
    BottomSheetView
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useState } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { colors, globalStyles } from "../../styles";
import { AnimatedSearchBar, BottomSheetModalWrapper } from "../../common";
import { Strings } from "../../constants";
import { MessageEnvelope } from "@zonofi/seller-rtk-store";
import { Divider } from "react-native-paper";
import ForwardThreadList from "./forward-thread-list";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const initialThreads = [
    { key: 0, entity: 'Ganesh Enterprises', selected: false },
    { key: 1, entity: 'Daxia Healthcare Pvt Ltd', selected: false },
    { key: 2, entity: 'Umang Santapur Pvt Ltd', selected: false },
    { key: 3, entity: 'Yaditasri Traders', selected: false },
    { key: 4, entity: 'Yaditasri Traders', selected: false },
    { key: 5, entity: 'Yaditasri Traders', selected: false }
];

const initialOthers = [
    { key: 0, entity: 'Atmaja Ambi Groups', selected: false },
    { key: 1, entity: 'Bharadvaj & Sons', selected: false },
    { key: 2, entity: 'Yamini Pvt Ltd', selected: false },
    { key: 3, entity: 'Yaditasri Traders', selected: false },
    { key: 4, entity: 'Yaditasri Traders', selected: false },
    { key: 5, entity: 'Yaditasri Traders', selected: false }
];

interface ForwardMessageBottomModalProps {
    ref: React.ForwardedRef<BottomSheetModalMethods>;
    forwardMessage: MessageEnvelope
    closeModal: () => void;
}

const ForwardMessageBottomModal = forwardRef(
    (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
        const { forwardMessage, closeModal } = props
        const snapPoints = React.useMemo(() => ['100%'], []);
        const insets = useSafeAreaInsets();
        const statusBarHeight = insets.top;

        const { width } = useWindowDimensions();

        const [threads, setThreads] = useState(initialThreads);
        const [others, setOthers] = useState(initialOthers);

        const handleSelectAll = () => {
            const allSelected = threads.every(thread => thread.selected) && others.every(other => other.selected);
            const updatedThreads = threads.map(thread => ({ ...thread, selected: !allSelected }));
            const updatedOthers = others.map(other => ({ ...other, selected: !allSelected }));
            setThreads(updatedThreads);
            setOthers(updatedOthers);
        };

        const selectedThreads = [...threads, ...others]
            .filter(item => item.selected)
            .map(item => item.entity)
            .join(', ');

        const bottomViewHeight = 80;
        const activeOffsetY = [-300, 300];

        return (
            <>
                <BottomSheetModalWrapper
                    ref={ref}
                    snapPoints={snapPoints}
                    onBackdropPress={() => closeModal()}
                    topInset={statusBarHeight}
                    activeOffsetY={activeOffsetY}
                    enablePanDownToClose={false}
                >
                    <BottomSheetView
                        style={[globalStyles.flex1]}
                    >
                        <View style={[globalStyles.pH20]}>
                            <View style={[
                                globalStyles.flexRowAlStartJcSpaceBetn,
                                globalStyles.mT10]}
                            >
                                <TouchableOpacity onPress={() => {
                                    setThreads(initialThreads)
                                    setOthers(initialOthers)
                                    closeModal()
                                }}>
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
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <ForwardThreadList
                                data={threads}
                                title={Strings.RECENT_THREADS}
                                updateData={setThreads}
                                showSpace={false}
                            />

                            <ForwardThreadList
                                data={others}
                                title={Strings.OTHERS}
                                updateData={setOthers}
                                showSpace={true}
                            />
                        </ScrollView>

                    </BottomSheetView>
                    {!!selectedThreads && <View style={[
                        globalStyles.width100,
                        globalStyles.flexRow,
                        globalStyles.borderTop1,
                        {
                            height: bottomViewHeight,
                            backgroundColor: colors['lightTheme'].silverGray,
                            borderTopColor: colors['lightTheme'].grayishblue
                        }]}>
                        <View style={[
                            globalStyles.pV22,
                            globalStyles.pL16,
                            { width: width / 1.3 }]}
                        >
                            <Text style={[
                                globalStyles.ttHovesRegular16,
                                { color: colors['lightTheme'].secondaryBlack }
                            ]}>{selectedThreads}</Text>
                        </View>
                        <TouchableOpacity style={[
                            globalStyles.pV22,
                            globalStyles.pL8, ,
                            { width: width / 4 }]}
                        >
                            <Text style={[
                                globalStyles.ttHovesDemiBold16,
                                { color: colors['lightTheme'].brandiesBlue }
                            ]}>{Strings.FORWARD}</Text>
                        </TouchableOpacity>
                    </View>}
                </BottomSheetModalWrapper>
            </>
        );
    }
);

export default ForwardMessageBottomModal
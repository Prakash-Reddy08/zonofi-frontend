import { BottomSheetModal, } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useCallback, useState } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Strings } from "../../constants";
import { MessageEnvelope } from "@zonofi/seller-rtk-store";
import ForwardThreadList, { ForwardItem } from "./forward-thread-list";
import ModalWrapper from "../../common/modal-wrapper";

const initialThreads: ForwardItem[] = [
    { key: 0, entity: 'Ganesh Enterprises', selected: false, type: 'threads', isFirst: true, isLast: false },
    { key: 1, entity: 'Daxia Healthcare Pvt Ltd', selected: false, type: 'threads', isFirst: false, isLast: false },
    { key: 2, entity: 'Umang Santapur Pvt Ltd', selected: false, type: 'threads', isFirst: false, isLast: false },
    { key: 3, entity: 'Yaditasri Traders', selected: false, type: 'threads', isFirst: false, isLast: false },
    { key: 4, entity: 'Yaditasri Traders', selected: false, type: 'threads', isFirst: false, isLast: false },
    { key: 5, entity: 'Yaditasri Traders', selected: false, type: 'threads', isFirst: false, isLast: true }
]

const initialOthers: ForwardItem[] = [
    { key: 0, entity: 'Atmaja Ambi Groups', selected: false, type: 'others', isFirst: true, isLast: false },
    { key: 1, entity: 'Bharadvaj & Sons', selected: false, type: 'others', isFirst: false, isLast: false },
    { key: 2, entity: 'Yamini Pvt Ltd', selected: false, type: 'others', isFirst: false, isLast: false },
    { key: 3, entity: 'Yaditasri Traders', selected: false, type: 'others', isFirst: false, isLast: false },
    { key: 4, entity: 'Yaditasri Traders', selected: false, type: 'others', isFirst: false, isLast: false },
    { key: 5, entity: 'Yaditasri Traders', selected: false, type: 'others', isFirst: false, isLast: true }
]

interface ForwardMessageBottomModalProps {
    ref: React.ForwardedRef<BottomSheetModalMethods>;
    forwardMessage: MessageEnvelope
    closeModal: () => void;
}

const ForwardMessageBottomModal = forwardRef(
    (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
        const { forwardMessage, closeModal } = props

        const [threads, setThreads] = useState<ForwardItem[]>(initialThreads);
        const [others, setOthers] = useState<ForwardItem[]>(initialOthers);

        const handleSelectAll = useCallback(() => {
            const allSelected = threads.every(thread => thread.selected) && others.every(other => other.selected);
            const updatedThreads = threads.map(thread => ({ ...thread, selected: !allSelected }));
            const updatedOthers = others.map(other => ({ ...other, selected: !allSelected }));
            setThreads(updatedThreads);
            setOthers(updatedOthers);
        }, [threads, others]);

        const handleUpdateData = (updatedSections: { title: string; data: ForwardItem[] }[], type: string) => {
            updatedSections.forEach(section => {
                if (section.data.some(item => item.type === type)) {
                    if (type === 'threads') {
                        setThreads(section.data);
                    } else if (type === 'others') {
                        setOthers(section.data);
                    }
                }
            });
        };

        const selectedThreads = [...threads, ...others]
            .filter(item => item.selected)
            .map(item => item.entity)
            .join(', ');

        const sectionData = [
            { title: Strings.RECENT_THREADS, data: threads },
            { title: Strings.OTHERS, data: others }
        ];

        return (
            <ModalWrapper
                ref={ref}
                title={Strings.FORWARD_TO}
                leftText={Strings.CLOSE}
                rightText={Strings.SELECT_ALL}
                onLeftPress={() => {
                    setThreads(initialThreads)
                    setOthers(initialOthers)
                    closeModal()
                }}
                selectedThreads={selectedThreads.length > 0 ? selectedThreads : ""}
                onSearchChangeText={() => { }}
                onBackdropPress={() => closeModal()}
                onRightPress={handleSelectAll}
                content={
                    <ForwardThreadList
                        data={sectionData}
                        updateData={handleUpdateData}
                        showSpace={sectionData.length - 1}
                    />
                }
            />
        );
    }
);

export default ForwardMessageBottomModal
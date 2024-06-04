import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Strings } from '../../constants';
import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import ForwardThreadList, { ForwardItem } from './forward-thread-list';
import ModalWrapper from '../../common/modal-wrapper';
import { useForwardMessage } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  CustomerData,
  getAllThreads,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';

interface ForwardMessageBottomModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  envelope: MessageEnvelope;
  closeModal: () => void;
}

const ForwardMessageBottomModal = forwardRef(
  (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal } = props;
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const { onForwardMessage } = useForwardMessage(
      envelope,
      selectedIds,
      closeModal
    );

    const [customerList, setCustomerList] = useState<CustomerData[]>([]);
    const [customerPageNo, setCustomerPageNo] = useState(1);
    const currentChannel = useAppSelector(getCurrentChannel);
    const workspaceId = useAppSelector(getWorkspaceId);
    const [fetchCustomers, customersResponse] =
      useLazyGetCustomerListSearchQuery();
    const { type: channelType } = currentChannel || {};
    const threadList = Object.values(useAppSelector(getAllThreads));

    useEffect(() => {
      fetchCustomers({ workspaceId, pageNo: customerPageNo, pageSize: 20 });
    }, [customerPageNo]);

    useEffect(() => {
      if (customersResponse?.isSuccess && customersResponse?.data) {
        setCustomerList([
          ...customerList,
          ...(customersResponse?.data?.customers || []),
        ]);
      }
    }, [customersResponse]);

    const onItemPress = (id: string) => {
      if (selectedIds.includes(id)) {
        const temp = selectedIds.filter((x) => x !== id);
        setSelectedIds(temp);
      } else {
        const temp = [...selectedIds, id];
        setSelectedIds(temp);
      }
    };

    const list: { title: string; data: ForwardItem[] }[] = useMemo(() => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        return [
          {
            title: Strings.CUSTOMERS,
            data: customerList?.map(({ id, companyName }, index) => ({
              id: id,
              name: companyName || '-',
              isFirst: index === 0,
              isLast: index === customerList.length - 1,
            })),
          },
        ];
      } else if (channelType?.includes('TH')) {
        const threads = threadList
          ?.filter(
            ({ channelType, sellerWorkspaceId, type }) =>
              !(
                channelType === ChannelTypeEnum.CUSTOMERTHREAD ||
                type === ChannelTypeEnum.CUSTOMERTHREAD
              ) && currentChannel?.sellerWorkspaceId === sellerWorkspaceId
          )
          ?.map(({ id, channelName }) => ({
            id: id,
            name: channelName || '-',
          }));
        return threads.length > 5
          ? [
              {
                title: Strings.RECENT_THREADS,
                data: threads.slice(0, 5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === 4,
                })),
              },
              {
                title: Strings.OTHERS,
                data: threads.slice(5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === threads.length - 5,
                })),
              },
            ]
          : [
              {
                title: Strings.THREADS,
                data: threads.map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === threads.length - 1,
                })),
              },
            ];
      }
      return [];
    }, [
      channelType,
      currentChannel?.sellerWorkspaceId,
      customerList,
      threadList,
    ]);

    const handleSelectAll = useCallback(() => {
      const temp = list.flatMap(({ data }) => data).map(({ id }) => id);
      setSelectedIds(temp);
    }, [list]);

    const selectedThreads =
      list
        .flatMap(({ data }) => data)
        .filter((x) => selectedIds.includes(x.id))
        .map(({ name }) => name)
        .join(', ') || '';

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.FORWARD_TO}
        leftText={Strings.CLOSE}
        rightText={Strings.SELECT_ALL}
        onLeftPress={() => {
          setSelectedIds([]);
          closeModal();
        }}
        selectedThreads={selectedThreads}
        onSearchChangeText={() => {}}
        onBackdropPress={closeModal}
        onRightPress={handleSelectAll}
        content={
          <ForwardThreadList
            selectedIds={selectedIds}
            onItemPress={onItemPress}
            showSpace={list.length - 1}
            list={list}
            onListEnd={() => {
              if (channelType === ChannelTypeEnum.CUSTOMERTHREAD)
                setCustomerPageNo((prev) => prev + 1);
            }}
          />
        }
        onActionPress={onForwardMessage}
      />
    );
  }
);

export default ForwardMessageBottomModal;

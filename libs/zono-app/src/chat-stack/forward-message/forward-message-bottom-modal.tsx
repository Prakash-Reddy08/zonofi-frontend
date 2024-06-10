import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  Ref,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Strings } from '../../constants';
import {
  MessageEnvelope,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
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
import { ForwardItem, ForwardThreadList } from './forward-thread-list';
import { ModalWrapper } from '../../common';
import { View, Text, ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../../styles';

interface ForwardMessageBottomModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  envelope: MessageEnvelope;
  closeModal: () => void;
}

export const ForwardMessageBottomModal = forwardRef(
  (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal } = props;
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const { onForwardMessage } = useForwardMessage(
      envelope,
      selectedIds,
      closeModal
    );
    const searchTerm = useAppSelector(getSearchKey);

    const [fullCustomerList, setFullCustomerList] = useState<CustomerData[]>(
      []
    );
    const [searchCustomerList, setSearchCustomerList] = useState<
      CustomerData[]
    >([]);

    const [customerPageNo, setCustomerPageNo] = useState(1);
    const currentChannel = useAppSelector(getCurrentChannel);
    const workspaceId = useAppSelector(getWorkspaceId);
    const [fetchCustomers, customersResponse] =
      useLazyGetCustomerListSearchQuery();
    const { type: channelType } = currentChannel || {};
    const threadList = Object.values(useAppSelector(getAllThreads));
    const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [selectedThreads, setSelectedThreads] = useState('');

    useEffect(() => {
      fetchCustomers({ workspaceId, pageNo: customerPageNo, pageSize: 20 });
    }, [customerPageNo]);

    useEffect(() => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
        }
        debounceTimeoutRef.current = setTimeout(() => {
          fetchCustomers({ workspaceId, searchKey: searchTerm });
        }, 300); // Debouncing time of 400ms

        return () => {
          if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
          }
        };
      }
    }, [searchTerm, channelType]);

    useEffect(() => {
      if (customersResponse.isSuccess && customersResponse.data) {
        const newCustomers = (customersResponse?.data?.customers || []).filter(
          ({ companyName, name, spaceName }) => {
            return companyName !== null && name !== null && spaceName !== null;
          }
        );

        if (searchTerm) {
          setSearchCustomerList(newCustomers);
        } else {
          setFullCustomerList((prevCustomerList) => [
            ...prevCustomerList,
            ...newCustomers.filter(
              ({ id }) => !prevCustomerList.some((c) => c.id === id)
            ),
          ]);
        }
      }
    }, [customersResponse]);

    const list: { title: string; data: ForwardItem[] }[] = useMemo(() => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        const customerData = searchTerm ? searchCustomerList : fullCustomerList;
        return [
          {
            title: Strings.CUSTOMERS,
            data: customerData?.map(
              ({ id, companyName, name, spaceName }, index) => ({
                id: id,
                name: companyName || name || spaceName || '-',
                isFirst: index === 0,
                isLast: index === customerData.length - 1,
              })
            ),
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

        const filteredThreads = searchTerm
          ? threads.filter(({ name }) =>
              name.toLowerCase().includes(searchTerm.toLowerCase())
            )
          : threads;

        return filteredThreads.length > 5
          ? [
              {
                title: Strings.RECENT_THREADS,
                data: filteredThreads.slice(0, 5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === 4,
                })),
              },
              {
                title: Strings.OTHERS,
                data: filteredThreads.slice(5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === filteredThreads.length - 6,
                })),
              },
            ]
          : [
              {
                title: Strings.THREADS,
                data: filteredThreads.map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === filteredThreads.length - 1,
                })),
              },
            ];
      }
      return [];
    }, [
      channelType,
      currentChannel?.sellerWorkspaceId,
      fullCustomerList,
      searchCustomerList,
      threadList,
    ]);

    const onItemPress = (id: string, name: string) => {
      // Check if the ID is already selected
      const isSelected = selectedIds.includes(id);

      // Update selectedIds
      if (isSelected) {
        setSelectedIds(selectedIds.filter((x) => x !== id));
      } else {
        setSelectedIds([...selectedIds, id]);
      }

      // Update selectedThreads
      setSelectedThreads((prevThreads) => {
        let updatedThreads = prevThreads ? prevThreads.split(', ') : [];
        if (isSelected) {
          updatedThreads = updatedThreads.filter(
            (threadName) => threadName !== name
          );
        } else {
          if (!updatedThreads.includes(name)) {
            updatedThreads.push(name);
          }
        }
        return updatedThreads.join(', ');
      });
    };

    const handleListEnd = () => {
      if (
        customersResponse.data.endRecord !== customersResponse.data.totalCount
      ) {
        if (channelType === ChannelTypeEnum.CUSTOMERTHREAD)
          setCustomerPageNo((prev) => prev + 1);
      }
    };

    const renderNoResults = (message: string) => (
      <View
        style={[
          globalStyles.flex1,
          globalStyles.alignItemsCenter,
          globalStyles.pT120,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {message}
        </Text>
      </View>
    );

    const renderContent = () => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        if (!!searchTerm && searchCustomerList.length === 0) {
          return customersResponse.isLoading ? (
            <ActivityIndicator
              size={'large'}
              color={colors['lightTheme'].secondaryTextBlack}
              style={[globalStyles.mT20]}
            />
          ) : (
            renderNoResults(Strings.SORRY_NO)
          );
        }
      } else if (!!searchTerm && list[0]?.data?.length === 0) {
        return renderNoResults(Strings.SORRY_NO);
      }

      return (
        <ForwardThreadList
          selectedIds={selectedIds}
          onItemPress={onItemPress}
          showSpace={list.length - 1}
          list={list}
          onListEnd={handleListEnd}
        />
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.FORWARD_TO}
        leftText={Strings.CLOSE}
        onLeftPress={() => {
          setSelectedIds([]);
          setSelectedThreads('');
          closeModal();
        }}
        selectedThreads={selectedThreads}
        recentSearchTypes={RecentSearchTypes.THREADS}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
          setSearchCustomerList([]);
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={onForwardMessage}
      />
    );
  }
);

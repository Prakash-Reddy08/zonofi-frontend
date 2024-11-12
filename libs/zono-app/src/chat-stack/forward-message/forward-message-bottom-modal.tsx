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
  RecentSearchTypes,
  dispatch,
  getGroupThreads,
  getAllIssueThreads,
  getSearchKey,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  ChannelTypeEnum,
  CustomerData,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import {
  ThreadMemberItem,
  ThreadMemberList,
} from '../../common/thread-member-list';
import { ModalWrapper, SearchEmptyView } from '../../common';
import { ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { isEmpty } from 'lodash';
import { MessageEnvelope } from '@zonofi/common';
import { useForwardMessage } from '@zonofi/chats-common';

interface ForwardMessageBottomModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  envelope: MessageEnvelope;
  closeModal: () => void;
}

export const ForwardMessageBottomModal = forwardRef(
  (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal } = props;
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const { forwardMessage } = useForwardMessage(envelope);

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
    const issueThreads = useAppSelector(getAllIssueThreads);
    const groupThreads = useAppSelector(getGroupThreads);
    const threadList = Object.values({ ...issueThreads, ...groupThreads })
      .filter(
        ({ sellerWorkspaceId }) =>
          currentChannel?.sellerWorkspaceId === sellerWorkspaceId
      )
      .sort(
        (a, b) =>
          Number(b.latestMessageTimeToken) - Number(a.latestMessageTimeToken)
      );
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
        }, 300); // Debouncing time of 300ms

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
    }, [customersResponse, searchTerm]);

    const list: { title: string; data: ThreadMemberItem[] }[] = useMemo(() => {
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
        const threads = threadList?.map(({ id, channelName }) => ({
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
      fullCustomerList,
      searchCustomerList,
      searchTerm,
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
        customersResponse.data?.endRecord !== customersResponse.data?.totalCount
      ) {
        if (channelType === ChannelTypeEnum.CUSTOMERTHREAD)
          setCustomerPageNo((prev) => prev + 1);
      }
    };

    const renderContent = () => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        if (!!searchTerm && customersResponse.isLoading) {
          return (
            <ActivityIndicator
              size={'large'}
              color={colors['lightTheme'].secondaryTextBlack}
              style={[globalStyles.mT20]}
            />
          );
        } else if (
          !!searchTerm &&
          customersResponse.isSuccess &&
          isEmpty(customersResponse?.data?.customers)
        ) {
          return <SearchEmptyView />;
        }
      } else if (!!searchTerm && list[0]?.data?.length === 0) {
        return <SearchEmptyView />;
      }

      return (
        <ThreadMemberList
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
        requireSearchBar
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => {
          forwardMessage(selectedIds);
          closeModal();
        }}
      />
    );
  }
);

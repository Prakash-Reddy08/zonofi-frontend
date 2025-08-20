import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Strings } from '../../locales';
import {
  RecentSearchTypes,
  dispatch,
  getGroupThreads,
  getSearchKey,
  updateSearchKey,
  getIssueThreads,
  getCustomerThreads,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ThreadMemberItem,
  ThreadMemberList,
} from '../../common/thread-member-list';
import { ModalWrapper, SearchEmptyView } from '../../common';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../styles';
import { isEmpty } from 'lodash';
import { MessageEnvelope } from '@zonofi/common';
import { useForwardMessage, sortThreads } from '@zonofi/chats-common';

interface ForwardMessageBottomModalProps {
  envelope: MessageEnvelope;
  closeModal: () => void;
}

export const ForwardMessageBottomModal = forwardRef(
  (props: ForwardMessageBottomModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal } = props;
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const { forwardMessage } = useForwardMessage(envelope);

    const searchTerm = useAppSelector(getSearchKey);
    const [fetchSearchThreads, searchResponse] = useLazySearchThreadsQuery();

    const onSearch = useCallback(() => {
      if (searchTerm?.length) {
        fetchSearchThreads({
          searchKey: searchTerm,
          sellerWorkspaceId: workspaceId,
        });
      }
    }, [searchTerm]);

    const currentChannel = useAppSelector(getCurrentChannel);
    const workspaceId = useAppSelector(getWorkspaceId);
    const { type: channelType } = currentChannel || {};
    const customerThreads = useAppSelector(getCustomerThreads);
    const issueThreads = useAppSelector(getIssueThreads);
    const groupThreads = useAppSelector(getGroupThreads);
    const threadList = sortThreads(
      [...issueThreads, ...groupThreads].filter(
        ({ sellerWorkspaceId }) =>
          currentChannel?.sellerWorkspaceId === sellerWorkspaceId,
      ),
    );
    const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [selectedThreads, setSelectedThreads] = useState('');

    useEffect(() => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      debounceTimeoutRef.current = setTimeout(() => {
        onSearch();
      }, 300); // Debouncing time of 300ms

      return () => {
        if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
        }
      };
    }, [onSearch]);

    const list: { title: string; data: ThreadMemberItem[] }[] = useMemo(() => {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        const customerData = searchTerm
          ? searchResponse.data?.customerThreads
          : customerThreads;

        return [
          {
            title: Strings.CUSTOMERS,
            data:
              customerData?.map(
                ({ id, companyName, channelName, customerId }, index) => ({
                  id: id,
                  name: companyName || channelName || '-',
                  isFirst: index === 0,
                  isLast: index === customerData.length - 1,
                  customerId: customerId,
                }),
              ) || [],
          },
        ];
      } else if (channelType?.includes('TH')) {
        const threadsData = searchTerm
          ? searchResponse?.data?.groupsAndIssueThreads
          : threadList;
        const threads =
          threadsData?.map(({ id, channelName }) => ({
            id: id,
            name: channelName || '-',
          })) || [];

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
                  isLast: index === threads.length - 6,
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
      customerThreads,
      searchResponse.data?.customerThreads,
      searchResponse.data?.groupsAndIssueThreads,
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
            (threadName) => threadName !== name,
          );
        } else {
          if (!updatedThreads.includes(name)) {
            updatedThreads.push(name);
          }
        }
        return updatedThreads.join(', ');
      });
    };

    const renderContent = () => {
      if (searchTerm) {
        if (searchResponse?.isFetching || searchResponse?.isLoading) {
          return (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].secondaryTextBlack}
              style={[globalStyles.mT20]}
            />
          );
        } else if (
          channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
          isEmpty(searchResponse?.currentData?.customerThreads)
        ) {
          return <SearchEmptyView />;
        } else if (
          channelType !== ChannelTypeEnum.CUSTOMERTHREAD &&
          isEmpty(searchResponse?.data?.groupsAndIssueThreads)
        ) {
          return <SearchEmptyView />;
        }
      }

      return (
        <ThreadMemberList
          selectedIds={selectedIds}
          onItemPress={onItemPress}
          showSpace={list.length - 1}
          list={list}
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
        }}
        requireSearchBar
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => {
          setSelectedIds([]);
          setSelectedThreads('');
          forwardMessage(selectedIds);
          closeModal();
        }}
      />
    );
  },
);

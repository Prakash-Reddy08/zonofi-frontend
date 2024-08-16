import {
  ChannelTypeEnum,
  RecentSearchTypes,
  dispatch,
  getAllThreads,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ModalWrapper,
  SearchEmptyView,
  ThreadMemberItem,
  ThreadMemberList,
} from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../../constants';
import { Item } from 'react-native-paper/lib/typescript/components/List/List';

interface CustomerSelectionModalProps {}
export const CustomerSelectionModal = React.forwardRef(
  (props: CustomerSelectionModalProps, ref: Ref<BottomSheetModal>) => {
    const allThreads = Object.values(useAppSelector(getAllThreads));
    const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
    const [selectedThreads, setSelectedThreads] = React.useState('');
    const searchTerm = useAppSelector(getSearchKey);
    const closeModal = () => {
      ref.current?.close();
    };

    const customerThread = React.useMemo(
      () =>
        allThreads
          .filter((th) => th.type === ChannelTypeEnum.CUSTOMERTHREAD)
          .sort(
            (a, b) =>
              Number(b.latestMessageTimeToken || '0') -
              Number(a.latestMessageTimeToken || '0')
          ),
      [allThreads]
    );

    const list: { title: string; data: ThreadMemberItem[] }[] =
      React.useMemo(() => {
        const filteredThreads = searchTerm
          ? customerThread.filter((item) =>
              item?.channelName
                ?.toLowerCase()
                ?.includes(searchTerm?.toLowerCase())
            )
          : customerThread;

        const data = filteredThreads?.map(({ id, channelName }, index) => ({
          id: id,
          name: channelName || '-',
          isFirst: index === 0,
          isLast: index === data.length - 1,
        }));

        return data.length > 5
          ? [
              {
                title: Strings.RECENT_THREADS,
                data: data.slice(0, 5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === 4,
                })),
              },
              {
                title: Strings.OTHERS,
                data: data.slice(5).map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === data.length - 6,
                })),
              },
            ]
          : [
              {
                title: Strings.THREADS,
                data: data.map((th, index) => ({
                  ...th,
                  isFirst: index === 0,
                  isLast: index === data.length - 1,
                })),
              },
            ];
      }, [customerThread, searchTerm]);

    const onItemPress = (id: string) => {
      // Check if the ID is already selected
      const isSelected = selectedIds.includes(id);

      // Update selectedIds
      if (isSelected) {
        setSelectedIds([]);
      } else {
        setSelectedIds([id]);
      }
    };
    const handleListEnd = () => {};
    const renderContent = () => {
      if (!!searchTerm && list[0]?.data?.length === 0) {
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
        title={Strings.NEXT}
        leftText={Strings.CLOSE}
        onLeftPress={() => {
          setSelectedIds([]);

          closeModal();
        }}
        selectedThreads={selectedThreads}
        recentSearchTypes={RecentSearchTypes.THREADS}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
      />
    );
  }
);

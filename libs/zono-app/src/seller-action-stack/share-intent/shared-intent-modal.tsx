import React, { ReactNode, Ref, forwardRef, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  BottomSheetModalWrapper,
  SVGS,
  SearchEmptyView,
  SharedIntentView,
  Strings,
  ThreadMemberItem,
  ThreadMemberList,
  Toast,
  ZONOAPPROUTES,
  colors,
  getDocTypeIcon,
  getFileExtension,
  globalStyles,
  useFetchChannelDetails,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import Icon from 'react-native-easy-icon';
import { StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  ChannelTypeEnum,
  ErrorVariants,
  RecentSearchTypes,
  SharedIntent,
  dispatch,
  getAllThreads,
  getSearchKey,
  getSelectedPrincipalAccount,
  getSharedIntent,
  getWorkspaceId,
  showToast,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { ThreadSelectionView } from './thread-selection-view';
import { useNavigation } from '@react-navigation/native';

interface SharedIntentModalProps {}

export const SharedIntentModal = forwardRef(
  (props: SharedIntentModalProps, ref: Ref<BottomSheetModal>) => {
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const sharedIntent = useAppSelector(getSharedIntent);
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], [sharedIntent?.uri]);
    const [selectedTab, setSelectedTab] = React.useState(0);
    const workSpaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const navigation = useNavigation();
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref.current?.close();
    };

    const pagerViewRef = React.useRef<PagerView>();
    const allThreads = Object.values(useAppSelector(getAllThreads));
    const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
    const searchTerm = useAppSelector(getSearchKey);
    const [sharedViewHeight, setSharedViewHeight] = React.useState(
      ACTUAL_HEIGHT * 0.4
    );
    const onUpdateSharedViewHeight = (h: number) => {
      setSharedViewHeight(h);
    };
    const { fetchChannelDetails } = useFetchChannelDetails();
    const onThreadPress = ({ id }) => {
      // setLoadingUserId(id);
      // setLoader(true);
      const sellerWorkspaceID =
        selectedPrincipal.principalWorkspaceId || workSpaceId;
      fetchChannelDetails(
        id,
        workSpaceId,
        sellerWorkspaceID,
        () => {
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
            params: {
              customerId: id,
              isFromSharedIntent: true,
            },
          });
        },
        () => {
          dispatch(
            showToast({
              message: 'Failed To fetch channel info',
              type: ErrorVariants.DANGER,
              canDisplay: true,
              responseStatus: '',
            })
          );
        }
      );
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
    console.log('all threads => ', allThreads);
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
          isLast: index === filteredThreads.length - 1,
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

    const onRightPress = () => {
      if (selectedIds.length) {
        const selectedThread = customerThread?.find(
          (thread) => thread.id === selectedIds?.[0]
        );
      }
    };
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        topInset={statusBarHeight}
        onDismiss={onClose}
        onBackdropPress={onClose}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <PagerView
            initialPage={0}
            ref={pagerViewRef}
            scrollEnabled={true}
            // onLayout={}
            style={[
              {
                height:
                  selectedTab === 0 ? sharedViewHeight : ACTUAL_HEIGHT * 0.8,
              },
            ]}
            // style={globalStyles.flex1}
            useNext={false}
            onPageSelected={(e) => {
              setSelectedTab(e.nativeEvent.position);
            }}
          >
            <SharedIntentView
              key={1}
              onClose={onClose}
              sharedIntent={sharedIntent}
              onUpdateHeight={onUpdateSharedViewHeight}
              onPressItem={() => {
                pagerViewRef?.current?.setPage(1);
              }}
            />
            <ThreadSelectionView
              key={2}
              title={Strings.UPLOAD_INVOICE}
              leftText={Strings.CLOSE}
              rightText={Strings.NEXT}
              onLeftPress={() => {
                setSelectedIds([]);
                pagerViewRef.current?.setPage(0);
              }}
              onRightPress={onRightPress}
              recentSearchTypes={RecentSearchTypes.THREADS}
              onCrossIconPress={() => {
                dispatch(updateSearchKey(''));
              }}
              content={renderContent()}
            />
          </PagerView>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

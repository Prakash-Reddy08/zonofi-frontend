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
  SharedIntentActionType,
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
    const [selectedTab, setSelectedTab] = React.useState(0);
    const [actionType, setActionType] = React.useState<SharedIntentActionType>(
      SharedIntentActionType.SEND_IMAGE
    );

    const onUploadInvoice = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
        params: {
          customerId: getChannelDetailsResponse?.data?.customerId,
          isFromSharedIntent: true,
        },
      });
      onClose?.();
      setSelectedIds([]);
    };
    const onCreateOrder = () => {
      // onClose?.();
      setSelectedIds([]);
    };

    const onSendAsImage = () => {
      // onClose?.();
      setSelectedIds([]);
    };

    const actionDetails = React.useMemo(() => {
      switch (actionType) {
        case SharedIntentActionType.CREATE_ORDER:
          return {
            title: Strings.CREATE_ORDER,
            subtitle: Strings.CUSTOMER_THREAD_SELECT_TEXT_X.replace(
              'X',
              'create order'
            ),
            onAction: onCreateOrder,
          };
        case SharedIntentActionType.UPLOAD_INVOICE:
          return {
            title: Strings.UPLOAD_INVOICE,
            subtitle: Strings.CUSTOMER_THREAD_SELECT_TEXT_X.replace(
              'X',
              'upload invoce'
            ),
            onAction: onUploadInvoice,
          };
        case SharedIntentActionType.SEND_IMAGE:
          return {
            title: Strings.SEND_AS_IMAGE,
            subtitle: Strings.CUSTOMER_THREAD_SELECT_TEXT_X.replace(
              'X',
              'send image'
            ),
            onAction: onSendAsImage,
          };
      }
    }, [actionType]);

    const snapPoints = useMemo(
      () => [selectedTab == 0 ? '62%' : '90%'],
      [selectedTab]
    );
    const activeOffsetY = [-300, 300];
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const navigation = useNavigation();

    const onClose = () => {
      ref.current?.close();
    };

    const pagerViewRef = React.useRef<PagerView>();
    const allThreads = Object.values(useAppSelector(getAllThreads));
    const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
    const searchTerm = useAppSelector(getSearchKey);

    const { fetchChannelDetails, getChannelDetailsResponse } =
      useFetchChannelDetails();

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
          listBackgroundColor={colors['lightTheme'].white}
        />
      );
    };

    const onRightPress = () => {
      if (selectedIds.length) {
        const selectedThread = customerThread?.find(
          (thread) => thread.id === selectedIds?.[0]
        );
        const sellerworkspaceId =
          selectedPrincipal?.principalWorkspaceId || workspaceId;

        fetchChannelDetails(
          selectedThread?.id,
          workspaceId,
          sellerworkspaceId,
          actionDetails.onAction,
          actionDetails.onAction
        );
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        topInset={statusBarHeight}
        onDismiss={onClose}
        onBackdropPress={onClose}
        activeOffsetY={activeOffsetY}
        backgroundStyle={{
          backgroundColor:
            selectedTab === 0
              ? colors['lightTheme'].background
              : colors['lightTheme'].white,
        }}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <PagerView
            scrollEnabled={false}
            initialPage={0}
            ref={pagerViewRef}
            style={globalStyles.flex1}
            useNext={false}
            onPageSelected={(e) => {
              setSelectedTab(e.nativeEvent.position);
            }}
          >
            <SharedIntentView
              key={1}
              onClose={onClose}
              sharedIntent={sharedIntent}
              onPressItem={(actionType: SharedIntentActionType) => {
                setActionType(actionType);
                pagerViewRef?.current?.setPage(1);
              }}
            />
            <ThreadSelectionView
              key={2}
              title={actionDetails.title}
              subTitle={actionDetails.subtitle}
              leftText={Strings.BACK}
              rightText={Strings.NEXT}
              isEnableRightPress={Boolean(selectedIds.length)}
              loading={getChannelDetailsResponse.isLoading}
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

import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import {
  ChannelTypeEnum,
  ErrorVariants,
  RecentSearchTypes,
  dispatch,
  getAllThreads,
  getCurrentChannel,
  getSearchKey,
  getSelectedPrincipalAccount,
  getSharedIntent,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCurrentChannel,
  updateSearchKey,
  updateUnreadMessageCount,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import {
  BottomSheetModalWrapper,
  SearchEmptyView,
  SharedIntentActionType,
  SharedIntentView,
  Strings,
  ThreadMemberItem,
  ThreadMemberList,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { Ref, forwardRef, useMemo } from 'react';
import ImagePicker from 'react-native-image-crop-picker';
import PagerView from 'react-native-pager-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThreadSelectionView } from './thread-selection-view';
import { getPresignedUrl, usePublishMessage } from '@zonofi/chats-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {
  FileUploadOutput,
  Media,
  MessagePayload,
  MessageType,
  UploadToS3,
} from '@zonofi/common';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
interface SharedIntentModalProps {}

export const SharedIntentModal = forwardRef(
  (props: SharedIntentModalProps, ref: Ref<BottomSheetModal>) => {
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const user = useAppSelector(getUserData);
    const sharedIntent = useAppSelector(getSharedIntent);
    const workspaceId = useAppSelector(getWorkspaceId);
    const currentChannel = useAppSelector(getCurrentChannel);
    const [selectedTab, setSelectedTab] = React.useState(0);
    const { publishMessage } = usePublishMessage();
    const [actionType, setActionType] = React.useState<SharedIntentActionType>(
      SharedIntentActionType.SEND_IMAGE
    );

    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const navigation = useNavigation();

    const activeOffsetY = [-300, 300];
    const onClose = () => {
      ref.current?.close();
    };
    const snapPoints = useMemo(
      () => [selectedTab == 0 ? '62%' : '90%'],
      [selectedTab]
    );

    const pagerViewRef = React.useRef<PagerView>();
    const allThreads = Object.values(useAppSelector(getAllThreads));
    const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
    const searchTerm = useAppSelector(getSearchKey);
    const [isRightPressLoading, setIsRightPressLoading] = React.useState(false);
    const [fetchChannelDetails, getChannelDetailsResponse] =
      useLazyGetChannelDetailsQuery();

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

    const onUploadInvoice = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
        params: {
          customerId: getChannelDetailsResponse?.data?.customerId,
          isFromSharedIntent: true,
        },
      });
      onClose();
      setSelectedIds([]);
    };
    const onCreateOrder = () => {
      setIsRightPressLoading(true);
      ImagePicker.openCropper({
        path: sharedIntent.uri,
        mediaType: 'photo',
        cropping: true,
      })
        .then((res) => {
          onClose();
          setIsRightPressLoading(false);
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.ORDER_PROCESS_SCREEN,
            params: {
              fileSource: res?.path,
              contentType: res?.mime,
            },
          });
        })
        .catch((error) => {
          onClose();
          console.log(error);
          setIsRightPressLoading(false);
          dispatch(
            showToast({
              type: ErrorVariants.DANGER,
              message: 'Something went wrong please try again!',
              canDisplay: true,
              responseStatus: '',
            })
          );
        });
      setSelectedIds([]);
    };

    const onSendAsImage = () => {
      setIsRightPressLoading(false), setSelectedIds([]);
      onClose();
    };

    // const onSendAsImage1 = async () => {
    //   setIsRightPressLoading(true);

    //   try {
    //     console.log('handleFileChange sharedIntent => ', sharedIntent);
    //     const fileStats = await ReactNativeBlobUtil.fs.stat(sharedIntent?.uri);
    //     console.log('fileStats => ', fileStats);
    //     const fileUri = sharedIntent?.uri;
    //     const fileName = fileStats.filename || 'unknown';
    //     const fileSize = fileStats.size;
    //     const lastModified = fileStats.lastModified || Date.now();

    //     // Get file data as base64
    //     const fileData = await ReactNativeBlobUtil.fs.readFile(
    //       sharedIntent?.uri,
    //       'base64'
    //     );

    //     const file: File = {
    //       uri: fileUri,
    //       name: fileName,
    //       type: sharedIntent.type,
    //       size: fileSize,
    //       lastModified,
    //     } as any;

    //     const fileUploadOutput: FileUploadOutput = {
    //       uri: fileUri,
    //       name: fileName,
    //       file: file,
    //       lastModified,
    //       size: fileSize,
    //       data: fileData,
    //       type: sharedIntent.type,
    //     };
    //     const channel = customerThread?.find(
    //       (thread) => thread.id === selectedIds?.[0]
    //     );

    //     const messageId = uuidv4() as string;
    //     const files: Media[] = [];
    //     const fileId = uuidv4();
    //     const fileInfo = {
    //       _id: fileId,
    //       name: file.name,
    //       cntType: file.type,
    //     };
    //     const presignedUrl = await getPresignedUrl(
    //       channel.id,
    //       messageId,
    //       fileInfo,
    //       'put'
    //     );
    //     const uploadFile = {
    //       type: fileUploadOutput.type,
    //       uri: fileUploadOutput.uri as string,
    //     };
    //     await UploadToS3(presignedUrl, uploadFile);
    //     files.push({ ...fileInfo, _id: fileId });

    //     let message = {
    //       _id: messageId,
    //       text: '',
    //       type: MessageType.MEDIA,
    //       sId: user.id,
    //       cId: channel.id,
    //       cAt: moment().valueOf(),
    //       user: {
    //         firstName: user?.firstName,
    //         lastName: user?.lastName,
    //         mobile: user?.mobile,
    //         email: user?.email,
    //         id: user?.id,
    //       },
    //       chnType: channel.channelType,
    //       _v: 2,
    //     } as MessagePayload;
    //     message = { ...message, media: files };
    //     publishMessage(channel.id, message)
    //       .then(() => {
    //         onClose();
    //         console.log('image success');
    //         // @ts-ignore
    //         navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
    //           screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    //         });
    //         setIsRightPressLoading(false);
    //         setSelectedIds([]);
    //       })
    //       .catch(() => {
    //         console.log('image error');
    //         setIsRightPressLoading(false);
    //         setSelectedIds([]);
    //       });
    //   } catch (error) {
    //     console.error('Error getting file data:', error);
    //     setSelectedIds([]);
    //     setIsRightPressLoading(false);
    //   }
    // };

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
    }, [actionType, sharedIntent, selectedIds]);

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
        const sellerWorkspaceId =
          selectedPrincipal?.principalWorkspaceId || workspaceId;

        fetchChannelDetails({
          channelId: selectedThread?.id,
          workspaceId,
          sellerWorkspaceId,
        });
      }
    };

    React.useEffect(() => {
      if (
        getChannelDetailsResponse.isSuccess &&
        !getChannelDetailsResponse.isFetching
      ) {
        const foundChannelId = customerThread?.find(
          (thread) => thread.id === selectedIds?.[0]
        )?.id;
        dispatch(updateCurrentChannel(foundChannelId));
        dispatch(updateUnreadMessageCount({ [foundChannelId]: { count: 0 } }));
        actionDetails.onAction();
      }
      if (getChannelDetailsResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            responseStatus: 'Error',
            message: 'Something went wrong!',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }, [getChannelDetailsResponse]);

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
              loading={
                getChannelDetailsResponse.isFetching ||
                getChannelDetailsResponse.isLoading ||
                isRightPressLoading
              }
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

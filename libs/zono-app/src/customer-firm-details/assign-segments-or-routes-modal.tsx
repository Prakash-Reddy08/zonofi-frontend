import { StyleSheet, View } from 'react-native';
import { forwardRef, Ref, useEffect, useMemo, useRef, useState } from 'react';
import { BottomSheetModalWrapper } from '../common';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { AssignSegmentsModalHeader } from './assign-segments-modal-header';
import {
  CustomerSegment,
  dispatch,
  ErrorVariants,
  Folder,
  getUserData,
  getWorkspaceId,
  showToast,
  useAddChannelMemberMutation,
  useAppSelector,
  useLazyGetChannelsQuery,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import { AddSegmentsTreeFilter } from './add-segments-tree-filter';
import { ActivityIndicator } from 'react-native-paper';
import { Strings } from '../locales';

export type TagGroup = {
  title: string;
  data: CustomerSegment[];
};

interface AssignSegmentsOrRoutesModalProps {
  backdrop: boolean;
  onBackDropClick: (isReFetch?: boolean) => void;
  customerId: string;
  title: string;
  addedChannelData: TagGroup[];
}

export const AssignSegmentsOrRoutesModal = forwardRef(
  (props: AssignSegmentsOrRoutesModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackDropClick, customerId, title, addedChannelData } = props;
    const { inviteId, id } = useAppSelector(getUserData);
    const workspaceId = useAppSelector(getWorkspaceId);
    const snapPoints = useMemo(() => ['90%'], []);
    const [routes, setRoutes] = useState<Folder>();
    const [customerSegments, setCustomerSegments] = useState<Folder>();
    const [selectedChannelIds, setSelectedChannelIds] = useState<string[]>([]);
    const [alreadySelectedChannelIds, setAlreadySelectedChannelIds] = useState<
      string[]
    >([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
    const [addChannelMembers, addChannelMembersResponse] =
      useAddChannelMemberMutation();
    const [removeChannelMembers, removeChannelMembersResponse] =
      useRemoveChannelMemberMutation();
    const [searchText, setSearchText] = useState<string>('');
    const isClearRef = useRef(false);

    useEffect(() => {
      setSelectedChannelIds(
        addedChannelData
          .filter((section) => section.title === title)
          .flatMap((section) => section.data.map((item) => item.id)),
      );
      setAlreadySelectedChannelIds(
        addedChannelData
          .filter((section) => section.title === title)
          .flatMap((section) => section.data.map((item) => item.id)),
      );
      if (getChannelsAPIResponse.isSuccess && getChannelsAPIResponse.data) {
        const routesFolder = getChannelsAPIResponse.data.folders.find(
          (f) => f.name === 'routes',
        );
        const customerSegmentFolder = getChannelsAPIResponse.data.folders.find(
          (f) => f.name === 'customer_segment',
        );
        if (routesFolder) {
          setRoutes(routesFolder);
        }
        if (customerSegmentFolder) {
          setCustomerSegments(customerSegmentFolder);
        }
      }
    }, [getChannelsAPIResponse]);

    useEffect(() => {
      getChannelsAPI({
        inviteId,
        workspaceId,
        sellerWorkspaceId: workspaceId,
      });
    }, [title]);

    const filterFolderByName = (
      folder: Folder,
      searchString: string,
    ): Folder | undefined => {
      const filteredChannels =
        folder.channels?.filter((channel) =>
          channel.channelName
            .toLowerCase()
            .includes(searchString.toLowerCase()),
        ) || [];

      const filteredSubFolders =
        folder.subFolders
          ?.map((subFolder) => filterFolderByName(subFolder, searchString))
          .filter(
            (subFolder): subFolder is Folder => subFolder !== undefined,
          ) || [];

      if (
        folder.name.toLowerCase().includes(searchString.toLowerCase()) ||
        filteredChannels.length > 0 ||
        filteredSubFolders.length > 0
      ) {
        return {
          ...folder,
          channels: filteredChannels,
          subFolders: filteredSubFolders,
        };
      }

      return undefined;
    };

    useEffect(() => {
      if (isClearRef.current) {
        isClearRef.current = false;

        const routesFolder = getChannelsAPIResponse.data?.folders.find(
          (f) => f.name === 'routes',
        );
        const customerSegmentFolder = getChannelsAPIResponse.data?.folders.find(
          (f) => f.name === 'customer_segment',
        );
        if (!searchText) {
          if (routesFolder) {
            setRoutes(routesFolder);
          }
          if (customerSegmentFolder) {
            setCustomerSegments(customerSegmentFolder);
          }
        } else {
          if (routesFolder) {
            const filteredRoutes = filterFolderByName(routesFolder, searchText);
            setRoutes(filteredRoutes);
          }
          if (customerSegmentFolder) {
            const filteredSegments = filterFolderByName(
              customerSegmentFolder,
              searchText,
            );
            setCustomerSegments(filteredSegments);
          }
        }
        return;
      }

      const timeout = setTimeout(() => {
        const routesFolder = getChannelsAPIResponse.data?.folders.find(
          (f) => f.name === 'routes',
        );
        const customerSegmentFolder = getChannelsAPIResponse.data?.folders.find(
          (f) => f.name === 'customer_segment',
        );
        if (!searchText) {
          if (routesFolder) {
            setRoutes(routesFolder);
          }
          if (customerSegmentFolder) {
            setCustomerSegments(customerSegmentFolder);
          }
        } else {
          if (routesFolder) {
            const filteredRoutes = filterFolderByName(routesFolder, searchText);
            setRoutes(filteredRoutes);
          }
          if (customerSegmentFolder) {
            const filteredSegments = filterFolderByName(
              customerSegmentFolder,
              searchText,
            );
            setCustomerSegments(filteredSegments);
          }
        }
      }, 300);

      return () => clearTimeout(timeout);
    }, [searchText]);

    const onSearchTextChange = (text: string, isClear: boolean = false) => {
      if (isClear) {
        isClearRef.current = true;
      }
      setSearchText(text);
    };

    useEffect(() => {
      if (addChannelMembersResponse.isSuccess) {
        const newChannelIds = selectedChannelIds.filter(
          (id) => !alreadySelectedChannelIds.includes(id),
        );
        dispatch(
          showToast({
            message: `${newChannelIds.length} ${title} Assigned Successfully`,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          }),
        );
        setAlreadySelectedChannelIds((prev) => [...prev, ...newChannelIds]);
        onBackDropClick(true);
        setLoading(false);
      }
    }, [addChannelMembersResponse]);

    useEffect(() => {
      if (removeChannelMembersResponse.isSuccess) {
        const unselectedChannelIds = alreadySelectedChannelIds.filter(
          (id) => !selectedChannelIds.includes(id),
        );
        dispatch(
          showToast({
            message: `${unselectedChannelIds.length} ${title} removed Successfully`,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          }),
        );
        setAlreadySelectedChannelIds((prev) =>
          prev.filter((id) => !unselectedChannelIds.includes(id)),
        );
        onBackDropClick(true);
        setLoading(false);
      }
    }, [removeChannelMembersResponse]);

    const addMembersAndCustomersToChannel = async () => {
      try {
        setLoading(true);
        const newChannelIds = selectedChannelIds.filter(
          (id) => !alreadySelectedChannelIds.includes(id),
        );
        const unselectedChannelIds = alreadySelectedChannelIds.filter(
          (id) => !selectedChannelIds.includes(id),
        );
        const addMemberPayload = newChannelIds.map((channelId) => ({
          channelId,
          workspaceId,
          inviteId,
          customerIds: [customerId],
          sellerWorkspaceId: workspaceId,
          members: [],
          userId: id,
        }));

        const removeMemberPayload = unselectedChannelIds.map((channelId) => ({
          channelId,
          workspaceId,
          inviteId,
          customerIds: [customerId],
          sellerWorkspaceId: workspaceId,
          memberIds: [],
          userId: id,
          showToast: false,
        }));

        await Promise.all([
          ...addMemberPayload.map(addChannelMembers),
          ...removeMemberPayload.map(removeChannelMembers),
        ]);
      } catch (error) {
        console.error('Error updating channel members:', error);
        // Optionally handle error state here
      } finally {
        setLoading(false);
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        onBackdropPress={() => {
          onSearchTextChange('', true);
          setSelectedChannelIds(
            addedChannelData
              .filter((section) => section.title === title)
              .flatMap((section) => section.data.map((item) => item.id)),
          );
          setAlreadySelectedChannelIds(
            addedChannelData
              .filter((section) => section.title === title)
              .flatMap((section) => section.data.map((item) => item.id)),
          );
          onBackDropClick();
        }}
        enablePanDownToClose={false}
        onBackAction={() => {
          onSearchTextChange('', true);
          onBackDropClick();
        }}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].cloudedPearl,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <AssignSegmentsModalHeader
            isContainerFlex={false}
            onClose={() => {
              onBackDropClick();
              onSearchTextChange('', true);
              setSelectedChannelIds(
                addedChannelData
                  .filter((section) => section.title === title)
                  .flatMap((section) => section.data.map((item) => item.id)),
              );
              setAlreadySelectedChannelIds(
                addedChannelData
                  .filter((section) => section.title === title)
                  .flatMap((section) => section.data.map((item) => item.id)),
              );
            }}
            headerText={
              title === Strings.ROUTES
                ? Strings.ASSIGN_ROUTES
                : Strings.ASSIGN_SEGMENTS
            }
            headerStyle={{ minWidth: ACTUAL_WIDTH * 0.4 }}
            containerStyle={[
              {
                borderBottomWidth: 0,
                paddingBottom: 0,
              },
            ]}
            isRightBtn={true}
            rightBtnText={Strings.SAVE}
            subHeaderText={`${selectedChannelIds.length} ${Strings.SELECTED}`}
            onSearchTextChange={onSearchTextChange}
            searchText={searchText}
            searchPlaceholder={
              title === Strings.ROUTES
                ? Strings.SEARCH_ROUTES
                : Strings.SEARCH_SEGMENTS
            }
            onPressRightBtn={addMembersAndCustomersToChannel}
          />
          <View
            style={[
              globalStyles.flex1,
              globalStyles.mT16,
              globalStyles.mH16,
              globalStyles.borderRdTop12,
              globalStyles.flexGrow1,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <AddSegmentsTreeFilter
              folders={
                title === Strings.ROUTES
                  ? routes?.subFolders || []
                  : customerSegments?.subFolders || []
              }
              channels={
                title === Strings.ROUTES
                  ? routes?.channels
                  : customerSegments?.channels
              }
              selectedChannelIds={selectedChannelIds || []}
              alreadySelectedChannelIds={alreadySelectedChannelIds}
              toggleChecked={(id, value) => {
                setSelectedChannelIds((prevSelected) => {
                  if (value) {
                    return [...prevSelected, id]; // Add to selection
                  } else {
                    return prevSelected.filter((channelId) => channelId !== id); // Remove from selection
                  }
                });
              }}
              title={title}
              loading={loading}
              isRoot={true}
            />
          </View>
        </BottomSheetView>
        {loading && (
          <View
            style={[
              {
                ...StyleSheet.absoluteFillObject,
              },
              globalStyles.alCentJcCenter,
              globalStyles.zIndex9999,
            ]}
            pointerEvents="auto" // ensures touches don’t pass through
          >
            <ActivityIndicator
              color={colors['lightTheme'].brandiesBlue}
              animating
              size={'small'}
              style={[globalStyles.flex1, globalStyles.alCentJcCenter]}
            />
          </View>
        )}
      </BottomSheetModalWrapper>
    );
  },
);

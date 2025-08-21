import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { BottomSheetModalWrapper } from '../common';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  TreeFilterInputItem,
  TreeFilterKeys,
  useAddGroupMemberMutation,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import { AssignRouteSegmentHeader } from './assign-route-segment-header';
import { TreeFilter } from '../smart-filter/tree-filter';
import { View } from 'react-native';
import {
  buildGroupTree,
  collectSelectedGroupChild,
  filterTreeBySearchKey,
} from './helper';

interface AssignSegmentsOrRoutesModalProps {
  type: string;
  onClose: () => void;
  refetchData?: () => void;
}

export const AssignSegmentsOrRoutesModal = forwardRef(
  (props: AssignSegmentsOrRoutesModalProps, ref: Ref<BottomSheetModal>) => {
    const { type, onClose, refetchData } = props;
    const workspaceId = useAppSelector(getWorkspaceId);
    const channel = useAppSelector(getCurrentChannel);
    const searchKey = useAppSelector(getSearchKey);

    const [routeSegmentList, setRouteSegmentList] =
      useState<TreeFilterInputItem | null>(null);
    const [selectedItemsState, setSelectedItemsState] = useState<
      { id: string; value: string }[]
    >([]);
    const [assignLoading, setAssignLoading] = useState(false);

    const snapPoints = useMemo(() => ['90%'], []);

    const [getAllRouteSegments, allRoutesSegmentsResponse] =
      useLazyGetAllGroupsQuery();
    const [addGroupMember] = useAddGroupMemberMutation();

    useEffect(() => {
      getAllRouteSegments({
        sellerWorkspaceId: workspaceId,
        customerGroupType: type === 'Route' ? 'ROUTE' : 'SEGMENT',
      });
    }, [type]);

    useEffect(() => {
      if (
        allRoutesSegmentsResponse.isSuccess &&
        allRoutesSegmentsResponse.data
      ) {
        const tree = buildGroupTree(allRoutesSegmentsResponse.data.folders);
        const finalData: TreeFilterInputItem = {
          applyParent: false,
          value: tree,
        };

        setRouteSegmentList(finalData);
      }
    }, [allRoutesSegmentsResponse]);

    const filteredRouteSegmentList = useMemo(() => {
      if (!routeSegmentList || !searchKey) return routeSegmentList?.value ?? [];
      return filterTreeBySearchKey(routeSegmentList.value, searchKey);
    }, [routeSegmentList, searchKey]);

    const onAssignPress = async () => {
      setAssignLoading(true);

      try {
        await Promise.allSettled(
          selectedItemsState.map((item) =>
            addGroupMember({
              sellerWorkspaceId: workspaceId,
              groupId: item.id,
              body: { customerIds: [channel?.customerId as string] },
            }).unwrap()
          )
        );
      } finally {
        setAssignLoading(false);
        onClose();
        setSelectedItemsState([]);
        refetchData?.();
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableOverDrag={false}
        onBackdropPress={onClose}
        enablePanDownToClose={false}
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
          <AssignRouteSegmentHeader
            type={type}
            onClose={() => {
              setSelectedItemsState([]);
              setRouteSegmentList(null);
              onClose();
            }}
            onAssignPress={onAssignPress}
            selectedItemsCount={selectedItemsState?.length}
            hideAssign={selectedItemsState.length === 0}
            assignLoading={assignLoading}
          />

          <View
            style={[
              globalStyles.flex1,
              globalStyles.m16,
              globalStyles.pH16,
              globalStyles.pV20,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TreeFilter
              filterKey={
                type === 'Route'
                  ? TreeFilterKeys.Routes
                  : TreeFilterKeys.Segments
              }
              onItemPress={(_, updatedData) => {
                setRouteSegmentList(updatedData);
                const selectedItems = collectSelectedGroupChild(
                  updatedData?.value
                );
                setSelectedItemsState(selectedItems);
              }}
              applyParent={false}
              value={filteredRouteSegmentList}
              showTitle={false}
              expandAll={true}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

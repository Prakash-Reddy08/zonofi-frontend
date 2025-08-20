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
  FolderItem,
  TreeFilterInputItem,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';
import { AssignRouteSegmentHeader } from './assign-route-segment-header';
import { TreeFilter } from '../smart-filter/tree-filter';
import { View } from 'react-native';

interface AssignSegmentsOrRoutesModalProps {
  type: string;
  onClose: () => void;
}

interface TreeNode {
  id: string;
  value: string;
  selected: boolean;
  data?: TreeNode[];
}

const buildTree = (folders: FolderItem[]): TreeNode[] =>
  folders.map((folder) => {
    const children: TreeNode[] = [
      ...buildTree(folder.subFolders),
      ...folder.customerGroups.map((cg) => ({
        id: cg.id,
        value: cg.name,
        selected: false,
      })),
    ];

    return {
      id: folder.id,
      value: folder.name,
      selected: false,
      ...(children.length > 0 ? { data: children } : {}),
    };
  });

export const AssignSegmentsOrRoutesModal = forwardRef(
  (props: AssignSegmentsOrRoutesModalProps, ref: Ref<BottomSheetModal>) => {
    const { type, onClose } = props;
    const workspaceId = useAppSelector(getWorkspaceId);
    const searchKey = useAppSelector(getSearchKey);
    const [routeSegmentList, setRouteSegmentList] =
      useState<TreeFilterInputItem | null>(null);

    const snapPoints = useMemo(() => ['90%'], []);

    const [getAllRouteSegments, allRoutesSegmentsResponse] =
      useLazyGetAllGroupsQuery();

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
        const tree = buildTree(allRoutesSegmentsResponse.data.folders);
        const finalData: TreeFilterInputItem = {
          applyParent: false,
          value: tree,
        };

        setRouteSegmentList(finalData);
      }
    }, [allRoutesSegmentsResponse]);

    const onAssignPress = () => {};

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
            onClose={onClose}
            onAssignPress={onAssignPress}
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
              }}
              applyParent={false}
              value={routeSegmentList?.value ?? []}
              showTitle={false}
              expandAll={true}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

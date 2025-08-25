import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModalWrapper, Text } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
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
import {
  buildGroupTree,
  collectSelectedGroupChild,
  filterTreeBySearchKey,
} from './helper';
import { isEmpty } from 'lodash';
import { SVGS } from '../assets';
import { Strings } from '../locales';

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
    const [getAllRouteLoader, setGetAllRouteLoader] = useState(true);
    const [assignLoading, setAssignLoading] = useState(false);

    const snapPoints = useMemo(() => ['94%'], []);

    const [getAllRouteSegments, allRoutesSegmentsResponse] =
      useLazyGetAllGroupsQuery();
    const [addGroupMember] = useAddGroupMemberMutation();

    const fetchRouteSegments = () => {
      getAllRouteSegments({
        sellerWorkspaceId: workspaceId,
        customerGroupType: type === 'Route' ? 'ROUTE' : 'SEGMENT',
      });
    };

    useEffect(() => {
      fetchRouteSegments();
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
        setTimeout(() => {
          setGetAllRouteLoader(false);
        }, 100);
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
            }).unwrap(),
          ),
        );
      } finally {
        setAssignLoading(false);
        handleClose();
        refetchData?.();
      }
    };

    const handleClose = () => {
      setSelectedItemsState([]);
      setRouteSegmentList(null);
      fetchRouteSegments();
      onClose();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableOverDrag={false}
        onBackdropPress={handleClose}
        enablePanDownToClose={false}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].cloudedPearl,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <AssignRouteSegmentHeader
            type={type}
            onClose={handleClose}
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
            {getAllRouteLoader ? (
              <View style={[globalStyles.alignItemsCenter]}>
                <ActivityIndicator
                  color={colors['lightTheme'].textPrimaryGrey}
                  size={'small'}
                />
              </View>
            ) : isEmpty(filteredRouteSegmentList) ? (
              <View style={[globalStyles.alignItemsCenter]}>
                {type === 'Route' ? <SVGS.NoRoutes /> : <SVGS.NoSegments />}
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mT16,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {type === 'Route'
                    ? Strings.NO_ROUTES_FOUND
                    : Strings.NO_SEGMENTS_FOUND}
                </Text>
              </View>
            ) : (
              <TreeFilter
                filterKey={
                  type === 'Route'
                    ? TreeFilterKeys.Routes
                    : TreeFilterKeys.Segments
                }
                onItemPress={(_, updatedData) => {
                  setRouteSegmentList(updatedData);
                  const selectedItems = collectSelectedGroupChild(
                    updatedData?.value,
                  );
                  setSelectedItemsState(selectedItems);
                }}
                applyParent={false}
                value={filteredRouteSegmentList}
                showTitle={false}
                expandAll={true}
              />
            )}
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  },
);

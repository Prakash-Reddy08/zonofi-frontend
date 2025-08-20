import { forwardRef, Ref, useEffect, useMemo } from 'react';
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
  CustomerGroupListItem,
} from '@zonofi/seller-rtk-store';
import { AssignRouteSegmentHeader } from './assign-route-segment-header';

interface AssignSegmentsOrRoutesModalProps {
  type: string;
  onClose: () => void;
}

export const AssignSegmentsOrRoutesModal = forwardRef(
  (props: AssignSegmentsOrRoutesModalProps, ref: Ref<BottomSheetModal>) => {
    const { type, onClose } = props;
    const workspaceId = useAppSelector(getWorkspaceId);
    const searchKey = useAppSelector(getSearchKey);

    const snapPoints = useMemo(() => ['90%'], []);

    const [getAllRouteSegments, allRoutesSegmentsResponse] =
      useLazyGetAllGroupsQuery();

    useEffect(() => {
      getAllRouteSegments({
        sellerWorkspaceId: workspaceId,
        customerGroupType: type === 'Route' ? 'ROUTE' : 'SEGMENT',
      });
    }, [type]);

    const getAllListItems = (
      folders: FolderItem[]
    ): CustomerGroupListItem[] => {
      let result: CustomerGroupListItem[] = [];

      return result;
    };

    useEffect(() => {
      if (
        allRoutesSegmentsResponse.isSuccess &&
        allRoutesSegmentsResponse.data
      ) {
        const allRoutes = getAllListItems(
          allRoutesSegmentsResponse?.data?.folders
        );

        const routesData = allRoutes?.map((eachRoute) => {
          return {
            id: eachRoute?.id,
            value: eachRoute?.customerCount?.toString(),
            label: eachRoute?.name,
          };
        });

        console.log('routesData=--==-=-=-<>>>', routesData);
      }
    }, [allRoutesSegmentsResponse]);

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
          <AssignRouteSegmentHeader type={type} onClose={onClose} />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

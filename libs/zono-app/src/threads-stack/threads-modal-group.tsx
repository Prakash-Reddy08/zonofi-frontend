import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BooleanFilterKeys,
  ChannelTypeEnum,
  EntityType,
  MobileSiftScreen,
  dispatch,
  getWorkspaceId,
  store,
  updateFilterLoader,
  updateMobileFiltersByScreen,
  useGetThreadFiltersMutation,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef, useEffect } from 'react';
import { FeedsModal } from '../bottom-navigation-stack';
import { SmartFilter } from '../smart-filter';
import { ThreadScreenModalRef } from '../types';
import { useNavigation } from '@react-navigation/native';
import { ChannelCustomType } from '@zonofi/chats-common';

interface ThreadsModalGroupProps {
  selectedTab: ChannelCustomType;
  filterScreen: MobileSiftScreen;
}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const { selectedTab, filterScreen } = props;

    const navigation = useNavigation();
    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    const [fetchThreadFilters, threadFiltersResponse] =
      useGetThreadFiltersMutation();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
      dispatch(updateFilterLoader(true));
      dispatch(
        updateMobileFiltersByScreen({
          screen: filterScreen,
          dataLoading: true,
          filter: {},
        })
      );
      const channelType =
        selectedTab === 'customerthread'
          ? 'C'
          : selectedTab === 'issuethread'
          ? ChannelTypeEnum.ISSUETHREAD
          : ChannelTypeEnum.GROUPTHREAD;

      fetchThreadFilters({
        workspaceId,
        body: {
          channelType,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }, [selectedTab]);

    useEffect(() => {
      if (threadFiltersResponse.isSuccess && threadFiltersResponse.data) {
        dispatch(updateFilterLoader(false));
      } else if (threadFiltersResponse.isError) {
        dispatch(updateFilterLoader(false));
      }
    }, [threadFiltersResponse]);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    return (
      <>
        <FeedsModal
          ref={feedsModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
          navigation={navigation}
        />
        <SmartFilter
          ref={filterRef}
          screen={filterScreen}
          booleanFilterFields={[BooleanFilterKeys.UnreadMessages]}
        />
      </>
    );
  }
);

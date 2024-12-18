import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BooleanInputItemOptions,
  ChannelTypeEnum,
  EntityType,
  ListInputItemOptions,
  TreeInputItemOptions,
  getWorkspaceId,
  store,
  useGetThreadFiltersMutation,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef, useEffect } from 'react';
import { FeedsModal } from '../bottom-navigation-stack';
import { RNSmartFilter } from '../smart-filter';
import { ThreadScreenModalRef, ThreadsTab } from '../types';

interface ThreadsModalGroupProps {
  isSales: boolean;
  navigation: any;
  selectedTab: number;
}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const { isSales, navigation, selectedTab } = props;

    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    const [fetchThreadFilters] = useGetThreadFiltersMutation();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
      const channelType =
        selectedTab === ThreadsTab.CUSTOMER
          ? 'C'
          : selectedTab === ThreadsTab.ISSUE
          ? ChannelTypeEnum.ISSUETHREAD
          : ChannelTypeEnum.GROUPTHREAD;
      if (selectedTab !== ThreadsTab.CHANNEL) {
        fetchThreadFilters({
          workspaceId,
          body: {
            channelType,
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      }
    }, [selectedTab]);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    const listInputItemOptions = React.useMemo(
      () =>
        selectedTab === ThreadsTab.CUSTOMER
          ? [
              ListInputItemOptions.threadCfa,
              ListInputItemOptions.threadTeamMembers,
              ListInputItemOptions.threadStatus,
              ListInputItemOptions.threadDivision,
            ]
          : selectedTab === ThreadsTab.ISSUE
          ? [
              ListInputItemOptions.issueType,
              ListInputItemOptions.customers,
              ListInputItemOptions.threadTeamMembers,
            ]
          : [],
      [selectedTab]
    );

    const treeInputItemOptions = React.useMemo(
      () =>
        selectedTab === ThreadsTab.CUSTOMER
          ? [
              TreeInputItemOptions.threadRoutes,
              TreeInputItemOptions.threadSegments,
            ]
          : [],
      [selectedTab]
    );

    return (
      <>
        <FeedsModal
          ref={feedsModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
          navigation={navigation}
        />
        <RNSmartFilter
          ref={filterRef}
          booleanInputItemOptions={[BooleanInputItemOptions.UnreadMessages]}
          listInputItemOptions={listInputItemOptions}
          treeInputItemOptions={treeInputItemOptions}
        />
      </>
    );
  }
);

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
import { ThreadScreenModalRef } from '../types';
import { useNavigation } from '@react-navigation/native';
import { ChannelCustomType } from '@zonofi/chats-common';

interface ThreadsModalGroupProps {
  selectedTab: ChannelCustomType;
}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const { selectedTab } = props;

    const navigation = useNavigation();
    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    const [fetchThreadFilters] = useGetThreadFiltersMutation();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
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

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    const listInputItemOptions = React.useMemo(
      () =>
        selectedTab === 'customerthread'
          ? [
              ListInputItemOptions.threadCfa,
              ListInputItemOptions.threadTeamMembers,
              ListInputItemOptions.threadStatus,
              ListInputItemOptions.threadDivision,
            ]
          : selectedTab === 'issuethread'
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
        selectedTab === 'customerthread'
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

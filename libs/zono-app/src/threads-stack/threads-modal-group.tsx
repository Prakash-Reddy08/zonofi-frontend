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
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef, useEffect, useState } from 'react';
import { FeedsModal } from '../bottom-navigation-stack';
import { SmartFilter } from '../smart-filter';
import { SmartFilterRef, ThreadScreenModalRef } from '../types';
import { useNavigation } from '@react-navigation/native';
import { ChannelCustomType } from '@zonofi/chats-common';
import { AddCustomerModal } from '../sales-stack';
import { Toast } from '../common';

interface ThreadsModalGroupProps {
  selectedTab: ChannelCustomType;
  filterScreen: MobileSiftScreen;
}

export const ThreadsModalGroup = forwardRef(
  (
    { selectedTab, filterScreen }: ThreadsModalGroupProps,
    ref: Ref<ThreadScreenModalRef>
  ) => {
    const navigation = useNavigation();
    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const addCustomerModalRef = React.useRef<BottomSheetModal>(null);
    const [hasDefaultCfas, setHasDefaultCfas] = useState(false);

    const [fetchThreadFilters, threadFiltersResponse] =
      useGetThreadFiltersMutation();
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
      dispatch(updateFilterLoader(true));
      dispatch(
        updateMobileFiltersByScreen({
          screen: filterScreen,
          loading: true,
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

    useEffect(() => {
      fetchCFAsLoaction({
        workspaceId: workspaceId as string,
        isNoCache: true,
      });
    }, [workspaceId]);

    useEffect(() => {
      if (
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
        const hasDefaultCfas = cfasDivisionData.some(
          (item) => item.isDefault === true
        );
        setHasDefaultCfas(hasDefaultCfas);
      }
    }, [fetchCFAsLoactionResponse]);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      onOpenAddCustomerModal: () => addCustomerModalRef.current?.present(),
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
        <AddCustomerModal
          ref={addCustomerModalRef}
          onLeftPress={() => addCustomerModalRef.current?.dismiss()}
          hasDefaultCfas={hasDefaultCfas}
        />
        <Toast />
      </>
    );
  }
);

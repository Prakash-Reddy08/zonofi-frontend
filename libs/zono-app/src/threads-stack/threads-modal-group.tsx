import React, { Ref, forwardRef, useEffect, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BooleanFilterKeys,
  ChannelTypeEnum,
  EntityType,
  MobileSiftScreen,
  dispatch,
  getWorkspaceId,
  store,
  updateMobileFiltersByScreen,
  useGetThreadFiltersMutation,
} from '@zonofi/seller-rtk-store';
import { FeedsModal } from '../bottom-navigation-stack';
import { SmartFilter } from '../smart-filter';
import { SmartFilterRef, ThreadScreenModalRef } from '../types';
import { useNavigation } from '@react-navigation/native';
import { ActiveCheckInModal } from '../sales-stack';
import { Toast } from '../common';
import { CustomerSuccessModal } from '../customer-stack';

interface ThreadsModalGroupProps {
  filterScreen?: MobileSiftScreen;
}

export const ThreadsModalGroup = forwardRef(
  (
    { filterScreen }: ThreadsModalGroupProps,
    ref: Ref<ThreadScreenModalRef>
  ) => {
    const navigation = useNavigation();
    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const activeCheckInModalRef = React.useRef<BottomSheetModal>(null);
    const customerSuccessModalRef = React.useRef<BottomSheetModal>(null);

    const [customer, setCustomer] = useState<{
      name: string;
      address?: string;
      routeName?: string;
    }>({
      name: '',
    });
    const [fetchThreadFilters] = useGetThreadFiltersMutation();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
      if (filterScreen) {
        dispatch(
          updateMobileFiltersByScreen({
            screen: filterScreen,
            loading: true,
            filter: {},
          })
        );
        const channelType =
          filterScreen === MobileSiftScreen.ISSUE_THREADS
            ? ChannelTypeEnum.ISSUETHREAD
            : 'C';
        fetchThreadFilters({
          workspaceId,
          body: {
            filter: { channelType, status: {} },
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      }
    }, [filterScreen]);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      onOpenActiveCheckInModal: () => activeCheckInModalRef?.current?.present(),
      onCustomerSuccessModal: (val) => {
        setCustomer(val);
        customerSuccessModalRef.current?.present();
      },
    }));

    return (
      <>
        <FeedsModal
          ref={feedsModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
          navigation={navigation}
        />
        {filterScreen && (
          <SmartFilter
            ref={filterRef}
            screen={filterScreen}
            booleanFilterFields={[BooleanFilterKeys.UnreadMessages]}
          />
        )}
        <ActiveCheckInModal ref={activeCheckInModalRef} variant="threads" />
        <CustomerSuccessModal ref={customerSuccessModalRef} {...customer} />
        <Toast />
      </>
    );
  }
);

import React, { Ref, forwardRef, useEffect } from 'react';
import { FeedsModal } from '../bottom-navigation-stack';
import { ThreadScreenModalRef } from '../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BooleanInputItemOptions,
  EntityType,
  InputItem,
  ListInputItemOptions,
  addListInputItems,
  addSearchListInputItems,
  dispatch,
  getUserData,
  getWorkspaceId,
  store,
  updateSearchListInputItem,
  useFilterCustomerThreadMutation,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { RNSmartFilter } from '../smart-filter';
import { isEmpty, isNull } from 'lodash';

interface ThreadsModalGroupProps {
  isSales: boolean;
  navigation: any;
}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const { isSales, navigation } = props;

    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    const [fetchCustomers] = useLazyGetCustomerListSearchQuery();
    const [fetchFilteredCustomerThread, filteredCustomerThreadResponse] =
      useFilterCustomerThreadMutation();
    const userData = getUserData(store.getState());
    const workspaceId = getWorkspaceId(store.getState());
    const getCustomerFilterData = async (searchKey?: string) => {
      const customerFilters = await fetchCustomers({
        workspaceId,
        searchKey,
        pageNo: 1,
        pageSize: 25,
      }).then((response) => {
        const customers: InputItem[] = response?.data?.customers
          ?.map(({ id, name, companyName, spaceName }) => ({
            id,
            value: companyName || spaceName || name,
            selected: false,
          }))
          .filter(({ value }) => !isNull(value) && !isEmpty(value));
        return customers;
      });
      return customerFilters;
    };

    React.useEffect(() => {
      if (
        filteredCustomerThreadResponse?.data &&
        filteredCustomerThreadResponse?.isSuccess
      ) {
        const teamMemberList = filteredCustomerThreadResponse?.data?.map(
          (x) => ({
            id: x.id,
            value: x.channelName,
            selected: false,
          })
        );
        console.log('teamMemberList => ', teamMemberList);
        dispatch(
          addListInputItems({
            key: ListInputItemOptions.teamMember,
            inputItems: teamMemberList,
          })
        );
      }
    }, [filteredCustomerThreadResponse]);
    useEffect(() => {
      getCustomerFilterData().then((customers) => {
        dispatch(
          addSearchListInputItems({
            key: ListInputItemOptions.customers,
            value: { searchTerm: '', listInputItem: customers },
          })
        );
      });

      fetchFilteredCustomerThread({
        inviteId: userData?.inviteId ?? '',
        sellerWorkspaceId: sellerWorkspaceId || workspaceId,
        channelType: 'C',
        teamMemberIds: selectedIds,
      });
    }, []);

    const onSearchFilter = (searchKey: string) => {
      if (searchKey?.length > 2)
        getCustomerFilterData(searchKey).then((customers) => {
          dispatch(
            updateSearchListInputItem({
              key: ListInputItemOptions.customers,
              value: { searchTerm: searchKey, listInputItem: customers },
            })
          );
        });
      if (searchKey?.length === 2)
        getCustomerFilterData().then((customers) => {
          dispatch(
            updateSearchListInputItem({
              key: ListInputItemOptions.customers,
              value: { searchTerm: '', listInputItem: customers },
            })
          );
        });
    };

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    const listInputItemOptions = isSales
      ? [
          ListInputItemOptions.threadActionsTags,
          ListInputItemOptions.teamMember,
        ]
      : [
          ListInputItemOptions.threadActionsTags,
          ListInputItemOptions.principal,
        ];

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
          // searchListInputItemOptions={
          //   isSales ? [ListInputItemOptions.customers] : []
          // }
          // onSearch={onSearchFilter}
        />
      </>
    );
  }
);

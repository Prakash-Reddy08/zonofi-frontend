import React, { Ref, forwardRef, useEffect, useMemo, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  AppliedTreeFilterItem,
  ListFilterKeys,
  MobileSiftScreen,
  TreeFilterKeys,
  TreeInputData,
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  getWorkspaceId,
  store,
  updateMobileFiltersByScreen,
  useAppSelector,
  useGetThreadFiltersMutation,
} from '@zonofi/seller-rtk-store';
import { hasAppliedFilters, SmartFilter } from '../smart-filter';
import { SmartFilterRef, ThreadScreenModalRef } from '../types';
import { ActiveCheckInModal } from '../sales-stack';
import { Toast } from '../common';
import { CustomerSuccessModal } from '../customer-stack';
import { AssignTeamMembersModal, ChangeStatusModal } from './threads-list';

interface ThreadsModalGroupProps {
  filterScreen?: MobileSiftScreen;
}

export const ThreadsModalGroup = forwardRef(
  (
    { filterScreen }: ThreadsModalGroupProps,
    ref: Ref<ThreadScreenModalRef>
  ) => {
    const filterRef = React.useRef<SmartFilterRef>(null);
    const activeCheckInModalRef = React.useRef<BottomSheetModal>(null);
    const customerSuccessModalRef = React.useRef<BottomSheetModal>(null);
    const moreOptionModalRef = React.useRef<BottomSheetModal>(null);
    const assignMembersModalRef = React.useRef<BottomSheetModal>(null);

    const { filters } =
      useAppSelector(
        getMobileFilterByScreen(
          filterScreen || MobileSiftScreen.CUSTOMER_THREADS
        )
      ) || {};

    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(filterScreen as MobileSiftScreen)
    );

    const [customer, setCustomer] = useState<{
      name: string;
      address?: string;
      routeName?: string;
    }>({
      name: '',
    });
    const [conversationItem, setConversationItem] = useState<{
      id: string;
      name: string;
      status?: string;
    }>({
      id: '',
      name: '',
      status: '',
    });
    const [fetchThreadFilters] = useGetThreadFiltersMutation();
    const workspaceId = getWorkspaceId(store.getState());

    useEffect(() => {
      if (filterScreen) {
        if (filterScreen === MobileSiftScreen.CONVERSATIONS) return;
        else {
          dispatch(
            updateMobileFiltersByScreen({
              screen: filterScreen,
              loading: true,
              filter: {},
            })
          );
          fetchThreadFilters({
            workspaceId,
            body: {
              filter: { channelType: 'C', status: {} },
            },
            params: {
              sellerWorkspaceId: workspaceId,
            },
          });
        }
      }
    }, [filterScreen]);

    React.useImperativeHandle(ref, () => ({
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      onOpenActiveCheckInModal: () => activeCheckInModalRef?.current?.present(),
      onCustomerSuccessModal: (val) => {
        setCustomer(val);
        customerSuccessModalRef.current?.present();
      },
      onChangeStatusModal: (val) => {
        setConversationItem(val);
        moreOptionModalRef?.current?.present();
      },
      onAssignMembersModal: (val) => {
        setConversationItem(val);
        assignMembersModalRef?.current?.present();
      },
      onConversationFilterPress: () => {
        filterRef?.current?.openFilterModal();
      },
      openAppliedFilter: (val) => {
        filterRef?.current?.setFilterPage(val);
      },
    }));

    const appliedTreeFilters = useMemo(() => {
      const treeFilters = filters.treeFilter || {};
      const routes = treeFilters[TreeFilterKeys.Routes]?.value || [];
      const segments = treeFilters[TreeFilterKeys.Segments]?.value || [];
      const dynamicSegments =
        treeFilters[TreeFilterKeys.DynamicSegments]?.value || [];
      const customerLifeCycle =
        treeFilters[TreeFilterKeys.CustomerLifeCycle]?.value || [];
      const selectedRoutes = traverseForSelected(routes);
      const selectedSegments = traverseForSelected(segments);
      const selectedDynamicSegments = traverseForSelected(dynamicSegments);
      const selectedCustomerLifeCycle = traverseForSelected(customerLifeCycle);

      const appliedRoutes = selectedRoutes.map((x) => {
        return {
          id: x.join('#'),
          value: x.slice(-1)[0],
        };
      });
      const appliedSegments = selectedSegments.map((x) => {
        return {
          id: x.join('#'),
          value: x.slice(-1)[0],
        };
      });
      const appliedDynamicSegments = selectedDynamicSegments.map((x) => {
        return {
          id: x.join('#'),
          value: x.slice(-1)[0],
        };
      });
      const appliedCustomerLifeCycle = selectedCustomerLifeCycle.map((x) => {
        return {
          id: x.join('#'),
          value: x.slice(-1)[0],
        };
      });

      const appliedTree: Partial<AppliedTreeFilterItem> = {
        [TreeFilterKeys.Routes]: appliedRoutes,
        [TreeFilterKeys.Segments]: appliedSegments,
        [TreeFilterKeys.DynamicSegments]: appliedDynamicSegments,
        [TreeFilterKeys.CustomerLifeCycle]: appliedCustomerLifeCycle,
      };
      return appliedTree;
    }, [filters.treeFilter]);

    const isFilterApplied = hasAppliedFilters(
      filterScreen as MobileSiftScreen,
      appliedFilters,
      [ListFilterKeys.ConversationStatus]
    );

    return (
      <>
        {filterScreen && (
          <SmartFilter
            ref={filterRef}
            screen={filterScreen}
            customAppliedFilter={{ treeFilter: appliedTreeFilters }}
            hideFilters={
              isFilterApplied
                ? [ListFilterKeys.ThreadStatus]
                : [
                    ListFilterKeys.ConversationStatus,
                    ListFilterKeys.ThreadStatus,
                  ]
            }
          />
        )}
        <ChangeStatusModal
          ref={moreOptionModalRef}
          {...conversationItem}
          status={conversationItem?.status ?? ''}
          onClose={() => {
            setConversationItem({
              id: '',
              name: '',
              status: '',
            });
            moreOptionModalRef?.current?.dismiss();
          }}
        />
        <AssignTeamMembersModal
          ref={assignMembersModalRef}
          {...conversationItem}
          onClose={() => {
            setConversationItem({
              id: '',
              name: '',
            });
            assignMembersModalRef?.current?.dismiss();
          }}
        />
        <ActiveCheckInModal ref={activeCheckInModalRef} variant="threads" />
        <CustomerSuccessModal ref={customerSuccessModalRef} {...customer} />
        <Toast />
      </>
    );
  }
);

const traverseForSelected = (data: TreeInputData[], path: string[] = []) => {
  const result: string[][] = [];
  data
    .filter(({ selected }) => selected)
    .forEach(({ id, data }) => {
      const currentPath = [...path, id];

      if (!data || data.length === 0) {
        result.push(currentPath);
      } else {
        const childResults = traverseForSelected(data, currentPath);
        result.push(...childResults);
      }
    });
  return result;
};

import React, { forwardRef, Ref } from 'react';
import {
  DaybookRoutes,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  SmartFilterRef,
} from '../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { hasAppliedFilters, SmartFilter } from '../smart-filter';
import {
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  getMobileAppliedFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { ActivityDownloadModal } from './activity-download-modal';

interface DaybookModalGroupProps {
  daybookRoute: DaybookRoutes;
  filterScreen?: MobileSiftScreen;
}

const ScreenFiltersMap: Partial<Record<MobileSiftScreen, ListFilterKeys[]>> = {
  [MobileSiftScreen.ORDERS]: [ListFilterKeys.ImportSource],
  [MobileSiftScreen.INVOICES]: [],
  [MobileSiftScreen.PAYMENTS]: [ListFilterKeys.PaymentStatus],
  [MobileSiftScreen.DISPATCH]: [ListFilterKeys.DispatchStatus],
};

export const DaybookModalGroup = forwardRef(
  (
    { filterScreen, ...searchProps }: DaybookModalGroupProps,
    ref: Ref<DaybookScreenModalRef>,
  ) => {
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(filterScreen as MobileSiftScreen),
    );
    const activityDownloadRef = React.useRef<BottomSheetModal>(null);

    React.useImperativeHandle(ref, () => ({
      onShowSearchModal: () => searchModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      openAppliedFilter: (filter: FilterSelectionItemOptions) => {
        filterRef?.current?.setFilterPage(filter);
      },
      onActivityDownload: () => activityDownloadRef?.current?.present(),
    }));

    const isFilterApplied = hasAppliedFilters(
      filterScreen as MobileSiftScreen,
      appliedFilters,
      [
        ListFilterKeys.OrderStatus,
        ListFilterKeys.InvoiceStatus,
        ListFilterKeys.PaymentStatus,
        ListFilterKeys.DispatchStatus,
      ],
    );

    return (
      <>
        {filterScreen && (
          <SmartFilter
            ref={filterRef}
            screen={filterScreen}
            listFilterFields={ScreenFiltersMap[filterScreen]}
            hideFilters={
              isFilterApplied
                ? []
                : [
                    ListFilterKeys.OrderStatus,
                    ListFilterKeys.InvoiceStatus,
                    ListFilterKeys.PaymentStatus,
                    ListFilterKeys.DispatchStatus,
                  ]
            }
          />
        )}
        <ActivityDownloadModal
          ref={activityDownloadRef}
          onBackdropPress={() => activityDownloadRef?.current?.close()}
        />
      </>
    );
  },
);

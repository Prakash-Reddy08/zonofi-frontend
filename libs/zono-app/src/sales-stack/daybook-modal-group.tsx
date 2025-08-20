import React, { forwardRef, Ref } from 'react';
import {
  DaybookRoutes,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  SmartFilterRef,
} from '../types';
import { OrdersScreenSearchModal } from '../bottom-navigation-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { hasAppliedFilters, SmartFilter } from '../smart-filter';
import {
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  getMobileAppliedFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { InvoiceSearchModal, PaymentSearchModal } from '../quick-links-stack';
import { Strings } from '../locales';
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
    ref: Ref<DaybookScreenModalRef>
  ) => {
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);
    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(filterScreen as MobileSiftScreen)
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
      ]
    );

    return (
      <>
        <DaybookSearchModal ref={searchModalRef} {...searchProps} />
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
  }
);

interface DaybookSearchModalProps {
  daybookRoute: DaybookRoutes;
}

export const DaybookSearchModal = forwardRef(
  ({ daybookRoute }: DaybookSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const navigation = useNavigation();

    const navigateToOrderDetails = (orderId: string, customerId?: string) => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          orderId,
          customerId,
          fromDaybook: true,
        },
      });
    };

    switch (daybookRoute) {
      case 'orders':
        return (
          <OrdersScreenSearchModal
            ref={ref}
            navigateToOrderDetails={navigateToOrderDetails}
            placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
            parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
          />
        );
      case 'invoices':
        return <InvoiceSearchModal ref={ref} />;
      case 'payments':
        return <PaymentSearchModal ref={ref} />;
      default:
        return null;
    }
  }
);

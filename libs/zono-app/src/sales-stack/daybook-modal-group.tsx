import React, { forwardRef, Ref } from 'react';
import {
  DateRangeInString,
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

interface DaybookModalGroupProps {
  daybookRoute: DaybookRoutes;
  dateRange: DateRangeInString;
  filterScreen?: MobileSiftScreen;
}

const ScreenFiltersMap: Partial<Record<MobileSiftScreen, ListFilterKeys[]>> = {
  [MobileSiftScreen.ORDERS]: [ListFilterKeys.ImportSource],
  [MobileSiftScreen.INVOICES]: [],
  [MobileSiftScreen.PAYMENTS]: [ListFilterKeys.PaymentStatus],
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

    React.useImperativeHandle(ref, () => ({
      onShowSearchModal: () => searchModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      openAppliedFilter: (filter: FilterSelectionItemOptions) => {
        filterRef?.current?.setFilterPage(filter);
      },
    }));

    const isFilterApplied = hasAppliedFilters(
      filterScreen as MobileSiftScreen,
      appliedFilters,
      [
        ListFilterKeys.OrderStatus,
        ListFilterKeys.InvoiceStatus,
        ListFilterKeys.PaymentStatus,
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
                  ]
            }
          />
        )}
      </>
    );
  }
);

interface DaybookSearchModalProps {
  daybookRoute: DaybookRoutes;
  dateRange: DateRangeInString;
}

export const DaybookSearchModal = forwardRef(
  (
    { daybookRoute, dateRange }: DaybookSearchModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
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
        return <InvoiceSearchModal ref={ref} dateRange={dateRange} />;
      case 'payments':
        return <PaymentSearchModal ref={ref} dateRange={dateRange} />;
      default:
        return null;
    }
  }
);

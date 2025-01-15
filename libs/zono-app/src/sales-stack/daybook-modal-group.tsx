import React, { forwardRef, Ref } from 'react';
import {
  DaybookRoutes,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  SmartFilterRef,
} from '../types';
import { OrdersScreenSearchModal } from '../bottom-navigation-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings, ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { SmartFilter } from '../smart-filter';
import { ListFilterKeys, MobileSiftScreen } from '@zonofi/seller-rtk-store';

interface DaybookModalGroupProps {
  daybookRoute: DaybookRoutes;
}

export const DaybookModalGroup = forwardRef(
  (
    { daybookRoute }: DaybookModalGroupProps,
    ref: Ref<DaybookScreenModalRef>
  ) => {
    const navigation = useNavigation();
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<SmartFilterRef>(null);

    React.useImperativeHandle(ref, () => ({
      onShowSearchModal: () => searchModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.openFilterModal(),
      openAppliedFilter: (filter: FilterSelectionItemOptions) => {
        filterRef?.current?.openFilterModal();
        filterRef?.current?.setFilterPage(filter);
      },
    }));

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
          <>
            <OrdersScreenSearchModal
              ref={searchModalRef}
              navigateToOrderDetails={navigateToOrderDetails}
              placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
              parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
            />
            <SmartFilter
              ref={filterRef}
              screen={MobileSiftScreen.ORDERS}
              listFilterFields={[ListFilterKeys.ImportSource]}
            />
          </>
        );
      default:
        return null;
    }
  }
);

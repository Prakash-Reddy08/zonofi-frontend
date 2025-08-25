import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import {
  getStockListWithQuantity,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useImperativeHandle } from 'react';
import { ZONOAPPROUTES } from '../../constants';
import { SuccessModal } from '../../modals';
import { ProductStockGroupModalRef } from '../../types';
import { StockConfirmModal } from './stock-confirm-modal';
import { Strings } from '../../locales';

interface ProductStockGroupModalProps {}

export const ProductStockGroupModal = React.forwardRef<
  ProductStockGroupModalRef,
  ProductStockGroupModalProps
>((_, ref) => {
  const stockConfirmModalRef = React.useRef<BottomSheetModal>(null);
  const stockSuccessModalRef = React.useRef<BottomSheetModal>(null);
  const navigation = useNavigation();
  const stockProductList = useAppSelector(getStockListWithQuantity);

  useImperativeHandle(ref, () => ({
    onOpenCofirm: () => stockConfirmModalRef?.current?.present(),
  }));

  return (
    <>
      <StockConfirmModal
        ref={stockConfirmModalRef}
        onSuccess={() => {
          stockSuccessModalRef?.current?.present();
        }}
        stockProductList={stockProductList}
      />
      <SuccessModal
        ref={stockSuccessModalRef}
        primaryText={Strings.STOCK_SUCCESS_PRIMARY_TXT}
        secondaryText={Strings.STOCK_SUCCESS_SECONDARY_TXT}
        primaryBtn={{
          text: Strings.GO_TO_ROUTES,
          onPress: () => {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
              screen: ZONOAPPROUTES.THREAD_SCREEN,
            });
          },
        }}
        secondaryBtn={{
          text: Strings.BACK_TO_HOME,
          onPress: () => {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
              screen: ZONOAPPROUTES.HOME_SCREEN,
            });
          },
        }}
      />
    </>
  );
});

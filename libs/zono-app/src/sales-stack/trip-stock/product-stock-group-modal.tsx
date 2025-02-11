import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { useImperativeHandle } from 'react';
import { StockConfirmModal } from './stock-confirm-modal';
import { ProductStockGroupModalRef } from '../../types';
import { SuccessModal } from '../../modals';
import { Strings } from '../../constants';

interface ProductStockGroupModalProps {}
export const ProductStockGroupModal = React.forwardRef<
  ProductStockGroupModalRef,
  ProductStockGroupModalProps
>((props, ref) => {
  const stockConfirmModalRef = React.useRef<BottomSheetModal>(null);
  const stockSuccessModalRef = React.useRef<BottomSheetModal>(null);

  useImperativeHandle(ref, () => ({
    onOpenCofirm: () => stockConfirmModalRef?.current?.present(),
  }));

  return (
    <>
      <StockConfirmModal
        ref={stockConfirmModalRef}
        onSuccess={() => {
          stockConfirmModalRef?.current?.dismiss();
          stockSuccessModalRef?.current?.present();
        }}
      />
      <SuccessModal
        ref={stockSuccessModalRef}
        primaryText={Strings.STOCK_SUCCESS_PRIMARY_TXT}
        secondaryText={Strings.STOCK_SUCCESS_SECONDARY_TXT}
        primaryBtn={{
          text: Strings.GO_TO_ROUTES,
          onPress: () => {},
        }}
        secondaryBtn={{
          text: Strings.BACK_TO_HOME,
          onPress: () => {},
        }}
      />
    </>
  );
});

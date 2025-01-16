import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ComOrderDataLine,
  getSelectedPrincipal,
  ProductVariants,
  useAppSelector,
  useUpdateQtyOrRemapOrderMutation,
} from '@zonofi/seller-rtk-store';
import { forwardRef, useCallback } from 'react';
import { BottomSheetModalWrapper } from '../../common';
import { BottomSheetModalHeader } from '../../modals';
import { ProductsScreenSearchView } from '../products-screen-search-view';

interface Props {
  selectedLine: ComOrderDataLine;
}
export const ReplaceProductModal = forwardRef<BottomSheetModal, Props>(
  ({ selectedLine }, ref) => {
    const snapPoints = ['90%', '70%', '30%'];
    const onClose = () => {
      ref?.current?.close();
    };
    const [reMapProduct, reMapProductRes] = useUpdateQtyOrRemapOrderMutation();
    const selectedPrincipal = useAppSelector(getSelectedPrincipal);
    const onRemapProduct = useCallback(
      (product: ProductVariants) => {
        reMapProduct({
          workspaceId: selectedPrincipal?.principalWorkspaceId || '',
          body: {
            customerId: selectedPrincipal?.inviteId || '',
            lines: [
              {
                productVariantId: product?.id,
                poFileLineId: selectedLine?.poFileLineId,
                quantity: product?.minOrderQty,
                orderLineId: selectedLine?.orderLineId,
              },
            ],
            orderId: (selectedLine?.orderId || 0).toString(),
          },
        });
      },
      [selectedPrincipal, selectedLine, reMapProduct]
    );
    return (
      <BottomSheetModalWrapper ref={ref} snapPoints={snapPoints}>
        <BottomSheetModalHeader
          headerText="Replace Product"
          onClose={onClose}
        />
        <ProductsScreenSearchView fromCart onRemapProduct={onRemapProduct} isRemap/>
      </BottomSheetModalWrapper>
    );
  }
);

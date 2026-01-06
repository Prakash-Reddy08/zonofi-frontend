import React from 'react';
import { DiscountModal } from './discount-modal';
import { ReplaceProductDrawer } from './replace-product';
import { SelectPriceListDrawer } from './pricelist-drawer/select-price-list-drawer';
import { SelectUOMDrawer } from './select-uom-drawer/select-uom-drawer';
import {
  DiscountType,
  OrderDataLine,
  OrderDataSummary,
  UOM,
} from '@zonofi/zono-money-store';
import { OrderDiscountLevel } from '../../constants';

interface ModalBaseProps {
  open: boolean;
  onClose: () => void;
}

interface OrderDetailsModalGroupProps {
  discount: ModalBaseProps & {
    onApply: (
      line: OrderDataLine,
      discountType: DiscountType,
      discount: number,
      orderDiscountType: OrderDiscountLevel
    ) => void;
    data: OrderDataLine;
    orderDiscountType: OrderDiscountLevel;
    orderSummary?: OrderDataSummary;
    orderLevelDiscount?: {
      discount: number;
      discountType: string;
    };
    isOrderSummary?: boolean;
  };
  replaceProduct: ModalBaseProps;
  pricelist: ModalBaseProps & {
    onSelectPricelist: (pricelistId: string, pricelistName: string) => void;
    selectedPriceList?: { pricelistId: string; pricelistName: string };
  };
  uom: ModalBaseProps & {
    onUomChange: (uom: string) => void;
    uomList: UOM[];
    selectedUOM?: string;
  };
}

export const OrderDetailsModalGroup: React.FC<OrderDetailsModalGroupProps> = ({
  discount,
  replaceProduct,
  pricelist,
  uom,
}) => {
  return (
    <>
      <DiscountModal {...discount} />
      <ReplaceProductDrawer {...replaceProduct} />
      <SelectPriceListDrawer
        isOpen={pricelist.open}
        onClose={pricelist.onClose}
        onSelectPricelist={pricelist.onSelectPricelist}
        selectedPriceList={pricelist.selectedPriceList}
      />
      <SelectUOMDrawer {...uom} />
    </>
  );
};

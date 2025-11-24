import { DiscountDetailsBelowSKU } from '@zonofi/seller-design-system';
import { ICellRendererParams } from 'ag-grid-community';
import React from 'react';
import { COMMS_SVGS } from '../../assets';

export const DiscountRenderer: React.FC<
  ICellRendererParams<any> & { context: any; rowIndex: number }
> = (props) => {
  const { data, context, rowIndex } = props;
  if (!data?.productVariantId) return <></>;

  return (
    <button
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          e.preventDefault();
        }
      }}
    >
      <DiscountDetailsBelowSKU
        handleApplyDiscount={(val) => context.onApplyDiscount(val, rowIndex)}
        discountDetails={{
          oldPrice: data?.price || 0,
          discount: data?.discount,
          newPrice: data?.discountedPrice || 0,
          quantity: data?.qty,
          lineDiscount: data?.discountType
            ? {
                discount: data?.discount?.toString() || '',
                discountType: data?.discountType,
              }
            : undefined,
        }}
        customButton={(handleOpen) => (
          <COMMS_SVGS.DiscountTag
            ref={context.discountRef}
            onClick={handleOpen}
            className="create-order-workbook-table-discount-icon"
          />
        )}
        discountRef={context.discountRef}
        showPopOver={context.openDiscountForRowIndex === rowIndex}
        setOpenDiscountForRowIndex={context.setOpenDiscountForRowIndex}
      />
    </button>
  );
};

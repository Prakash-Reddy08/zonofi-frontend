import { ICellRendererParams } from 'ag-grid-community';
import React from 'react';
import { RowItem } from '../model';

export const QtyDisplay: React.FC<ICellRendererParams & { context: any }> = (
  props
) => {
  const { additionalUOM, baseUOM, packSize } = props.data as RowItem;
  if (props.value === 0) return null;
  return (
    <div className="qty-display">
      <div className="qty-display-left">
        <span className="primary-font-semibold">{props.value}</span>
        <span>{baseUOM}</span>
      </div>
      <div className="qty-display-right">
        <div className="qty-display-right-qty">
          <span>{1}</span>
        </div>
        <span className="qty-display-right-uom">{additionalUOM}</span>
      </div>
    </div>
  );
};

import { ICellRendererParams } from 'ag-grid-community';
import React, { useMemo } from 'react';
import { RowItem } from '../model';

export const QtyDisplay: React.FC<ICellRendererParams & { context: any }> = (
  props
) => {
  const { additionalUOM, baseUOM, packSize, qty } = props.data as RowItem;

  const isPresent = useMemo(() => {
    if (additionalUOM !== undefined && packSize) {
      if (qty < packSize) return false;
      return true;
    }
    return false;
  }, [additionalUOM, packSize, qty]);

  const valueInAddUOM = useMemo(() => {
    if (props.value && packSize) {
      return Math.ceil(props.value / packSize);
    }
    return 0;
  }, [props]);

  if (props.value === 0) return null;
  return (
    <div className="qty-display">
      <span className="primary-font-semibold">{props.value}</span>
      <span>
        {baseUOM} {isPresent && `/ ${valueInAddUOM} ${additionalUOM}`}
      </span>
    </div>
  );
};

import React from 'react';
import { ICellEditorParams } from 'ag-grid-community';
import { toMajorCurrency } from '@zonofi/common';
import { RowItem } from '../model';

export const PriceEditor: React.FC<ICellEditorParams & { context: any }> = (
  props
) => {
  const row = props.data as RowItem;
  const [val, setVal] = React.useState<string>(
    row?.discountedPrice != null
      ? String(toMajorCurrency(row.discountedPrice))
      : ''
  );
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const isEditable = !!row?.productVariantId;

  React.useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;
    newValue = newValue.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    setVal(newValue);
  };

  const onBlur = () => {
    props.stopEditing();
    props?.context?.onPriceBlur(Number(val), props.rowIndex);
  };

  return (
    <input
      ref={inputRef}
      value={val}
      onChange={onChange}
      onBlur={onBlur}
      className="create-order-workbook-table-input"
      disabled={!isEditable}
    />
  );
};

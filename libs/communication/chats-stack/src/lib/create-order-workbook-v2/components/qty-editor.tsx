import { ICellEditorParams } from 'ag-grid-community';
import React from 'react';

export const QtyEditor: React.FC<ICellEditorParams & { context: any }> = (
  props
) => {
  const row = props.data;
  const [val, setVal] = React.useState(props.value ? String(props.value) : '');
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isEditable = !!row?.productVariantId;
  const allowedUOM = row?.additionalUOM?.toLowerCase(); // Example: 'pcs'

  React.useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const parseQtyAndUOM = (input: string) => {
    let text = input.trim().toLowerCase();
    let qty = parseFloat(text);
    if (isNaN(qty)) qty = 0;

    // Extract UOM (removes numbers, dots, commas)
    const uomText = text.replace(/[0-9.,]/g, '');

    let validUOM: string | undefined = undefined;

    if (uomText && allowedUOM) {
      if (allowedUOM.startsWith(uomText)) {
        validUOM = allowedUOM; // Accept partial → normalize fully
      }
    }

    return { qty, validUOM };
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVal(e.target.value);
  };

  const onBlur = () => {
    const { qty, validUOM } = parseQtyAndUOM(val);

    // 🔥 If qty changed → trigger API
    if (!isNaN(qty) && qty !== row.oldQty) {
      props.context.onQuantityBlur(qty, props.rowIndex);
    }

    // Update display value in Grid internal model
    props.node.setDataValue('qty', qty);

    if (validUOM) {
      props.node.setDataValue('uom', validUOM); // store separately
    } else {
      props.node.setDataValue('uom', undefined);
    }

    props.stopEditing();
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

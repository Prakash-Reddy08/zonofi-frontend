import { ICellEditorParams } from 'ag-grid-community';
import React from 'react';

export const QtyEditor: React.FC<ICellEditorParams & { context: any }> = (
  props
) => {
  const row = props.data;
  const workspaceId = props?.context?.sellerWorkspaceId; // Or get from context or selector
  const customerId = props.context.customerId;
  const [val, setVal] = React.useState(
    props.value != null ? String(props.value) : ''
  );

  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.replace(/[^0-9]/g, '');
    setVal(newValue);
  };

  const onBlur = () => {
    const newQty = Number(val || 0);

    // 🔥 trigger quantity API just like original QtyInputField
    if (!isNaN(newQty) && newQty !== row.oldQty) {
      props.context.onChangeQuantity(
        {
          productVariantId: row.productVariantId,
          orderId: row.orderId,
        },
        newQty,
        workspaceId,
        customerId
      );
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
    />
  );
};

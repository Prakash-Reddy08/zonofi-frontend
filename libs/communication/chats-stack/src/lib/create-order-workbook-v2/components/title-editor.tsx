import { ICellEditorParams } from 'ag-grid-community';
import React from 'react';

export const ProductTitleEditor: React.FC<
  ICellEditorParams & { context: any }
> = (props) => {
  const { value, context, rowIndex, column } = props;
  const [input, setInput] = React.useState(value ?? '');
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    const el = inputRef.current;
    if (el) {
      el.focus();
      el.select();
      // Tell parent: open dropdown under this input
      context.openDropdownForCell(rowIndex, column.getColId(), el);
      context.setActiveProductItem(0);
    }
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInput(text);
    context.handleSearchChange(text); // 🔥 triggers API + searchKey
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      context.closeDropdown();
      props.stopEditing();
    }
    // We can let global keyboard handlers (in parent) handle arrows/enter if you keep them.
  };

  const onBlur = () => {
    // don't close dropdown here necessarily, but you can if desired
    // props.stopEditing(); // if you want to commit on blur
  };

  return (
    <input
      ref={inputRef}
      value={input}
      onChange={onChange}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      className={`create-order-workbook-table-input ${
        props.data?.isUnmappedProduct ? 'unmapped-product' : ''
      }`}
    />
  );
};

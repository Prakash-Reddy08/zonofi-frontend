import { ICellEditorParams } from 'ag-grid-community';
import React from 'react';

export const ProductTitleEditorAutoComplete: React.FC<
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
      context.setActiveProductItem(rowIndex);
    }
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInput(text);
    context.handleSearchChange(text); // 🔥 triggers API + searchKey
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log('key pressed: ', e);
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.stopPropagation();
      e.preventDefault();
      context.closeDropdown();
      props.stopEditing();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();

      // 🔥 Transfer focus to dropdown container so keys go there
      context.dropdownRef.current?.focus();
      return;
    }
    if (
      e.key === 'Tab' ||
      (e.shiftKey && e.key === 'Tab' && context.dropdownState?.open)
    ) {
      e.preventDefault();
      e.stopPropagation();
      context.closeDropdown();
      props.stopEditing();
    }
    if (e.key === 'Enter' && context.dropdownState?.open) {
      console.log('enter pressed');
      e.preventDefault();
      e.stopPropagation();
      // Let parent handle select-on-enter
      const idx = context.activeProductItem;
      const product = context.listProductsAPIResponse?.data?.products?.[idx];
      if (product) {
        context.onSelectProduct(product);
        context.closeDropdown();
        props.stopEditing();
      }
      return;
    }
  };

  return (
    <input
      ref={inputRef}
      value={input}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className={`create-order-workbook-table-input ${
        props.data?.isUnmappedProduct ? 'unmapped-product' : ''
      }`}
    />
  );
};

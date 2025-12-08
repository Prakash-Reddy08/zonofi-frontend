import React, { useState } from 'react';
import { Autocomplete, InputBase } from '@mui/material';
import { Product } from '@zonofi/seller-rtk-store';
import { ICellEditorParams } from 'ag-grid-community';
import { CreateOrderContext, RowItem } from '../model';
import './dropdown/create-order-workbook-dropdown.scss';
import { ProductTitleEditorAutoCompleteItem } from './title-editor-autocomplete-item';

export const ProductTitleEditorAutoComplete: React.FC<
  ICellEditorParams & { context: CreateOrderContext }
> = (props) => {
  const { context, value } = props;
  const {
    searchKey,
    productsList,
    handleSearchChange,
    dataRows,
    pvidAddingToCart,
    addingToCart,
    onClickProduct,
    dropdownLoading,
  } = context;

  const [input, setInput] = useState<string>(value ?? '');
  const [highlighted, setHighlighted] = React.useState<any>(null);

  return (
    <Autocomplete
      freeSolo
      openOnFocus
      autoSelect
      autoHighlight
      disableClearable
      value={value}
      inputValue={input}
      filterOptions={(x) => x}
      getOptionLabel={(option) =>
        typeof option === 'string'
          ? option
          : option?.productVariants?.[0]?.name || ''
      }
      options={productsList || []}
      loading={dropdownLoading}
      onChange={(_, chosen) => {
        onClickProduct(chosen);
      }}
      onInputChange={(_, newValue) => {
        setInput(newValue);
        handleSearchChange(newValue);
      }}
      renderInput={(params) => (
        <InputBase
          {...params.InputProps}
          inputProps={params.inputProps}
          autoFocus
          sx={{ width: '100%', border: 'none', fontSize: 14 }}
          className="primary-font-regular"
        />
      )}
      sx={{ width: '100%' }}
      onHighlightChange={(_, option) => {
        setHighlighted(option); // ⬅ track highlighted option
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          const hasOptions = productsList?.length > 0;
          const hasHighlighted = !!highlighted;

          // Case: no options available ➜ ignore Enter
          if (!hasOptions) {
            e.preventDefault();
            return;
          }

          // Case: has options, but no highlighted item yet
          // (user typed but didn't move selection)
          if (hasOptions && !hasHighlighted) {
            e.preventDefault();
            const first = productsList?.[0];
            if (first) onClickProduct(first); // manually select first
            return;
          }

          // Case: highlighted is already tracked
          // Let Autocomplete handle default selection behavior
        }
      }}
      slotProps={{
        popper: {
          placement: 'bottom-start',
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [-8, 6], // ⬅ push popup 6px below input
              },
            },
            {
              name: 'setWidth',
              enabled: true,
              phase: 'beforeWrite',
              fn: ({ state }) => {
                state.styles.popper.width = `${state.rects.reference.width * 1.8}px`;
              },
            },
          ],
        },
        paper: {
          sx: {
            width: '100%',
          },
        },
      }}
      renderOption={(props, item: Product) => {
        const productVariant = item.productVariants?.[0];
        const key = productVariant?.productVariantId ?? item?.id;
        const isAlreadyAdded = dataRows?.some(
          (r: RowItem) =>
            r?.productVariantId === productVariant?.productVariantId
        );
        const isAddingNow =
          addingToCart && pvidAddingToCart === productVariant?.productVariantId;

        return (
          <li
            {...props}
            key={key}
            style={{ padding: 0 }}
            onClick={() => !isAlreadyAdded && onClickProduct(item)}
          >
            <ProductTitleEditorAutoCompleteItem
              item={item}
              isAlreadyAdded={isAlreadyAdded}
              isAddingNow={isAddingNow}
              searchKey={searchKey}
              productVariant={productVariant}
            />
          </li>
        );
      }}
    />
  );
};

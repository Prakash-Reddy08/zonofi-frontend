import React, { useState } from 'react';
import { Autocomplete, InputBase } from '@mui/material';
import { Product } from '@zonofi/seller-rtk-store';
import { ICellEditorParams } from 'ag-grid-community';
import { CreateOrderContext, RowItem } from '../model';
import { ProductTitleEditorAutoCompleteItem } from './title-editor-autocomplete-item';
import { TailSpin } from 'react-loader-spinner';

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
    total,
    fetchProductsFromAPI,
  } = context;

  const [input, setInput] = useState<string>(value ?? '');

  const handleFocus = () => {
    // 🔥 Only fetch if nothing is loaded yet
    if (!productsList?.length && !dropdownLoading) {
      fetchProductsFromAPI(); // initial query: empty search
    }
  };

  return (
    <Autocomplete
      openOnFocus
      autoHighlight
      disableClearable
      forcePopupIcon={false}
      inputValue={input}
      value={value}
      filterOptions={(x) => x}
      getOptionLabel={(option: Product) =>
        typeof option === 'string'
          ? option
          : option?.productVariants?.[0]?.name || ''
      }
      options={productsList || []}
      loading={dropdownLoading}
      onChange={(_, chosen) => {
        onClickProduct(chosen as Product);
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
          onFocus={handleFocus}
          sx={{ width: '100%', border: 'none', fontSize: 15 }}
          className="primary-font-regular"
        />
      )}
      sx={{ width: '100%' }}
      loadingText={
        <div className="create-order-workbook-table-dropdown-loading">
          <TailSpin height={30} width={30} />
        </div>
      }
      getOptionDisabled={(item: Product) => {
        const productVariant = item.productVariants?.[0];
        return dataRows?.some(
          (r: RowItem) =>
            r?.productVariantId === productVariant?.productVariantId
        );
      }}
      slotProps={{
        popper: {
          placement: 'bottom-start',
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [-8, 6],
              },
            },
            {
              name: 'setWidth',
              enabled: true,
              phase: 'beforeWrite',
              fn: ({ state }) => {
                state.styles.popper.width = `${
                  state.rects.reference.width * 1.8
                }px`;
              },
            },
          ],
        },
        paper: {
          sx: {
            width: '100%',
            // 🟦 hovered state
            '& .MuiAutocomplete-option:hover': {
              backgroundColor: '#e2f4ffff !important', // soft primary highlight
            },

            // 🟩 keyboard highlighted / focused state
            '& .Mui-focused': {
              backgroundColor: '#e2f4ffff !important',
            },
          },
        },
      }}
      noOptionsText={
        productsList?.length === 0 && (
          <div className="create-order-workbook-table-dropdown-no-result">
            <span className="primary-font-regular">No products found</span>
          </div>
        )
      }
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
          <li {...props} key={key} style={{ padding: 0 }}>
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

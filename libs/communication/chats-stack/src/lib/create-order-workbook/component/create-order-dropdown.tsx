import React, { RefObject, useEffect, useRef, useState } from 'react';
import { TailSpin } from 'react-loader-spinner';
import { TableSkeleton, highlight, scrollToItem } from '@zonofi/shared';
import Parser from 'html-react-parser';
import { getFormattedAmount } from '@zonofi/common';
import { Product } from '@zonofi/seller-rtk-store';
import { Autocomplete, TextField } from '@mui/material';

interface CreateOrderDropdownProps {
  activeCell: number;
  activeRow: number;
  rowIndex: number;
  searchKey: string;
  productsList: Product[];
  isProductsLoading: boolean;
  totalProductsCount: number;
  addToCartAPIResponse: any;
  onSelectProduct: (selectedProduct: Product) => any;
  focusDropdown: boolean;
  containerRef: RefObject<HTMLTableElement>;
}

export const CreateOrderDropdown: React.FC<CreateOrderDropdownProps> = ({
  activeCell,
  activeRow,
  rowIndex,
  searchKey,
  productsList,
  isProductsLoading,
  totalProductsCount,
  addToCartAPIResponse,
  onSelectProduct,
  focusDropdown,
  containerRef,
}) => {
  const listItemRefs = useRef<any[]>([]);
  const [activeItem, setActiveItem] = useState(-1);

  const componentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (focusDropdown) {
      setActiveItem(0);
    }
  }, [focusDropdown]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (activeItem === 0) {
          return;
        }
        const nextIndex = activeItem - 1;
        scrollToItem(containerRef, listItemRefs, nextIndex);
        setActiveItem(nextIndex);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        console.log('pressed down arrow');
        if (activeItem === productsList?.length - 1) {
          return;
        }
        const nextIndex = activeItem + 1;
        scrollToItem(containerRef, listItemRefs, nextIndex);
        setActiveItem(nextIndex);
      }
    };

    const currentElement = componentRef.current;

    if (currentElement) {
      currentElement.addEventListener('keydown', handleKeyDown);
    }

    // Cleanup the event listener
    return () => {
      if (currentElement) {
        currentElement.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [
    activeCell,
    activeRow,
    searchKey,
    rowIndex,
    productsList,
    activeItem,
    listItemRefs,
  ]);

  console.log('listItemRefs: ', listItemRefs);

  return (
    <Autocomplete
      options={[]}
      renderInput={(params) => (
        <TextField
          {...params}
          inputProps={{
            ...params.inputProps,
            style: { fontSize: 13 },
          }}
          InputLabelProps={{
            ...params.InputLabelProps,
            style: {
              fontSize: 13,
            },
          }}
          InputProps={{
            ...params.InputProps,
            sx: { border: 'none' },
          }}
        />
      )}
    />
  );

  return (
    <div
      className="create-order-workbook-table-dropdown"
      ref={componentRef}
      tabIndex={0}
    >
      {isProductsLoading ? (
        <div className="create-order-workbook-table-dropdown-loading">
          <TailSpin height={30} width={30} />
        </div>
      ) : (
        <div className="create-order-workbook-table-dropdown-result">
          <div className="create-order-workbook-table-dropdown-result-header">
            <span>{totalProductsCount} products found</span>
            <div>
              <span>Enter to select</span>
            </div>
          </div>
          <div
            className="create-order-workbook-table-dropdown-result-list"
            ref={containerRef}
          >
            {productsList?.map((item, itemIndex) => {
              const isAddingToCart =
                addToCartAPIResponse?.isLoading &&
                addToCartAPIResponse?.originalArgs?.body?.lines?.[0]
                  ?.productVariantId ===
                  item?.productVariants?.[0]?.productVariantId;
              return (
                <div
                  className={`create-order-workbook-table-dropdown-result-list-item ${
                    activeItem === itemIndex
                      ? 'create-order-workbook-table-dropdown-result-list-item-active'
                      : ''
                  }`}
                  onClick={() => (isAddingToCart ? {} : onSelectProduct(item))}
                  aria-disabled={isAddingToCart}
                  ref={(ref) =>
                    listItemRefs
                      ? (listItemRefs.current[activeItem] = ref)
                      : ref
                  }
                >
                  <div className="create-order-workbook-table-dropdown-result-list-item-left">
                    <span className="font-primary">
                      {Parser(
                        highlight(item?.productVariants?.[0]?.name, searchKey)
                      )}
                    </span>
                    <span>{/* Buy 30 Get 1 */}</span>
                  </div>
                  <span className="create-order-workbook-table-dropdown-result-list-item-right">
                    {isAddingToCart && <TailSpin height={20} width={20} />}
                    {getFormattedAmount(
                      item?.productVariants?.[0]?.price / 100
                    )}
                  </span>
                </div>
              );
            })}
          </div>
          <div></div>
        </div>
      )}
    </div>
  );
};

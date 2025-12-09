import { getFormattedAmount } from '@zonofi/common';
import { highlight, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { TailSpin } from 'react-loader-spinner';
import Parser from 'html-react-parser';
import { Product, SchemeTypes } from '@zonofi/seller-rtk-store';
import { RowItem } from '../../model';
import './create-order-workbook-dropdown.scss';
import { isUndefined } from 'lodash';
import { scrollToItem } from '@zonofi/shared';

interface CreateOrderWorkbookDropdownProps {
  onSelectProduct: (item: Product) => any;
  onReplaceProduct: (item: Product) => any;
  isLoading: boolean;
  searchKey: string;
  total: number;
  productsList: Product[];
  addingToCart: boolean;
  pvidAddingToCart: number | undefined;
  dataRows: RowItem[];
  activeProductItem: number;
  setActiveProductItem: (val: number) => void;
  dropdownListItemsRef: any;
  activeRow: number;
  className?: string;
  dropDownMaxHeight?: number;
  dropdownRef: any;
  closeDropdown: () => void;
}

export const CreateOrderWorkbookDropdown: React.FC<
  CreateOrderWorkbookDropdownProps
> = ({
  onSelectProduct,
  onReplaceProduct,
  isLoading,
  addingToCart,
  searchKey,
  total,
  productsList,
  pvidAddingToCart,
  dataRows,
  activeProductItem,
  setActiveProductItem,
  dropdownListItemsRef,
  activeRow,
  className,
  dropDownMaxHeight,
  dropdownRef,
  closeDropdown,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const keyboardHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      e.preventDefault();
      closeDropdown();
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeIndex > 0) {
        const nextIndex = activeIndex - 1;
        scrollToItem(dropdownRef, dropdownListItemsRef, nextIndex);
        setActiveIndex(nextIndex);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (productsList && activeIndex === productsList?.length - 1) {
        return;
      }
      const nextIndex = activeIndex + 1;
      scrollToItem(dropdownRef, dropdownListItemsRef, nextIndex);
      setActiveIndex(nextIndex);
    } else if (e.key === 'Enter') {
      let isAddingSameProduct = dataRows?.find(
        (i) =>
          i?.productVariantId ===
          productsList?.[activeIndex]?.productVariants?.[0]?.productVariantId
      );
      if (isAddingSameProduct) {
        console.log('isAddingSameProduct: ', isAddingSameProduct);
        return;
      } else {
        const isReplaceProduct =
          dataRows?.[activeRow]?.productVariantId ||
          dataRows?.[activeRow]?.poFileLineId;
        console.log('isReplaceProduct: ', isReplaceProduct);
        if (isReplaceProduct) {
          // Replace Product
          console.log('replace product');
          onReplaceProduct(productsList?.[activeIndex]);
        } else {
          onSelectProduct(productsList?.[activeIndex]);
        }
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const isProductAlreadyAdded = (productVariantId: number) => {
    if (dataRows) {
      return dataRows?.find((i) => i?.productVariantId === productVariantId);
    }
    return false;
  };

  const isReplaceProduct = useMemo(() => {
    if (activeRow) {
      return (
        !isUndefined(dataRows?.[activeRow]?.productVariantId) ||
        !isUndefined(dataRows?.[activeRow]?.poFileLineId)
      );
    }
    return false;
  }, [dataRows, activeRow]);

  useEffect(() => {
    document.addEventListener('keydown', keyboardHandler);
    return () => {
      document.removeEventListener('keydown', keyboardHandler);
    };
  }, [activeIndex, activeRow, dataRows]);

  return isLoading ? (
    <div className="create-order-workbook-table-dropdown-loading">
      <TailSpin height={30} width={30} />
    </div>
  ) : (
    <div className="create-order-workbook-table-dropdown-result">
      {searchKey?.length > 0 && (
        <div className="create-order-workbook-table-dropdown-result-header">
          <span>
            {total} products found for "{searchKey}"
          </span>
          <div className="select-enter-text primary-font-regular">
            <img src={SHARED_SVGS.EnterIcon} /> Enter to select
          </div>
        </div>
      )}
      <div className="create-order-workbook-table-dropdown-result-list">
        {productsList?.length === 0 && (
          <div className="create-order-workbook-table-dropdown-no-result">
            <span className="primary-font-regular">No products found</span>
          </div>
        )}
        {productsList?.map((item, index) => {
          const isAddingToCart =
            pvidAddingToCart === item?.productVariants?.[0]?.productVariantId &&
            addingToCart;

          const isAddedAlready =
            item?.productVariants?.[0]?.productVariantId &&
            isProductAlreadyAdded(item?.productVariants?.[0]?.productVariantId);
          const productVariant = item?.productVariants?.[0];
          const onClick = () => {
            if (!isAddingToCart && !isAddedAlready) {
              if (isReplaceProduct) {
                onReplaceProduct(item);
              } else {
                onSelectProduct(item);
              }
            }
          };
          return (
            <div
              className={`create-order-workbook-table-dropdown-result-list-item ${
                activeIndex === index
                  ? 'create-order-workbook-table-dropdown-result-list-active'
                  : ''
              } ${isAddedAlready || isAddingToCart ? 'create-order-workbook-table-dropdown-result-list-inactive' : ''}`}
              onClick={onClick}
              aria-disabled={isAddingToCart}
              ref={(ref) => (dropdownListItemsRef.current[index] = ref)}
            >
              <div className="create-order-workbook-table-dropdown-result-list-item-left">
                <span className="font-primary">
                  {Parser(
                    highlight(item?.productVariants?.[0]?.name, searchKey)
                  )}
                </span>
                <Tooltip
                  title={(item?.productVariants?.[0]?.facets || [])
                    ?.map(
                      (item) =>
                        `${item?.name}: ${item?.values?.[0]?.facetValue}`
                    )
                    .join(' • ')}
                >
                  <span className="primary-font-regular product-title-with-image-facets">
                    {(item?.productVariants?.[0]?.facets || [])?.map(
                      (item, i, arr) => {
                        return `${item?.name}: ${
                          item?.values?.[0]?.facetValue
                        }${i < arr.length - 1 ? ' • ' : ''}`;
                      }
                    )}
                  </span>
                </Tooltip>
                <div className="product-promotion primary-font-regular">
                  {productVariant?.promotions &&
                    productVariant?.promotions?.length !== 0 &&
                    productVariant.promotions.map((item) => (
                      <div
                        className={`product-promotion-item ${
                          SchemeTypes.BUYXGETY === item?.promotionType
                            ? 'buy-x-get-y'
                            : 'buy-x-get-discount'
                        }`}
                      >
                        <img
                          src={
                            SchemeTypes.BUYXGETY === item?.promotionType
                              ? SHARED_SVGS.FreeOfferSVG
                              : SHARED_SVGS.DiscountOfferSVG
                          }
                          width="20"
                          height="20"
                          alt="discount"
                        />
                        <span className="product-promotion-item-text primary-font-regular">
                          {item?.name}
                          {/* {item?.promotionType === SchemeTypes.BUYXGETY
                                ? `Buy ${item?.minQtyASC}, get ${item?.freeQtyASC} frees`
                                : `Buy ${item?.minQtyASC}, get ${item?.discount}% Discount`} */}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
              <span className="create-order-workbook-table-dropdown-result-list-item-right">
                {isAddingToCart && <TailSpin height={20} width={20} />}
                {isAddedAlready ? (
                  <>
                    <span className="create-order-workbook-table-dropdown-result-list-item-right-text primary-font-italic">
                      Added
                    </span>
                    <div className="dot" />
                  </>
                ) : (
                  <></>
                )}
                {getFormattedAmount(item?.productVariants?.[0]?.price)}
              </span>
            </div>
          );
        })}
      </div>
      <div></div>
    </div>
  );
};

import { getFormattedAmount } from '@zonofi/common';
import { highlight, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React, { useMemo } from 'react';
import { TailSpin } from 'react-loader-spinner';
import Parser from 'html-react-parser';
import { Product, SchemeTypes } from '@zonofi/seller-rtk-store';
import { RowItem } from '../../model';
import './create-order-workbook-dropdown.scss';
import { isUndefined } from 'lodash';

interface CreateOrderWorkbookDropdownProps {
  dropdownRef: React.RefObject<HTMLDivElement>;
  onSelectProduct: (item: Product) => any;
  onReplaceProduct: (item: Product) => any;
  isLoading: boolean;
  searchKey: string;
  total: number;
  productsList: Product[] | undefined;
  addingToCart: boolean;
  pvidAddingToCart: number | undefined;
  dataRows: RowItem[];
  activeProductItem: number;
  dropdownListItemsRef: any;
  activeRow?: number;
  className?: string;
  dropDownMaxHeight?: number;
}

export const CreateOrderWorkbookDropdown: React.FC<
  CreateOrderWorkbookDropdownProps
> = ({
  dropdownRef,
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
  dropdownListItemsRef,
  activeRow,
  className,
  dropDownMaxHeight,
}) => {
  const isProductAlreadyAdded = (productVariantId: number) => {
    // if (dataRows) {
    //   return dataRows?.find((i) => i?.productVariantId === productVariantId);
    // }
    return false;
  };

  const isReplaceProduct = useMemo(() => {
    return false;
    // return (
    //   !isUndefined(dataRows?.[activeRow]?.productVariantId) ||
    //   !isUndefined(dataRows?.[activeRow]?.poFileLineId)
    // );
  }, [dataRows, activeRow]);

  return (
    <div
      className={`create-order-workbook-table-dropdown ${className}`}
      style={{
        maxHeight: dropDownMaxHeight ? `${dropDownMaxHeight}px` : '260px',
      }}
      ref={dropdownRef}
    >
      {isLoading ? (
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
                pvidAddingToCart ===
                  item?.productVariants?.[0]?.productVariantId && addingToCart;

              const isAddedAlready =
                item?.productVariants?.[0]?.productVariantId &&
                isProductAlreadyAdded(
                  item?.productVariants?.[0]?.productVariantId
                );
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
                    activeProductItem === index
                      ? 'create-order-workbook-table-dropdown-result-list-active'
                      : ''
                  }`}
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
      )}
    </div>
  );
};

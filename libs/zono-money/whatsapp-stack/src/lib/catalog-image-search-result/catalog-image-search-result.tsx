import React from 'react';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import './catalog-image-search-result.scss';
import { PIMatch } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common';

interface CatalogImageSearchResultProps {
  imagePreview: any;
  productList: PIMatch[];
  goBackToSearch: () => any;
}

export const CatalogImageSearchResult: React.FC<
  CatalogImageSearchResultProps
> = ({ imagePreview, productList, goBackToSearch }) => {
  return (
    <div className="catalog-image-result font-primary">
      <div className="catalog-image-result-header">
        <div className="catalog-image-result-header-search">
          <img
            height={15}
            width={15}
            src={SVGS.LeftArrowBlack}
            onClick={goBackToSearch}
          />
          <div className="catalog-image-result-header-preview-container">
            <img
              src={imagePreview}
              className="catalog-image-result-header-preview"
            />
          </div>
        </div>
      </div>
      <div className="catalog-image-result-list">
        {productList?.map((i) => {
          if (i?.matchedProducts?.length === 0) {
            return (
              <span className="catalog-image-result-list-item-error font-primary-semibold">
                No results for “{i?.originalInput?.title}”
              </span>
            );
          }
          return (
            <div className="catalog-image-result-list-item">
              <span className=" font-primary-semibold">
                {i?.matchedProducts?.length} result(s) for “
                {i?.originalInput?.title}”
              </span>
              {i?.matchedProducts?.map((matchedProduct) => {
                return (
                  <div className="catalog-image-result-list-item-product">
                    <div className="catalog-list-item">
                      <div className="catalog-list-item-info-container">
                        {true && (
                          <img
                            src={
                              matchedProduct?.imageUrl
                                ? matchedProduct?.imageUrl
                                : SVGS.DefaultProduct
                            }
                            className="catalog-list-item-img"
                          />
                        )}
                        <div className="catalog-list-item-info">
                          <span className=" font-primary-semibold">
                            {matchedProduct?.title}
                          </span>

                          {true && (
                            <span className=" font-primary-semibold">
                              {false ? (
                                <div className="catalog-list-item-info-price-container">
                                  <span className="catalog-list-item-info-price-container-striked">
                                    {getFormattedAmount(
                                      (matchedProduct?.price ?? 0) / 100
                                    ) ?? 0}
                                  </span>
                                  {getFormattedAmount(
                                    matchedProduct?.price ?? 0
                                  ) ?? 0}
                                </div>
                              ) : (
                                getFormattedAmount(
                                  (matchedProduct?.price ?? 0) / 100
                                ) ?? 0
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                      {/* {matchedProduct?.isAddedToCart ? (
                        <div className="catalog-list-item-qty-selector-container">
                          <img
                            src={SVGS.DeleteRed}
                            onClick={() =>
                              onDelete(matchedProduct?.lineInOrder)
                            }
                          />
                          <div className="catalog-list-item-qty-selector font-primary-semibold">
                            <img
                              src={SVGS.MinusPrimaryCyan}
                              onClick={() =>
                                onDecrement(matchedProduct?.lineInOrder)
                              }
                            />
                            {matchedProduct?.isLoading ? (
                              <div className="catalog-list-item-qty-selector-loader">
                                <LoadingSpinner size={15} />
                              </div>
                            ) : (
                              <input
                                className="catalog-list-item-qty-selector-input"
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*[.,]?[0-9]+"
                                key={matchedProduct?.productVariantId}
                                onKeyDown={(e) => {
                                  e.key === 'Enter' &&
                                    onChangeQuantity(
                                      matchedProduct?.lineInOrder,
                                      quantityMap[
                                        matchedProduct?.productVariantId
                                      ]
                                    );
                                }}
                                onBlur={() => {
                                  onChangeQuantity(
                                    matchedProduct?.lineInOrder,
                                    quantityMap[
                                      matchedProduct?.productVariantId
                                    ]
                                  );
                                }}
                                onChange={(e) => {
                                  if (!isNaN(Number(e.target.value))) {
                                    let initialQuantiyMap = quantityMap;
                                    if (matchedProduct?.productVariantId) {
                                      initialQuantiyMap[
                                        matchedProduct?.productVariantId
                                      ] = Number(e.target.value);
                                    }
                                    setQuantityMap({ ...initialQuantiyMap });
                                  }
                                }}
                                value={
                                  quantityMap[matchedProduct?.productVariantId]
                                }
                              />
                            )}
                            <img
                              src={SVGS.PlusPrimaryCyan}
                              onClick={() =>
                                onIncrement(matchedProduct?.lineInOrder)
                              }
                            />
                          </div>
                        </div>
                      ) : (
                        <div
                          className="catalog-list-item-add-to-cart font-primary-semibold"
                          onClick={
                            matchedProduct?.isLoading
                              ? () => {}
                              : () => onAddToCart(item)
                          }
                        >
                          {matchedProduct?.isLoading ? (
                            <LoadingSpinner size={15} />
                          ) : (
                            <span>Add</span>
                          )}
                        </div>
                      )} */}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="catalog-image-result-footer"></div>
    </div>
  );
};

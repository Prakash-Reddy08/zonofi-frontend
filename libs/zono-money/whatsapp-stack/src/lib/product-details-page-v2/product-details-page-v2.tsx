import React from 'react';
import { ProductDetailsHeader } from '../product-details-header/product-details-header';
import { useProductDetailsPageV2 } from './hooks/use-product-details-page-v2';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { ProductDetailsImageGallery } from '../product-details-image-gallery/product-details-image-gallery';
import { ProductDetailsGalleryView } from '../product-details-gallery-view/product-details-gallery-view';
import './product-details-page-v2.scss';
import { onClickRaiseRequest } from '../utilities';
import { getFormattedAmount } from '@zonofi/common';

export const ProductDetailsPageV2: React.FC = () => {
  const {
    activeProductVariant,
    deleteVariantFromCart,
    getProductDetailsResponse,
    hideImages,
    hidePrice,
    isLoading,
    onAddToCart,
    onDecrementStagedVariant,
    onIncrementStagedVariant,
    onStagingTheVariant,
    orderId,
    productImages,
    productVariants,
    setShowImageGallery,
    showImageGallery,
    totalCartItems,
    waConfig,
    workspaceId,
  } = useProductDetailsPageV2();

  return (
    <>
      <div className="product-details-pagev2">
        {getProductDetailsResponse?.isLoading ? (
          <div className="product-details-loading">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            <ProductDetailsHeader
              productName={activeProductVariant?.name}
              totalCartItems={totalCartItems}
            />
            <div className="product-details-pagev2-body">
              {!hideImages && (
                <div className="product-details-pagev2-body-images">
                  <ProductDetailsImageGallery
                    images={productImages}
                    setShowImageGallery={setShowImageGallery}
                  />
                </div>
              )}
              <div className="product-details-pagev2-body-content">
                <div className="content-description">
                  <span className="content-description-title font-primary-bold">
                    Description
                  </span>
                  <span className="content-description-text font-primary">
                    {activeProductVariant?.shortDescription ?? '-'}
                  </span>
                </div>
                <div className="product-variants">
                  <div className="product-variants-header">
                    <span className="product-variants-header-text font-primary-semibold">
                      Select to add variant to cart
                    </span>
                  </div>
                  <div className="product-variants-body">
                    {productVariants?.map((variant) => {
                      return (
                        <div className="product-variant-item">
                          <div className="product-variant-item-left">
                            <img
                              src={
                                variant?.itemInCart?.inCart
                                  ? SVGS.SquareCheckboxDisabled
                                  : variant?.itemInCart?.staging
                                    ? SVGS.SquareCheckboxBlack
                                    : SVGS.SquareCheckboxUnchecked
                              }
                              alt=""
                              className="checkbox-icon"
                              onClick={() => {
                                onStagingTheVariant(variant?.productVariantId);
                              }}
                            />
                            <div className="product-variant-item-left-text">
                              <span className="product-variant-item-left-text-name font-primary">
                                {variant?.title}
                                {variant?.facets?.length
                                  ? `, ${variant.facets
                                      .map(
                                        (facet) =>
                                          `${facet.name}: ${facet.values
                                            ?.map((v) => v.facetValue)
                                            .join(', ')}`
                                      )
                                      .join(', ')}`
                                  : ''}
                              </span>
                              <span className="product-variant-item-left-text-price font-primary-semibold">
                                {!hidePrice && variant?.price
                                  ? getFormattedAmount(variant?.price)
                                  : '-'}
                              </span>
                            </div>
                          </div>
                          {(variant?.itemInCart?.inCart ||
                            variant?.itemInCart?.staging) && (
                            <div className="product-variant-item-right">
                              <div className="product-variant-item-right-button">
                                <img
                                  src={SVGS.MinuxIconBlue}
                                  alt=""
                                  onClick={() => {
                                    onDecrementStagedVariant(
                                      variant?.productVariantId
                                    );
                                  }}
                                />
                                {variant?.itemInCart?.quantity}
                                <img
                                  src={SVGS.AddIconBlue}
                                  alt=""
                                  onClick={() => {
                                    onIncrementStagedVariant(
                                      variant?.productVariantId
                                    );
                                  }}
                                />
                              </div>
                              <img
                                src={SVGS.DeleteRed}
                                alt=""
                                onClick={() => {
                                  deleteVariantFromCart(variant);
                                }}
                                style={{
                                  visibility: variant?.itemInCart?.inCart
                                    ? 'visible'
                                    : 'hidden',
                                }}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="product-details-pagev2-footer">
              <button
                className="product-details-footer-query-button"
                onClick={() => {
                  onClickRaiseRequest({
                    title: 'Need confirmation',
                    whatsappPhoneNo: waConfig?.whatsappPhoneNo,
                    workspaceId: workspaceId,
                  });
                }}
              >
                <img src={SVGS.WhatsAppIconWhite} alt="" />
                <div className="product-details-footer-query-button-text">
                  <span className="product-details-footer-query-button-text-small">
                    Any query?
                  </span>
                  <span className="product-details-footer-query-button-text-big font-primary-semibold">
                    Chat With Us
                  </span>
                </div>
              </button>
              <button
                className="product-details-footer-add-to-cart-button"
                onClick={() => onAddToCart()}
                disabled={true}
              >
                <img src={SVGS.CartIconWhite} alt="" />
                {isLoading ? (
                  <LoadingSpinner size={15} />
                ) : orderId ? (
                  'Add To Order'
                ) : (
                  'Add To Cart'
                )}
              </button>
            </div>
          </>
        )}
      </div>
      {showImageGallery && (
        <ProductDetailsGalleryView
          open={showImageGallery}
          onClose={() => setShowImageGallery(false)}
          images={productImages.map((image) => {
            let newImage = image;
            if (image && image.startsWith('http')) {
              const urlObj = new URL(image ?? '');
              if (urlObj) {
                urlObj.searchParams.set('width', '500');
                urlObj.searchParams.delete('height', '500');
                newImage = urlObj.toString();
              }
            }
            return {
              src: newImage,
              alt: activeProductVariant?.name,
              type: 'image',
            };
          })}
        />
      )}
    </>
  );
};

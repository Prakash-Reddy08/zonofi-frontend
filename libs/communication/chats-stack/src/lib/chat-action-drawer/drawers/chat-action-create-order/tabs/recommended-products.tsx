import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { ProductImage, TableSkeleton } from '@zonofi/shared';
import { SelectedProduct } from '../hooks/interface';
import {
  POLineData,
  SchemeTypes,
  useEditOrderMutation,
} from '@zonofi/seller-rtk-store';
import { useRecommendedProducts } from '../hooks/use-recommended-products';
import { Chips, ChipsListItem, SVGS } from '@zonofi/seller-components';
import { AddToCartBtn } from '../components/add-to-cart-btn';

interface CreateOrderRecommendedProductsProps {
  getCategoryStyles: any;
  productsInCart: POLineData[];
  handleAddToCart: (selectedProduct: SelectedProduct) => void;
  handleRemoveFromCart: (selectedProduct: SelectedProduct) => void;
  handleChangeQuantity: (selectedProduct: SelectedProduct) => void;
  callCartAPI: (val: {
    workspaceId: string;
    customerId: string;
    sellerWorkspaceId: string;
  }) => void;
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  addToCartAPIResponse: any;
}

export const CreateOrderRecommendedProducts: React.FC<
  CreateOrderRecommendedProductsProps
> = ({
  getCategoryStyles,
  productsInCart,
  handleAddToCart,
  handleRemoveFromCart,
  handleChangeQuantity,
  callCartAPI,
  editOrderResponse,
  addToCartAPIResponse,
}) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    fetchCampaignProductsResponse,
    productVariantIdToEditStateMap,
  } = useRecommendedProducts({
    callCartAPI,
    editOrderResponse,
    addToCartAPIResponse,
  });
  return (
    <>
      <div className="create-order-product-list-header">
        <CustomHeader
          left={[]}
          right={['search', 'pagination']}
          filter={{}}
          pagination={{
            startRecord:
              fetchCampaignProductsResponse?.data?.data?.startRecord || 1,
            endRecord:
              fetchCampaignProductsResponse?.data?.data?.endRecord || 0,
            totalRecords: fetchCampaignProductsResponse?.data?.data?.total || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              fetchCampaignProductsResponse?.data?.data?.total || 0 / pageSize
            ),
            pageSize: pageSize,
            setPageSize: (pageSize) => {
              setPageSize(pageSize);
              setPageNo(1);
            },
          }}
          search={{
            handleKeyEnter: () => {},
            showSearchCard: false,
            isLoading: fetchCampaignProductsResponse?.isLoading,
            placeholderText: 'Search with product title',
          }}
        />
      </div>
      {fetchCampaignProductsResponse?.isLoading ? (
        <div className="create-order-loading">
          <TableSkeleton columnCount={5} />
        </div>
      ) : (
        <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
          <div className="createOrderList">
            <table className="order-table">
              <thead>
                <tr>
                  <th className="primary-font-regular">Product Title</th>
                  <th className="primary-font-regular">Price</th>
                  <th
                    className="primary-font-regular"
                    style={{ paddingLeft: 28 }}
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {fetchCampaignProductsResponse?.data?.data?.products?.map(
                  (product, index) => {
                    const productVariant = product?.productVariants?.[0];
                    const productInCart = productsInCart?.find(
                      (i) => i?.productVariantId === productVariant?.id
                    );
                    const isLoading =
                      productVariantIdToEditStateMap[productVariant?.id || 0]
                        ?.isLoading || false;
                    const isAddingToCart =
                      productVariantIdToEditStateMap[productVariant?.id || 0]
                        ?.isAdding || false;
                    const categoryChips: ChipsListItem[] =
                      productVariant?.categories?.map((cat) => {
                        const { backgroundColor, color } =
                          getCategoryStyles(cat);
                        return {
                          backgroundColor,
                          color,
                          text: cat.categoryName,
                        };
                      }) || [];
                    return (
                      <tr key={product?.id} className="product-row">
                        <td>
                          <div className="product-info">
                            <ProductImage
                              productImage={
                                productVariant?.assets?.[0]?.redirectUrl
                              }
                            />
                            <div className="product-content-section">
                              <div className="product-title primary-font-bold">
                                {productVariant?.name}
                              </div>
                              {categoryChips.length > 0 && (
                                <div className="product-category-section">
                                  <Chips tags={categoryChips} />
                                </div>
                              )}
                              <div className="product-promotion primary-font-regular">
                                {productVariant?.promotions &&
                                  productVariant?.promotions?.length !== 0 &&
                                  productVariant.promotions.map((item) => (
                                    <div
                                      className={`product-promotion-item ${
                                        SchemeTypes.BUYXGETY ===
                                        item?.promotionType
                                          ? 'buy-x-get-y'
                                          : 'buy-x-get-discount'
                                      }`}
                                    >
                                      <img
                                        src={
                                          SchemeTypes.BUYXGETY ===
                                          item?.promotionType
                                            ? SVGS.FreeOfferSVG
                                            : SVGS.DiscountOfferSVG
                                        }
                                        width="20"
                                        height="20"
                                        alt="discount"
                                      />
                                      <span className="product-promotion-item-text primary-font-regular">
                                        {item?.name}
                                        {/* {item?.promotionType ===
                                        SchemeTypes.BUYXGETY
                                          ? `Buy ${item?.minQtyASC}, get ${item?.freeQtyASC} free`
                                          : `Buy ${item?.minQtyASC}, get ${item?.discount}% Discount`} */}
                                      </span>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="product-price primary-font-regular">
                          {getFormattedAmount(
                            (productVariant?.price ?? 0) / 100
                          )}
                        </td>
                        <td className="product-action">
                          <AddToCartBtn
                            isAddingToCart={isAddingToCart}
                            isLoading={isLoading}
                            handleAddToCart={() => {
                              handleAddToCart({
                                productVariantId:
                                  product?.productVariants?.[0]?.id,
                                minOrderQty:
                                  product?.productVariants?.[0]?.minOrderQty,
                                orderId: productInCart?.orderId,
                              });
                            }}
                            handleQuantityChange={(value) => {
                              if (value === productInCart?.quantity) return;
                              handleChangeQuantity({
                                productVariantId:
                                  product?.productVariants?.[0]?.id,
                                minOrderQty:
                                  product?.productVariants?.[0]?.minOrderQty,
                                qty: productInCart?.quantity,
                                newQty: value,
                                orderId: productInCart?.orderId,
                              });
                            }}
                            isAddedToCart={productInCart !== undefined}
                            quantity={productInCart?.quantity}
                            handleDelete={() => {
                              handleRemoveFromCart({
                                productVariantId:
                                  product?.productVariants?.[0]?.id,
                                minOrderQty:
                                  product?.productVariants?.[0]?.minOrderQty,
                                qty: productInCart?.quantity,
                                orderId: productInCart?.orderId,
                              });
                            }}
                          />
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { useAllProducts } from '../hooks/use-all-products';
import { COMMS_SVGS } from '../../../../assets';
import { getFormattedAmount } from '@zonofi/common';
import { ProductImage, TableSkeleton } from '@zonofi/shared';
import { SelectedProduct } from '../hooks/interface';
import { POLineData } from '@zonofi/seller-rtk-store';
import { useRecommendedProducts } from '../hooks/use-recommended-products';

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
}) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchCampaignProductsResponse,
  } = useRecommendedProducts({ callCartAPI });

  if (fetchCampaignProductsResponse?.isLoading) {
    return (
      <div className="create-order-loading">
        <TableSkeleton columnCount={5} />
      </div>
    );
  }

  return (
    <>
      <div className="create-order-product-list-header">
        <CustomHeader
          left={['tabs']}
          right={['pagination']}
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
        />
      </div>

      <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
        <div className="createOrderList">
          <table className="order-table">
            <thead>
              <tr>
                <th>Product Title</th>
                <th>Price</th>
                <th style={{ paddingLeft: 28 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {fetchCampaignProductsResponse?.data?.data?.products?.map(
                (product, index) => {
                  const productVariant = product?.productVariants?.[0];
                  const isAddedToCart = productsInCart?.find(
                    (i) => i?.productVariantId === productVariant?.id
                  );
                  return (
                    <tr key={product?.id} tabIndex={0}>
                      <td>
                        <div className="product-info">
                          <ProductImage
                            productImage={
                              productVariant?.assets?.[0]?.redirectUrl
                            }
                          />
                          <div className="product-content-section">
                            <div className="product-title">
                              {productVariant?.name}
                            </div>
                            <div className="product-category-section">
                              {productVariant?.categories?.map((cat, index) => {
                                const { backgroundColor, color } =
                                  getCategoryStyles(cat);
                                return (
                                  <span
                                    className="product-category"
                                    key={index}
                                    style={{
                                      backgroundColor,
                                      color,
                                      marginRight: '5px',
                                    }}
                                  >
                                    {cat?.categoryName}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="product-price">
                        {getFormattedAmount(productVariant?.price)}
                      </td>
                      <td className="product-action">
                        {isAddedToCart ? (
                          <button
                            onClick={() =>
                              handleRemoveFromCart({
                                productVariantId:
                                  product?.productVariants?.[0]?.id,
                                minOrderQty:
                                  product?.productVariants?.[0]?.minOrderQty,
                                qty: 0,
                              })
                            }
                            className="add-to-cart-btn"
                          >
                            Remove
                            <span className="carticon">
                              <COMMS_SVGS.DeleteIcon />
                            </span>
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              handleAddToCart({
                                productVariantId:
                                  product?.productVariants?.[0]?.id,
                                minOrderQty:
                                  product?.productVariants?.[0]?.minOrderQty,
                              })
                            }
                            className="add-to-cart-btn"
                          >
                            Add to Cart
                            <span className="carticon">
                              <COMMS_SVGS.RightArrowCart />
                            </span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

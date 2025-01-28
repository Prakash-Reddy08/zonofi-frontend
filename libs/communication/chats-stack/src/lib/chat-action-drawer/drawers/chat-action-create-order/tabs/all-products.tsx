import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { useAllProducts } from '../hooks/use-all-products';
import { getFormattedAmount } from '@zonofi/common';
import { ProductImage, TableSkeleton } from '@zonofi/shared';
import { SelectedProduct } from '../hooks/interface';
import { POLineData, useEditOrderMutation } from '@zonofi/seller-rtk-store';
import { AddToCartBtn } from '../components/add-to-cart-btn';

interface ChatActionCreateOrderAllProductsProps {
  getCategoryStyles: any;
  productsInCart: POLineData[];
  handleAddToCart: (selectedProduct: SelectedProduct) => void;
  handleRemoveFromCart: (selectedProduct: SelectedProduct) => void;
  handleChangeQuantity: (selectedProduct: SelectedProduct) => void;
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  callCartAPI: any;
  cartAPIResponse: any;
}

export const ChatActionCreateOrderAllProducts: React.FC<
  ChatActionCreateOrderAllProductsProps
> = ({
  getCategoryStyles,
  productsInCart,
  handleAddToCart,
  handleRemoveFromCart,
  handleChangeQuantity,
  editOrderResponse,
  callCartAPI,
  cartAPIResponse,
}) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchProductsResponse,
    productDetails,
  } = useAllProducts({ editOrderResponse, callCartAPI, cartAPIResponse });

  if (fetchProductsResponse?.isLoading) {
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
            startRecord: fetchProductsResponse?.data?.startRecord || 1,
            endRecord: fetchProductsResponse?.data?.endRecord || 0,
            totalRecords: fetchProductsResponse?.data?.total || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              fetchProductsResponse?.data?.total || 0 / pageSize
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
              {productDetails?.map((product) => {
                return (
                  <tr key={product?.productVariantId} tabIndex={0}>
                    <td>
                      <div className="product-info">
                        <ProductImage
                          productImage={product?.productImage || ''}
                        />
                        <div className="product-content-section">
                          <div className="product-title">{product?.name}</div>
                          <div className="product-category-section">
                            {product?.categories?.map((cat, index) => {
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
                      {getFormattedAmount((product?.ptr ?? 0) / 100)}
                    </td>
                    <td className="product-action">
                      <AddToCartBtn
                        isLoading={product.isLoading || false}
                        handleAddToCart={() => {
                          handleAddToCart({
                            productVariantId: product?.productVariantId || 0,
                            minOrderQty: product?.minOrderQty,
                            orderId: product?.lineInOrder?.orderId,
                          });
                        }}
                        handleQuantityChange={(value) => {
                          handleChangeQuantity({
                            productVariantId: product?.productVariantId || 0,
                            minOrderQty: product?.minOrderQty,
                            newQty: value,
                            orderId: product?.lineInOrder?.orderId,
                          });
                        }}
                        isAddedToCart={product.isAddedToCart}
                        quantity={product?.addedQty}
                        handleDelete={() => {
                          handleRemoveFromCart({
                            productVariantId: product?.productVariantId || 0,
                            minOrderQty: product?.minOrderQty,
                            newQty: 0,
                            orderId: product?.lineInOrder?.orderId,
                          });
                        }}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

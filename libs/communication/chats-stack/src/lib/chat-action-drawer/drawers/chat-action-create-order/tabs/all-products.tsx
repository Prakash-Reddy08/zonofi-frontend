import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { useAllProducts } from '../hooks/use-all-products';
import { COMMS_SVGS } from '../../../../assets';
import { getFormattedAmount } from '@zonofi/common';

export const ChatActionCreateOrderAllProducts: React.FC<any> = ({
  handleKeyDown,
  tableRefs,
  activeRow,
  getCategoryStyles,
  handleAddToCart,
  handleRemoveFromCart,
}) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchProductsResponse,
  } = useAllProducts();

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
        {/* <span className="dhamakaSale"> <COMMS_SVGS.CampaignSaleIcon /> {campaignName}</span> */}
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
            <tbody onKeyDown={handleKeyDown}>
              {fetchProductsResponse?.data?.products?.map((product, index) => {
                const productVariant = product?.productVariants?.[0];
                const isAddedToCart = false;
                return (
                  <tr
                    key={product?.id}
                    ref={(el) => (tableRefs.current[index] = el)}
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    className={activeRow === index ? 'active-row' : ''}
                  >
                    <td>
                      <div className="product-info">
                        <span className="product-image">
                          <COMMS_SVGS.ProductImage />
                        </span>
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
                          onClick={() => handleRemoveFromCart(product)}
                          className="add-to-cart-btn"
                        >
                          Remove
                          <span className="carticon">
                            <COMMS_SVGS.DeleteIcon />
                          </span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="add-to-cart-btn"
                        >
                          Add to Cart
                          <span className="carticon">
                            {activeRow === index ? (
                              <COMMS_SVGS.Rightarrow />
                            ) : (
                              <COMMS_SVGS.RightArrowCart />
                            )}
                          </span>
                        </button>
                      )}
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

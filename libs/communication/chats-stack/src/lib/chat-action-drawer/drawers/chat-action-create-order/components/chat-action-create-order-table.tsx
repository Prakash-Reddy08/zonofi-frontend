import { ThemeContext } from '@zonofi/shared';
import React from 'react';
import { COMMS_SVGS } from '../../../../assets';

export const ChatActionCreateOrderTable: React.FC<any> = ({
  filteredResults,
  handleKeyDown,
  tableRefs,
  activeRow,
  getCategoryStyles,
  cartItems,
  handleAddToCart,
  handleRemoveFromCart,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
      <div className="createOrderList">
        <table className="order-table" style={theme.fontConfig.regular}>
          <thead style={theme.fontConfig.bold}>
            <tr>
              <th>Product Title</th>
              <th>Price</th>
              <th style={{ paddingLeft: 28 }}>Action</th>
            </tr>
          </thead>
          <tbody onKeyDown={handleKeyDown}>
            {filteredResults.map((product, index) => (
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
                      <div
                        className="product-title"
                        style={theme.fontConfig.semiBold}
                      >
                        {product?.title}
                      </div>
                      <div className="product-category-section">
                        {product?.category.map((cat, index) => {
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
                              {cat}
                            </span>
                          );
                        })}
                      </div>
                      <div className="product-offer">
                        {product?.offer ? (
                          <>
                            <COMMS_SVGS.FreeOffer />
                            <span className="offer">{product?.offer}</span>
                          </>
                        ) : product?.discount ? (
                          <>
                            <COMMS_SVGS.DiscountOffer />
                            <span className="discount">
                              {product?.discount}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="product-price" style={theme.fontConfig.semiBold}>
                  ₹{product?.price}
                </td>
                <td className="product-action">
                  {!cartItems.find((item) => item.id === product?.id) ? (
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="add-to-cart-btn"
                      style={theme.fontConfig.semiBold}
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
                  ) : (
                    <button
                      onClick={() => handleRemoveFromCart(product)}
                      className="add-to-cart-btn"
                      style={theme.fontConfig.semiBold}
                    >
                      Remove
                      <span className="carticon">
                        <COMMS_SVGS.DeleteIcon />
                      </span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

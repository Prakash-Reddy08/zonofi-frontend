import // ProductCardVariant,
// getProductLineItems,
// useAppSelector,
'@zonofi/zono-money-store';
import './offline-cart-screen-content.scss';
import { SVGS } from '../../assets';
// import { ProductCard } from '../../product/product-card/product-card';

export const OfflineCartScreenContent: React.FC = () => {
  // const selectedProducts = useAppSelector(getProductLineItems);
  // const selectedProductsCount = selectedProducts?.length;

  return (
    <div className="offline-cart-content">
      <div className="offline-cart-content-header">
        <img src={SVGS.Products} alt="products-icon" />
        <span className="offline-cart-content-header-text font-semibold">
          {/* {selectedProductsCount} item{selectedProductsCount > 1 ? 's' : ''} */}
        </span>
      </div>
      <div className="offline-cart-content-wrapper">
        {/* <div className="offline-cart-content-wrapper-products">
          {selectedProducts?.map((product) => {
            return (
              <ProductCard
                key={product.productVariantId}
                variant={ProductCardVariant.ORDER_ADD}
                product={product}
              />
            );
          })}
        </div> */}
      </div>
      <div className="offline-cart-billing-summary">
        <div className="offline-cart-billing-summary-header font-semibold">
          <img src={SVGS.BillIcon} alt="bill summary icon" /> Order Summary
        </div>
        <div className="offline-cart-billing-summary-bill">
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <div className="offline-cart-billing-summary-bill-section-content">
              <span className="offline-cart-billing-summary-content-text">
                Total Items
              </span>
              <span className="offline-cart-billing-summary-content-value">
                2
              </span>
            </div>
            <div className="offline-cart-billing-summary-bill-section-content">
              <span className="offline-cart-billing-summary-content-text">
                Total Quantity
              </span>
              <span className="offline-cart-billing-summary-content-value">
                14
              </span>
            </div>
          </div>
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <div className="offline-cart-billing-summary-bill-section-content">
              <span className="offline-cart-billing-summary-content-tex">
                Order Amount
              </span>
              <span className="offline-cart-billing-summary-content-value">
                ₹2
              </span>
            </div>
            <div className="offline-cart-billing-summary-bill-section-content font-regular">
              <span className="offline-cart-billing-summary-content-text">
                Schema Savings
              </span>
              <span className="offline-cart-billing-summary-content-value green">
                -₹0
              </span>
            </div>
          </div>
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <div className="offline-cart-billing-summary-bill-section-content">
              <span className="offline-cart-billing-summary-content-tex">
                Gross Amount
              </span>
              <span className="offline-cart-billing-summary-content-value">
                ₹560
              </span>
            </div>
            <div className="offline-cart-billing-summary-bill-section-content font-regular">
              <span className="offline-cart-billing-summary-content-text">
                GST Tax
              </span>
              <span className="offline-cart-billing-summary-content-value green">
                + ₹20
              </span>
            </div>
          </div>
          <div className="offline-cart-billing-summary-bill-section font-semibold">
            <div className="offline-cart-billing-summary-bill-section-content">
              <div className="offline-cart-billing-summary-bill-section-content-total">
                <span className="offline-cart-billing-summary-bill-section-content-total-key font-semibold">
                  Estimated Order Value
                </span>
                <span className="offline-cart-billing-summary-bill-section-content-total-subKey">
                  Incl. all taxes and charges
                </span>
              </div>
              <span className="offline-cart-billing-summary-bill-section-content-totalValue font-semibold">
                ₹580
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

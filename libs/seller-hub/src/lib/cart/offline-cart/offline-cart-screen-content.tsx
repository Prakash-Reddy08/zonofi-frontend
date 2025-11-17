import {
  ProductCardVariant,
  ProductVariant,
  dispatch,
  getCartByCustomer,
  getProductLineItems,
  removeItemFromCart,
  updateItemInCart,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './offline-cart-screen-content.scss';
import { SVGS } from '../../assets';
import { useParams } from 'react-router-dom';
import { CartCard } from '../cart-card/cart-card';
import { OrderProductActionType } from '../../constants';

export const OfflineCartScreenContent: React.FC = () => {
  const { customerId } = useParams();
  const selectedProducts = useAppSelector(getProductLineItems);
  const selectedProductsCount = selectedProducts?.length;
  const cartData = useAppSelector((state) =>
    getCartByCustomer(state, customerId || '')
  );

  const onProductRemoveAndUpdate = (
    productVariant: ProductVariant,
    actionType?: OrderProductActionType
  ) => {
    if (actionType === OrderProductActionType.REMOVE) {
      dispatch(
        removeItemFromCart({
          customerId: customerId || '',
          line: {
            productVariantId: productVariant?.productVariantId,
          },
        })
      );
    } else if (actionType === OrderProductActionType.EDIT) {
      let oldData = cartData?.lines?.filter(
        (i) => i?.productVariantId === productVariant?.productVariantId
      )?.[0];
      dispatch(
        updateItemInCart({
          customerId: customerId || '',
          line: {
            ...oldData,
            productVariantId: productVariant?.productVariantId,
            quantity: productVariant?.newQty,
          },
        })
      );
    }
  };

  return (
    <div className="offline-cart-content">
      <div className="offline-cart-content-header">
        <img src={SVGS.Products} alt="products-icon" />
        <span className="offline-cart-content-header-text font-semibold">
          {selectedProductsCount} item{selectedProductsCount > 1 ? 's' : ''}
        </span>
      </div>
      <div className="offline-cart-content-wrapper">
        <div className="offline-cart-content-wrapper-products">
          {cartData?.lines?.map((productInCart) => {
            const product: ProductVariant = {
              // MAPPED FIELDS
              id: productInCart?.id ?? 0,
              sku: productInCart?.sku ?? '',
              productVariantId: productInCart?.productVariantId ?? 0,
              quantity: productInCart?.quantity ?? 0,
              price: Number(productInCart?.unitPrice) || 0,
              name: productInCart?.skuName ?? '',
              shortDescription: productInCart?.description ?? '',
              shortName: productInCart?.skuName ?? '',
              minOrderQty: productInCart?.minOrderQty ?? 0,

              // REQUIRED DEFAULTS
              facets: [],
              taxCategory: {} as any,
              enabled: true,
              MRP: 0,
              PTR: 0,
              isSpecial: false,
              sortOrder: 0,
              taxCategoryId: 0,
              productId: 0,
              ean: '',
              erpId: '',
              erpPriceUOM: 'EA',
              erpUOM: 'EA',
              ZINS: false,
              hsnCode: '',
              upcCode: '',
              baseUom: 'EA',
              warrentyInformation: '',
              condition: 'New',
              packSize: 1,
              manufacturingDate: null,
              expiryDate: null,
              bestBeforeOrAfter: null,
              bestAfter: null,
              maxOrderQty: 10,
              minRemShelfLife: null,
              qtyMultiplier: 1,
              grossWeight: 0,
              netWeight: 0,
              volume: 0,
              division: [],
              cfas: [],
              collections: [],
              promotions: [],
              stock: 0,
              sales: 0,
              margin: '0%',
              isActiveForOrderCfaIds: [],
              salesOrg: null,
              assets: [],
              categories: [],
              popularity: 0,
            };
            return (
              <CartCard
                key={productInCart?.productVariantId}
                variant={ProductCardVariant.ORDER_ADD}
                product={product}
                onProductRemoveAndUpdate={onProductRemoveAndUpdate}
              />
            );
          })}
        </div>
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

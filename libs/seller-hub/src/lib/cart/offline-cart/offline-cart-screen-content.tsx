import {
  Line,
  ProductCardVariant,
  ProductVariant,
  dispatch,
  getCartByCustomer,
  getWorkspaceId,
  removeItemFromCart,
  updateItemInCart,
  useAddItemToActiveOrderMutation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './offline-cart-screen-content.scss';
import { SVGS } from '../../assets';
import { useParams } from 'react-router-dom';
import { CartCard } from '../cart-card/cart-card';
import { OrderProductActionType } from '../../constants';
import { useMemo } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { CircularProgress } from '@mui/material';

export const OfflineCartScreenContent: React.FC = () => {
  const { customerId } = useParams();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const cartData = useAppSelector((state) =>
    getCartByCustomer(state, customerId || '')
  );

  const [addItemToActiveOrderAPI, addItemToActiveOrderAPIResponse] =
    useAddItemToActiveOrderMutation();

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

  const orderData = useMemo(() => {
    let skuCount = cartData?.lines?.length;
    let quantity = cartData?.lines?.reduce((acc, i) => {
      return acc + (i?.quantity || 0);
    }, 0);
    let orderAmount =
      cartData?.lines?.reduce((acc, i) => {
        return acc + Number(i?.unitPrice) * (i?.quantity || 1);
      }, 0) || 0;
    let schemeSaving = 0;
    let tax = 0;
    return {
      skuCount,
      quantity,
      orderAmount,
      schemeSaving: schemeSaving,
      grossAmount: orderAmount + schemeSaving,
      tax,
      orderValue: orderAmount + tax,
    };
  }, [cartData]);

  const onClickSync = () => {
    let lines: Line[] =
      cartData?.lines?.map((i) => {
        return {
          operator: 'add',
          productVariantId: i?.productVariantId,
          quantity: i?.quantity || 1,
        };
      }) || [];
    console.log('lines: ', lines);
    addItemToActiveOrderAPI({
      customerId: customerId || '',
      sellerWorkspaceId: sellerWorkspaceId,
      lines: lines,
    });
  };

  const onClickCheckout = () => {};

  console.log(
    'addItemToActiveOrderAPIResponse?.data: ',
    addItemToActiveOrderAPIResponse?.data
  );

  return (
    <div className="offline-cart-content">
      <div className="offline-cart-content-header">
        <img src={SVGS.Products} alt="products-icon" />
        <span className="offline-cart-content-header-text font-semibold">
          {cartData?.lines?.length} item
          {cartData?.lines?.length || 0 > 1 ? 's' : ''}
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

      {/* BILL SUMMARY */}
      <div className="offline-cart-billing-summary">
        <div className="offline-cart-billing-summary-header font-semibold">
          <img src={SVGS.BillIcon} alt="bill summary icon" /> Order Summary
        </div>

        <div className="offline-cart-billing-summary-bill">
          {/* Row 1 */}
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <SummaryRow label="Total Items" value={orderData.skuCount} />
            <SummaryRow label="Total Quantity" value={orderData.quantity} />
          </div>

          {/* Row 2 */}
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <SummaryRow
              label="Order Amount"
              value={getFormattedAmount(orderData.orderAmount)}
            />
            <SummaryRow
              label="Schema Savings"
              value={`-${getFormattedAmount(orderData.schemeSaving)}`}
              valueClass="green"
            />
          </div>

          {/* Row 3 */}
          <div className="offline-cart-billing-summary-bill-section font-regular">
            <SummaryRow
              label="Gross Amount"
              value={getFormattedAmount(orderData.grossAmount)}
            />
            <SummaryRow
              label="GST Tax"
              value={`+${getFormattedAmount(orderData.tax)}`}
            />
          </div>

          {/* FINAL TOTAL */}
          <div className="offline-cart-billing-summary-bill-section font-semibold">
            <div className="offline-cart-billing-summary-bill-section-content">
              <div className="offline-cart-billing-summary-bill-section-content-total">
                <span className="font-semibold">Estimated Order Value</span>
                <span className="offline-cart-billing-summary-bill-section-content-total-subKey">
                  Incl. all taxes and charges
                </span>
              </div>
              <span className="offline-cart-billing-summary-bill-section-content-totalValue font-semibold">
                {getFormattedAmount(orderData.orderValue)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="offline-cart-button-section">
        <div className="offline-cart-button-section-warning">
          <span className="font-semibold">
            Amount are only a cart estimate. Connect to the internet and click
            ‘Sync’ to fetch the actual details and values.
          </span>
        </div>
        <div
          className="offline-cart-button-section-checkout"
          onClick={onClickSync}
          aria-disabled={addItemToActiveOrderAPIResponse?.isLoading}
        >
          <button className="offline-cart-button-section-sync-button font-bold">
            {addItemToActiveOrderAPIResponse?.isLoading ? (
              <CircularProgress size={20} style={{ color: '#fff' }} />
            ) : (
              <>Sync Cart</>
            )}
          </button>
        </div>
      </div>

      {/* <div className="offline-cart-button-section">
        <div className="offline-cart-button-section-checkout">
          <button className="offline-cart-button-section-checkout-button font-bold">
            Checkout
          </button>
        </div>
      </div> */}
    </div>
  );
};

const SummaryRow = ({
  label,
  value,
  valueClass = '',
}: {
  label: string;
  value: any;
  valueClass?: string;
}) => (
  <div className="offline-cart-billing-summary-bill-section-content">
    <span className="offline-cart-billing-summary-content-text">{label}</span>
    <span
      className={`offline-cart-billing-summary-content-value ${valueClass}`}
    >
      {value}
    </span>
  </div>
);

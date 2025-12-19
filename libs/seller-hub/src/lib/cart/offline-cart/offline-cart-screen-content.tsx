/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
import {
  ErrorVariants,
  Line,
  ProductCardVariant,
  ProductVariant,
  addBulkItemsToCart,
  clearCartByCustomer,
  dispatch,
  getCartByCustomer,
  getCurrentCustomer,
  getWorkspaceId,
  removeItemFromCart,
  showToast,
  updateItemInCart,
  useAddItemToActiveOrderMutation,
  useAppSelector,
  useCheckoutOrdersMutation,
  OfflineTaskType,
  CustomerCart,
} from '@zonofi/zono-money-store';
import './offline-cart-screen-content.scss';
import { SVGS } from '../../assets';
import { useNavigate, useParams } from 'react-router-dom';
import { CartCard } from '../cart-card/cart-card';
import { OrderProductActionType } from '../../constants';
import { useEffect, useMemo } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { useNetworkContext } from '../../network';
import { CartSyncAndCheckout } from '../cart-footer-button/cart-sync-and-checkout';
import { triggerTask } from '../../queue/offline';

export const OfflineCartScreenContent: React.FC = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const { networkStatus: isOnline } = useNetworkContext();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const cartData = useAppSelector((state) =>
    getCartByCustomer(state, customerId || '')
  );
  const currentCustomer = useAppSelector(getCurrentCustomer);

  const [addItemToActiveOrderAPI, addItemToActiveOrderAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [cartCheckoutAPI, cartCheckoutAPIResponse] =
    useCheckoutOrdersMutation();

  const onProductRemoveAndUpdate = (
    productVariant: ProductVariant,
    actionType?: OrderProductActionType
  ) => {
    const oldData = cartData?.lines?.filter(
      (i) => i?.productVariantId === productVariant?.productVariantId
    )?.[0];

    const payload: CustomerCart = {
      lines: [
        {
          ...oldData,
          productVariantId: productVariant?.productVariantId,
          quantity: productVariant?.newQty,
        },
      ],
      doCheckout: !isOnline,
      customerName: currentCustomer?.customerName || '',
      companyName: currentCustomer?.customerName || '',
    };
    triggerTask(isOnline, {
      type: OfflineTaskType.PLACE_ORDER,
      customer: currentCustomer,
      payload,
      updater: (prev) => {
        if (!prev) return payload;

        const lineMap = new Map<number, (typeof payload.lines)[number]>();

        for (const line of prev.lines) {
          lineMap.set(line.productVariantId, line);
        }

        for (const line of payload.lines) {
          if (line.quantity === 0) {
            lineMap.delete(line.productVariantId);
          } else {
            lineMap.set(line.productVariantId, line);
          }
        }

        return {
          ...prev,
          ...payload,
          lines: Array.from(lineMap.values()),
        };
      },
      onSuccess: () => {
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
      },
    });
  };

  const orderSummary = useMemo(() => {
    let skuCount = cartData?.lines?.length;
    let quantity = cartData?.lines?.reduce((acc, i) => {
      return acc + (i?.quantity || 0);
    }, 0);
    let orderAmount =
      cartData?.orderAmount ||
      cartData?.lines?.reduce((acc, i) => {
        return acc + Number(i?.unitPrice) * (i?.quantity || 1);
      }, 0) ||
      0;
    let schemeSaving = 0;
    let tax = cartData?.tax || 0;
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

  const isSynced = useMemo(
    () =>
      cartData?.lines?.every(
        (line) => line?.id !== undefined && line?.id !== null
      ) || false,
    [cartData]
  );

  const onClickSync = () => {
    let lines: Line[] =
      cartData?.lines?.map((i) => {
        return {
          operator: 'add',
          productVariantId: i?.productVariantId,
          quantity: i?.quantity || 1,
        };
      }) || [];
    if (lines && isOnline) {
      lines?.length > 0 &&
        addItemToActiveOrderAPI({
          customerId: customerId || '',
          sellerWorkspaceId: sellerWorkspaceId,
          lines: lines,
        });
    }
  };

  const onClickCheckout = () => {
    if (cartData?.poFileId && isOnline) {
      cartCheckoutAPI({
        customerId: customerId || '',
        sellerWorkspaceId: sellerWorkspaceId,
        poFileIds: [cartData?.poFileId],
      });
    }
  };

  useEffect(() => {
    if (addItemToActiveOrderAPIResponse?.isSuccess) {
      let orderInfo = addItemToActiveOrderAPIResponse?.data?.orders?.[0];
      dispatch(
        addBulkItemsToCart({
          customerId: customerId || '',
          orderAmount: Number(orderInfo?.suggestedValueWithTax),
          tax: Number(orderInfo?.taxAmount),
          poFileId: orderInfo?.pofileId,
          lines: orderInfo?.orderLine || [],
          ...(orderInfo?.id && { orderId: orderInfo?.id }),
        })
      );
      dispatch(
        showToast({
          message: 'Cart Synced Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [addItemToActiveOrderAPIResponse]);

  useEffect(() => {
    if (cartCheckoutAPIResponse?.isSuccess && customerId) {
      dispatch(clearCartByCustomer(customerId));
      dispatch(
        showToast({
          message: 'Cart Checked out Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      navigate(`/customers/profile/${customerId}`);
    }
  }, [cartCheckoutAPIResponse]);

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
                variant={ProductCardVariant.ADD_TO_OFFLINE_CART}
                product={product}
                onProductRemoveAndUpdate={onProductRemoveAndUpdate}
              />
            );
          })}
        </div>
      </div>

      {/* BILL SUMMARY */}
      <div className="offline-cart-billing-summary-wrapper">
        <div className="offline-cart-billing-summary">
          <div className="offline-cart-billing-summary-header font-semibold">
            <img src={SVGS.BillIcon} alt="bill summary icon" /> Order Summary
          </div>

          <div className="offline-cart-billing-summary-bill">
            {/* Row 1 */}
            <div className="offline-cart-billing-summary-bill-section font-regular">
              <SummaryRow label="Total Items" value={orderSummary.skuCount} />
              <SummaryRow
                label="Total Quantity"
                value={orderSummary.quantity}
              />
            </div>

            {/* Row 2 */}
            <div className="offline-cart-billing-summary-bill-section font-regular">
              <SummaryRow
                label="Order Amount"
                value={getFormattedAmount(orderSummary.orderAmount)}
              />
              <SummaryRow
                label="Scheme Savings"
                value={`-${getFormattedAmount(orderSummary.schemeSaving)}`}
                valueClass="green"
              />
            </div>

            {/* Row 3 */}
            <div className="offline-cart-billing-summary-bill-section font-regular">
              <SummaryRow
                label="Gross Amount"
                value={getFormattedAmount(orderSummary.grossAmount)}
              />
              <SummaryRow
                label="GST Tax"
                value={`+${getFormattedAmount(orderSummary.tax)}`}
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
                  {getFormattedAmount(orderSummary.orderValue)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <CartSyncAndCheckout
        isSynced={isSynced}
        onClickSync={onClickSync}
        onClickCheckout={onClickCheckout}
        addItemToActiveOrderAPIResponse={addItemToActiveOrderAPIResponse}
        cartCheckoutAPIResponse={cartCheckoutAPIResponse}
      />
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

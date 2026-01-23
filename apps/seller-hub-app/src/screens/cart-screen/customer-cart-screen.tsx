import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../layout';
import {
  getExtraDetails,
  getWorkspaceId,
  ProductCardVariant,
  ProductVariant,
  useAppSelector,
  useLazyGetCartQuery,
  useLazyGetCartSummaryQuery,
} from '@zonofi/zono-money-store';
import './customer-cart-screen.scss';
import { useParams } from 'react-router-dom';
import { ReactComponent as CartProductIcon } from '@zonofi/svg-icons/cart-product.svg';
import { isEmpty } from 'lodash';
import {
  CartCard,
  EmptyStateView,
  mapCartLineToProductVariant,
  OrderSummary,
  OrderSummaryCard,
  SVGS,
} from '@zonofi/seller-hub';

export const CustomerCartScreen: React.FC = () => {
  const { customerId } = useParams();

  const workspaceId = useAppSelector(getWorkspaceId);
  const customerDetails = useAppSelector(getExtraDetails);

  const [fetchCart, fetchCartRes] = useLazyGetCartQuery();
  const [getCartSummaryAPI, cartSummaryRes] = useLazyGetCartSummaryQuery();

  const [cartData, setCartData] = useState<ProductVariant[]>([]);
  const [orderSummary, setOrderSummary] = useState<OrderSummary>();

  useEffect(() => {
    if (!workspaceId || !customerId) return;

    fetchCart({
      workspaceId,
      params: {
        customerId,
        sellerWorkspaceId: workspaceId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });

    getCartSummaryAPI({
      customerId,
      sellerWorkspaceId: workspaceId,
    });
  }, [workspaceId, customerId]);

  useEffect(() => {
    if (fetchCartRes.isSuccess && fetchCartRes.data) {
      const cartLines = fetchCartRes.data?.files?.[0]?.lines || [];
      setCartData(cartLines.map(mapCartLineToProductVariant));
    }
  }, [fetchCartRes]);

  useEffect(() => {
    if (cartSummaryRes.isSuccess && cartSummaryRes.data) {
      const summary = cartSummaryRes.data;
      const mappedSummary: OrderSummary = {
        skuCount: summary?.totalSKUCount,
        quantity: summary?.totalItemsCount,
        orderAmount: summary?.totalOrderValue,
        schemeSaving: summary?.totalDiscount,
        grossAmount: summary?.grossOrderNumber,
        tax: summary?.totalTax,
        orderValue: summary?.grossOrderValue,
      };

      setOrderSummary(mappedSummary);
    }
  }, [cartSummaryRes]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Cart',
        subtitle: customerDetails?.customerName || '',
      }}
      disableScroll
    >
      <div className="cart-products-view">
        <div className="cart-products-view--count-view">
          <CartProductIcon />
          <span className="cart-products-view--count-view-text font-semibold">
            {`${cartData.length} items`}
          </span>
        </div>

        <div className="cart-products-view--wrapper">
          {isEmpty(cartData) ? (
            <EmptyStateView
              imageSrc={SVGS.NoProductIcon}
              message="No Products found"
            />
          ) : (
            <div className="cart-products-view--wrapper-products">
              {cartData.map((product) => (
                <CartCard
                  key={product.id}
                  variant={ProductCardVariant.CUSTOMER_CART}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>

        <OrderSummaryCard
          orderSummary={orderSummary as OrderSummary}
          title="Bill Summary"
        />
      </div>
    </ScreenWrapper>
  );
};

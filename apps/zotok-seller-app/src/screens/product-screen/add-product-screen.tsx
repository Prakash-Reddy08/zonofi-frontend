import React, { useEffect } from 'react';
import './add-product-screen.scss';
import {
  ScreenWrapper,
  SearchBar,
  SVGS,
  View,
  Text,
  AddProductCard,
  useProductList,
  SpinnerLoader,
  OrderProductActionType,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useAppSelector,
  getOrderDetails,
  ProductVariant,
  useEditOrderMutation,
  dispatch,
  updateProductLineItems,
} from '@zonofi/zono-money-store';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const orderInfo = useAppSelector(getOrderDetails);
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';
  const { productsData, total, pageNo, lastItemRef, isPageLoading, onScroll } =
    useProductList();

  const [editRemoveOrderApi, editRemoveOrderResponse] = useEditOrderMutation();

  useEffect(() => {
    return () => {
      dispatch(updateProductLineItems([]));
    };
  }, []);

  const onAddPress = (product: ProductVariant) => {
    editRemoveOrderApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: orderInfo?.customerId,
        lines: [
          {
            operator: 'add',
            productVariantId: product.productVariantId,
            quantity: product.minOrderQty,
          },
        ],
        orderId: orderId,
      },
    });
  };

  useEffect(() => {
    if (
      editRemoveOrderResponse.isSuccess &&
      editRemoveOrderResponse.data &&
      editRemoveOrderResponse.data.orderLines.length > 0
    ) {
      const updatedItems = editRemoveOrderResponse.data.orderLines.map(
        (line) => ({
          productVariantId: line.productVariantId as number,
          productMOQ: line.minOrderQty as number,
          quantity: line.quantity as number,
        })
      );

      dispatch(updateProductLineItems(updatedItems));
    }
  }, [editRemoveOrderResponse]);

  const onProductRemoveAndUpdate = (
    product: ProductVariant,
    type: OrderProductActionType
  ) => {
    if (type === OrderProductActionType.REMOVE) {
      editRemoveOrderApi({
        workspaceId: sellerWorkspaceId,
        body: {
          customerId: orderInfo?.customerId,
          lines: [
            {
              productVariantId: product.productVariantId,
              quantity: 0,
            },
          ],
          orderId: orderId,
        },
      });
    } else {
      editRemoveOrderApi({
        workspaceId: sellerWorkspaceId,
        body: {
          customerId: orderInfo?.customerId,
          lines: [
            {
              operator: 'add',
              productVariantId: product.productVariantId,
              quantity: product.newQty as number,
            },
          ],
          orderId: orderId,
        },
      });
    }
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: `Add Products to ${orderInfo.customerName}`,
        subtitle: `Order ID: #${orderInfo.orderRefCode}`,
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.CrossIcon,
      }}
    >
      <View className="product-details-container">
        <SearchBar placeholderText={'Search for Product'} />
        {total > 0 && (
          <Text className="product-details-container-total-text font-semibold">{`${total} Products`}</Text>
        )}
      </View>

      <View className="product-card-container" onScroll={onScroll}>
        {productsData?.map((product) => {
          return (
            <AddProductCard
              key={product.id}
              product={product}
              onAddPress={(item) => onAddPress(item)}
              onProductRemoveAndUpdate={(item, type) =>
                onProductRemoveAndUpdate(item, type as OrderProductActionType)
              }
            />
          );
        })}
        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </ScreenWrapper>
  );
};

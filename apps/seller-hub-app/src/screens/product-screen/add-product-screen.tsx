import React from 'react';
import './add-product-screen.scss';
import {
  SearchBar,
  SVGS,
  View,
  Text,
  useProductByCustomerList,
  SpinnerLoader,
  OrderProductActionType,
  EmptyStateView,
  ProductCard,
  getTitleByVariant,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, getOrderDetails } from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { ScreenWrapper } from '../../layout';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);

  const {
    productsData,
    total,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    onAddProductPress,
    onReplaceProductPress,
    onProductRemoveAndUpdate,
  } = useProductByCustomerList();

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitleByVariant(orderInfo.variantType, orderInfo.customerName),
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
        {isEmpty(productsData) && (
          <EmptyStateView
            imageSrc={SVGS.NoProductIcon}
            message="No Products found"
          />
        )}

        {productsData?.map((product) => {
          return (
            <ProductCard
              variant={orderInfo?.variantType}
              key={product.id}
              product={product}
              onAddProductPress={onAddProductPress}
              onProductRemoveAndUpdate={(item, type) =>
                onProductRemoveAndUpdate(item, type as OrderProductActionType)
              }
              onReplaceProductPress={onReplaceProductPress}
            />
          );
        })}
        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </ScreenWrapper>
  );
};

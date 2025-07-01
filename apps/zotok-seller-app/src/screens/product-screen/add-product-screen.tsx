import React from 'react';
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
import { useNavigate } from 'react-router-dom';
import { useAppSelector, getOrderDetails } from '@zonofi/zono-money-store';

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
    onProductRemoveAndUpdate,
  } = useProductList();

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
              onAddProductPress={(item) => onAddProductPress(item)}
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

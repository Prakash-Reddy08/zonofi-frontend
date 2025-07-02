import React, { useMemo } from 'react';
import './add-product-screen.scss';
import {
  SearchBar,
  SVGS,
  View,
  Text,
  AddProductCard,
  useProductList,
  SpinnerLoader,
  OrderProductActionType,
  EmptyStateView,
  CatalogueView,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  getOrderDetails,
  getCatalogConfig,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { ScreenWrapper } from '../../layout';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);
  const catalogueConfig = useAppSelector(getCatalogConfig);
  const showImageViaConfig = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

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
        {isEmpty(productsData) && (
          <EmptyStateView
            imageSrc={SVGS.NoProductIcon}
            message="No Products found"
          />
        )}

        {productsData?.map((product) => {
          return (
            <AddProductCard
              key={product.id}
              product={product}
              onAddProductPress={(item) => onAddProductPress(item)}
              onProductRemoveAndUpdate={(item, type) =>
                onProductRemoveAndUpdate(item, type as OrderProductActionType)
              }
              showImage={showImageViaConfig}
            />
          );
        })}
        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </ScreenWrapper>
  );
};

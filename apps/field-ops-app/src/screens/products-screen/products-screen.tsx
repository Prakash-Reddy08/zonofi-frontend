/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useCallback } from 'react';
import './products-screen.scss';
import { ScreenWrapper } from '../layout';
import {
  CustomerProductList,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  PriceUpdatedProduct,
  ProductList,
  useCustomerProductListForCart,
} from '@zonofi/seller-hub';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import {
  CategoryTreeItem,
  ProductCardVariant,
  getCartByCustomer,
  getExtraDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';

export const FieldOpsProductsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { customerId, orderId } = useParams();
  const orderInfo = useAppSelector(getExtraDetails);
  const customerCart = useAppSelector((state) =>
    getCartByCustomer(state, customerId)
  );

  console.log('allCustomersCart: ', customerCart);

  const {
    productsData,
    lastItemRef,
    onReplaceProductPress,
    onProductRemoveAndUpdate,
    categoryTree,
    setSelectedCategories,
    total,
    onSearchCancel,
    searchKey,
    onScroll,
    isLoading,
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
    segmentFilters,
    setSelectedSegment,
    isEndOfList,
    onAddProductToCart,
    searchConfig,
  } = useCustomerProductListForCart();

  const getQuantityFromAllCustomerCart = useCallback(() => {
    let quantity = 0;
    const lines = customerCart?.lines || [];
    lines.forEach((line) => {
      quantity += line.quantity;
    });
    return quantity;
  }, [customerCart]);

  const CartComponent = () => {
    return (
      <div
        className="cart-icon"
        onClick={() => {
          navigate(`${FIELD_OPS_ROUTES.OFFLINE_CART_LIST}/${customerId}`);
        }}
      >
        <CartIcon color={'#ffffff'} />
        {customerCart?.lines?.length > 0 && (
          <div className="cart-icon-count font-regular">
            {customerCart?.lines?.length}
          </div>
        )}
      </div>
    );
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Products',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {},
          },
          {
            icon: <CartComponent />,
            allowCustomStyle: true,
          },
        ],
      }}
      disableScroll
    >
      <CustomerProductList
        data={productsData}
        lastItemRef={lastItemRef}
        onScroll={onScroll}
        variant={orderInfo?.variantType as ProductCardVariant}
        total={productsData?.length || 0}
        onAddProductPress={onAddProductToCart}
        onProductRemoveAndUpdate={(item, type) => {
          onProductRemoveAndUpdate(item, type);
        }}
        onReplaceProductPress={() => {}}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
        isEndOfList={isEndOfList}
        segments={segmentFilters}
        categories={categoryTree as CategoryTreeItem}
        updateSelectedCategories={setSelectedCategories}
        updateSelectedSegments={setSelectedSegment}
        searchConfig={searchConfig}
        setShowSearch={setShowSearch}
        onUpdatePrice={(item: PriceUpdatedProduct) => {
          console.log('updating item price : ', item);
        }}
      />
      {customerCart?.lines && customerCart?.lines?.length > 0 && (
        <div className="add-to-cart-container">
          <div
            className="add-to-cart font-regular"
            onClick={() => {
              navigate(`/cart/${customerId}`);
            }}
          >
            <div className="add-to-cart-info">
              <span>
                {String(customerCart?.lines?.length).padStart(2, '0')} Items
              </span>
              {'   '}•{'   '}
              <span>
                {String(getQuantityFromAllCustomerCart()).padStart(2, '0')}{' '}
                Quantity
              </span>
            </div>
            <div className="add-to-cart-action">
              Go To Cart <ArrowRightIcon htmlColor="#ffffff" />
            </div>
          </div>
        </div>
      )}
    </ScreenWrapper>
  );
};

import React from 'react';
import {
  useProductByCustomerList,
  OrderProductActionType,
  ProductList,
  getTitleByVariant,
  FilterButton,
  FIELD_OPS_ROUTES,
  NetworkStatus,
} from '@zonofi/seller-hub';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useAppSelector,
  getExtraDetails,
  FilterRoute,
  ProductCardVariant,
  CategoryTreeItem,
  getSelectedProducts,
} from '@zonofi/zono-money-store';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ScreenWrapper } from '../layout';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import './daybook-screen-add-product.scss';

export const DaybookScreenAddProduct: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  console.log('orderId : ', orderId);

  const orderInfo = useAppSelector(getExtraDetails);
  const selectedProducts = useAppSelector(getSelectedProducts);

  const {
    productsData,
    lastItemRef,
    onAddProductPress,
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
  } = useProductByCustomerList();

  const CartComponent = () => {
    return (
      <div
        className="cart-icon"
        onClick={() => {
          navigate(`${FIELD_OPS_ROUTES.OFFLINE_CART}/${orderId}`);
        }}
      >
        <CartIcon color={'#ffffff'} />
        {selectedProducts?.length > 0 && (
          <div className="cart-icon-count">{selectedProducts?.length}</div>
        )}
      </div>
    );
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitleByVariant(
          orderInfo?.variantType as ProductCardVariant,
          orderInfo.customerName
        ),
        subtitle: `Order ID: #${orderId}`,
        leftIcon: {
          icon: <CrossIcon color="#ffffff" />,
          onPress: () => navigate(-1),
        },
        search: {
          enabled: showSearch,
          placeholderText: 'Search for Products',
          onSearchAction: () => {
            setShowSearch(false);
            onSearchCancel();
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: <FilterButton route={FilterRoute.Product} />,
            onPress: () => setShowFilter(true),
          },
          {
            icon: <CartComponent />,
            allowCustomStyle: true,
          },
        ],
      }}
      disableScroll={true}
    >
      <ProductList
        data={productsData}
        lastItemRef={lastItemRef}
        onScroll={onScroll}
        variant={orderInfo?.variantType as ProductCardVariant}
        total={total}
        searchKey={searchKey as string}
        onAddProductPress={onAddProductPress}
        onProductRemoveAndUpdate={(item, type) =>
          onProductRemoveAndUpdate(item, type as OrderProductActionType)
        }
        onReplaceProductPress={onReplaceProductPress}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
        isEndOfList={isEndOfList}
        segments={segmentFilters}
        categories={categoryTree as CategoryTreeItem}
        updateSelectedCategories={setSelectedCategories}
        updateSelectedSegments={setSelectedSegment}
      />
    </ScreenWrapper>
  );
};

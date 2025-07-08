import React, { useState } from 'react';
import {
  useProductByCustomerList,
  OrderProductActionType,
  ProductList,
  getTitleByVariant,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, getOrderDetails } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../../layout';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);

  const {
    productsData,
    pageNo,
    lastItemRef,
    isPageLoading,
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
  } = useProductByCustomerList();

  const [showSearch, setShowSearch] = useState(false);

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitleByVariant(orderInfo.variantType, orderInfo.customerName),
        subtitle: `Order ID: #${orderInfo.orderRefCode}`,
        onLeftPress: () => navigate(-1),
        leftIcon: <CrossIcon color="#ffffff" />,
        search: {
          showSearch,
          placeholderText: 'Search for Product',
          onSearchLeft: () => {
            setShowSearch(false);
            onSearchCancel();
          },
        },
      }}
    >
      <ProductList
        data={productsData}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        onScroll={onScroll}
        isPageLoading={isPageLoading}
        variant={orderInfo?.variantType}
        total={total}
        searchKey={searchKey}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        onAddProductPress={onAddProductPress}
        onProductRemoveAndUpdate={(item, type) =>
          onProductRemoveAndUpdate(item, type as OrderProductActionType)
        }
        onReplaceProductPress={onReplaceProductPress}
        isLoading={isLoading}
      />
    </ScreenWrapper>
  );
};

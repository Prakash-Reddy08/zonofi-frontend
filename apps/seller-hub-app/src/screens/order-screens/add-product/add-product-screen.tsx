import React from 'react';
import './add-product-screen.scss';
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
    onScroll,
    onAddProductPress,
    onReplaceProductPress,
    onProductRemoveAndUpdate,
    categoryTree,
    setSelectedCategories,
    total,
    onSearchCancel,
    searchKey,
  } = useProductByCustomerList();

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitleByVariant(orderInfo.variantType, orderInfo.customerName),
        subtitle: `Order ID: #${orderInfo.orderRefCode}`,
        onLeftPress: () => navigate(-1),
        leftIcon: <CrossIcon color="#ffffff" />,
      }}
    >
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={orderInfo?.variantType}
        searchPlaceholder={'Search for Product'}
        total={total}
        searchKey={searchKey}
        onSearchCancel={onSearchCancel}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        onAddProductPress={onAddProductPress}
        onProductRemoveAndUpdate={(item, type) =>
          onProductRemoveAndUpdate(item, type as OrderProductActionType)
        }
        onReplaceProductPress={onReplaceProductPress}
      />
    </ScreenWrapper>
  );
};

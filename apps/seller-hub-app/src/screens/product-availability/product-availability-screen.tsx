import { ProductList, useProductList } from '@zonofi/seller-hub';
import React, { useState } from 'react';
import { BaseLayout } from '../../layout';
import {
  dispatch,
  ProductCardVariant,
  updateSelectedProducts,
} from '@zonofi/zono-money-store';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';

export const ProductAvailablityScreen: React.FC = () => {
  const {
    productsData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    categoryTree,
    setSelectedCategories,
    total,
    onSearchCancel,
    searchKey,
    toggleProductAvaiablity,
    isLoading,
    selectedProducts,
    onSelectProduct,
    setSelectedProducts,
  } = useProductList();

  const [showSearch, setShowSearch] = useState(false);
  const [sharing, setSharing] = useState<boolean>(false);

  return (
    <BaseLayout
      headerProps={{
        title: sharing ? 'Share Availabilty' : 'Product Availability',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          ...(!sharing
            ? [
                {
                  icon: <ShareIcon color="#ffffff" />,
                  onPress: () => setSharing(true),
                },
              ]
            : []),
        ],
        ...(sharing && {
          leftIcon: <BackArrow color="#ffffff" />,
          onLeftPress: () => {
            setSharing(false);
            setSelectedProducts(new Set());
            dispatch(updateSelectedProducts([]));
          },
        }),
        showSearch,
        placeholderText: 'Search for Product',
        onSearchLeft: () => {
          setShowSearch(false);
          onSearchCancel();
        },
      }}
      screenProps={{ onScroll }}
    >
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={
          sharing ? ProductCardVariant.SHARE_PRODUCT : ProductCardVariant.STOCK
        }
        total={total}
        searchKey={searchKey}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        toggleProductAvaiablity={toggleProductAvaiablity}
        isLoading={isLoading}
        selectedProducts={selectedProducts}
        onSelectProduct={onSelectProduct}
      />
    </BaseLayout>
  );
};

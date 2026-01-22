import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import './customer-products-list-screen.scss';
import {
  CategoryTreeItem,
  getExtraDetails,
  getWorkspaceId,
  ProductVariant,
  useAddItemToActiveOrderMutation,
  useAppSelector,
  useLazyGetCartQuery,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import {
  CartIconButton,
  CustomerProductCard,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  ProductFilters,
  SpinnerLoader,
  SVGS,
  useProductByCustomerList,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { isEmpty } from 'lodash';

export const CustomerProductsListScreen: React.FC = () => {
  const { customerId } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [cartLineByVariantId, setCartLineByVariantId] = useState<
    Map<number, any>
  >(new Map());

  const [addItemToActiveOrderAPI, addItemToActiveOrderAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [fetchCart, fetchCartRes] = useLazyGetCartQuery();

  const {
    productsData,
    lastItemRef,
    categoryTree,
    setSelectedCategories,
    total,
    searchKey,
    isLoading,
    setShowSearch,
    showSearch,
    segmentFilters,
    setSelectedSegment,
    isEndOfList,
    onScroll,
  } = useProductByCustomerList();

  const fetchCartApi = () => {
    fetchCart({
      workspaceId,
      params: {
        customerId: customerId || '',
        sellerWorkspaceId: workspaceId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  };

  useEffect(() => {
    if (!workspaceId || !customerId) return;
    fetchCartApi();
  }, [workspaceId, customerId]);

  useEffect(() => {
    if (
      addItemToActiveOrderAPIResponse.isSuccess &&
      addItemToActiveOrderAPIResponse?.data?.orders
    ) {
      setAddingProductId(null);
      fetchCartApi();
    }
  }, [addItemToActiveOrderAPIResponse]);

  useEffect(() => {
    if (fetchCartRes.isSuccess && fetchCartRes.data) {
      const cartLines = fetchCartRes?.data?.files?.[0]?.lines ?? [];
      const cartLineByVariantId = new Map<number, any>();
      cartLines.forEach((line) => {
        if (line?.productVariantId) {
          cartLineByVariantId.set(line.productVariantId, line);
        }
      });

      setCartLineByVariantId(cartLineByVariantId);
    }
  }, [fetchCartRes]);

  const onAddProduct = (item: ProductVariant) => {
    if (!item?.productVariantId) return;
    setAddingProductId(item.productVariantId);

    addItemToActiveOrderAPI({
      customerId: customerId || '',
      sellerWorkspaceId: workspaceId,
      lines: [
        {
          operator: 'add',
          productVariantId: item?.productVariantId,
          quantity: item?.quantity || 1,
        },
      ],
    });
  };

  const handleUpdate = (item: ProductVariant) => {
    addItemToActiveOrderAPI({
      customerId: customerId || '',
      sellerWorkspaceId: workspaceId,
      lines: [
        {
          operator: 'add',
          productVariantId: item?.productVariantId,
          quantity: item?.newQty || 1,
        },
      ],
    });
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Select Products',
        subtitle: customerDetails?.customerName,
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: (
              <CartIconButton
                customerId={customerId}
                cartStyle={'cart-view-style'}
                cartCount={
                  cartLineByVariantId?.size > 0
                    ? cartLineByVariantId?.size?.toString()
                    : ''
                }
              />
            ),
            allowCustomStyle: true,
          },
        ],
        search: {
          enabled: showSearch,
          onSearchAction: () => setShowSearch(false),
        },
      }}
      onScroll={onScroll}
    >
      <ProductFilters
        segments={segmentFilters}
        categories={categoryTree as CategoryTreeItem}
        updateSelectedCategories={setSelectedCategories}
        updateSelectedSegments={setSelectedSegment}
      />
      {isLoading ? (
        <ListSkeleton />
      ) : isEmpty(productsData) ? (
        <EmptyStateView
          imageSrc={SVGS.NoProductIcon}
          message={'No products found'}
        />
      ) : (
        <>
          <div className="customer-products-list-view">
            {searchKey && searchKey?.length > 0 && total > 0 && (
              <div className="product-list-search-text font-semibold">{`${total} Products Found`}</div>
            )}
            {productsData?.map((item, index) => {
              const cartLine = cartLineByVariantId.get(item.productVariantId);

              return (
                <CustomerProductCard
                  key={`${item?.id}-${index}`}
                  data={{
                    ...item,
                    quantity: cartLine?.quantity ?? item.quantity,
                  }}
                  onAddProduct={onAddProduct}
                  isAdding={addingProductId === item?.productVariantId}
                  handleUpdate={handleUpdate}
                  isInCart={!!cartLine}
                />
              );
            })}
          </div>
          <div ref={lastItemRef} className="product-last-item" />
          {!isEndOfList && <SpinnerLoader />}
          {isEndOfList && <EndListView />}
        </>
      )}
    </ScreenWrapper>
  );
};

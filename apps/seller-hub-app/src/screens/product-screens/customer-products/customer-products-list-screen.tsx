import React, { useEffect, useMemo, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import './customer-products-list-screen.scss';
import {
  CategoryTreeItem,
  getExtraDetails,
  getWorkspaceId,
  POLine,
  ProductVariant,
  UOM,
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
  SelectUOMDrawer,
  SpinnerLoader,
  SVGS,
  useProductByCustomerList,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { isEmpty } from 'lodash';

const formatValue = (value: number) => {
  return value < 10 ? `0${value}` : `${value}`;
};

export const CustomerProductsListScreen: React.FC = () => {
  const { customerId } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [cartLineByVariantId, setCartLineByVariantId] = useState<
    Map<number, any>
  >(new Map());
  const [uomModalState, setUomModalState] = useState<{
    open: boolean;
    line?: POLine;
  }>({
    open: false,
    line: undefined,
  });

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
      onCloseUomModal();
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

  const onUomChange = (uom: UOM) => {
    const lineItem = uomModalState.line;
    if (lineItem) {
      addItemToActiveOrderAPI({
        customerId: customerId || '',
        sellerWorkspaceId: workspaceId,
        lines: [
          {
            operator: 'add',
            productVariantId: lineItem?.productVariantId,
            quantity: Number(lineItem.quantity) * uom.packSize,
          },
        ],
      });
    }
  };

  const onCloseUomModal = () => {
    setUomModalState({ open: false, line: undefined });
  };

  const totalCartQuantity = useMemo(() => {
    return Array.from(cartLineByVariantId.values()).reduce(
      (sum, line) => sum + (line?.quantity || 0),
      0
    );
  }, [cartLineByVariantId]);

  return (
    <>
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
                  openUomModal={() =>
                    setUomModalState({ open: true, line: cartLine })
                  }
                />
              );
            })}
            <div ref={lastItemRef} />
            {!isEndOfList && <SpinnerLoader />}
            {isEndOfList && <EndListView />}
          </div>
        )}
      </ScreenWrapper>
      {cartLineByVariantId?.size > 0 && (
        <div className="bottom-view-cart-button-view">
          <div className="view-cart-button-view">
            <div>
              <span className="view-cart-button-view--left-text font-semibold">
                {`${formatValue(cartLineByVariantId?.size)} Items • ${formatValue(totalCartQuantity)} Qty`}
              </span>
            </div>
            <div className="view-cart-button-view--right">
              <span className="view-cart-button-view--right-text font-semibold">
                {'View Cart'}
              </span>
              <ArrowRight color="#ffffff" width={20} height={20} />
            </div>
          </div>
        </div>
      )}
      <SelectUOMDrawer
        open={uomModalState.open}
        onClose={onCloseUomModal}
        onUomChange={onUomChange}
        currentLine={uomModalState.line}
      />
    </>
  );
};

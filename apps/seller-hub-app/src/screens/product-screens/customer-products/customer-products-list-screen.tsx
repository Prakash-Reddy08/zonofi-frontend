import React, { useEffect } from 'react';
import { ScreenWrapper } from '../../layout';
import './customer-products-list-screen.scss';
import {
  CategoryTreeItem,
  clearOrderDetailsData,
  dispatch,
  removeOrderPricelist,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CartIconButton,
  CustomerProductCard,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  ProductFilters,
  SelectUOMDrawer,
  SELLER_WEBAPP_ROUTES,
  SpinnerLoader,
  SVGS,
  TouchableOpacity,
  useAddProductToCreateOrder,
  useProductByCustomerList,
  useScroll,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { isEmpty } from 'lodash';

const formatValue = (value: number) => {
  return value < 10 ? `0${value}` : `${value}`;
};

export const CustomerProductsListScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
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
  } = useProductByCustomerList({ customerId });

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const {
    customerName,
    addingProductId,
    cartLineByVariantId,
    uomModalState,
    totalCartQuantity,
    onUomChange,
    handleUpdate,
    onAddProduct,
    onOpenUomModal,
    onCloseUomModal,
  } = useAddProductToCreateOrder(String(customerId));

  useEffect(() => {
    const handleBrowserBack = () => {
      dispatch(clearOrderDetailsData());
      dispatch(removeOrderPricelist());
    };

    window.addEventListener('popstate', handleBrowserBack);
    return () => {
      window.removeEventListener('popstate', handleBrowserBack);
    };
  }, []);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Select Products',
          subtitle: customerName,
          leftIcon: {
            onPress: () => {
              navigate(-1);
              dispatch(clearOrderDetailsData());
              dispatch(removeOrderPricelist());
            },
          },
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: (
                <CartIconButton
                  customerId={customerId}
                  cartStyle={'cart-icon-view-style'}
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
        disableScroll
      >
        <div
          className="customer-products-list-content"
          ref={scrollRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onScroll={onScroll}
        >
          <ProductFilters
            segments={segmentFilters}
            categories={categoryTree as CategoryTreeItem}
            updateSelectedCategories={setSelectedCategories}
            updateSelectedSegments={setSelectedSegment}
          />
          {isLoading ? (
            <ListSkeleton className="customer-products-list-skeleton" />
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
                    openUomModal={() => onOpenUomModal(cartLine)}
                  />
                );
              })}
              <div ref={lastItemRef} />
              {!isEndOfList && <SpinnerLoader />}
              {isEndOfList && <EndListView />}
            </div>
          )}
        </div>
      </ScreenWrapper>
      {cartLineByVariantId?.size > 0 && (
        <TouchableOpacity
          className="bottom-view-cart-button-view"
          onPress={() =>
            navigate(
              SELLER_WEBAPP_ROUTES.CART.replace(':customerId', customerId ?? '')
            )
          }
        >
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
        </TouchableOpacity>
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

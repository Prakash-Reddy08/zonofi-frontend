import React from 'react';
import {
  APP_TYPE,
  CategoryTreeItem,
  FilterRoute,
  ProductCardVariant,
  ProductVariant,
  getAppState,
  getSearchKey,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductCardProps } from '../product-card/product-card';
import { isEmpty } from 'lodash';
import {
  EmptyStateView,
  EndListView,
  FilterModal,
  ListSkeleton,
  SpinnerLoader,
  searchComponents,
} from '../../components';
import { SVGS } from '../../assets';
import './customer-product-list.scss';
import { ProductFilters } from '../product-filters';
import { ChipFilterSection } from '../../types';
import { useScroll } from '../../hooks';
import { CartCard } from '../../cart';
import { SearchConfig } from '../../constants';

interface ProductListProps extends Omit<ProductCardProps, 'product'> {
  data: ProductVariant[];
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  total: number;
  isLoading: boolean;
  setShowFilter: React.Dispatch<React.SetStateAction<boolean>>;
  showFilter: boolean;
  filterIndex?: number;
  setFilterIndex?: (val: number) => void;
  isEndOfList?: boolean;
  segments?: ChipFilterSection[];
  categories?: CategoryTreeItem;
  updateSelectedCategories?: React.Dispatch<
    React.SetStateAction<CategoryTreeItem[]>
  >;
  updateSelectedSegments?: React.Dispatch<React.SetStateAction<string>>;
  searchConfig?: SearchConfig;
  setShowSearch?: (val: boolean) => void;
}

export const CustomerProductList: React.FC<ProductListProps> = ({
  data,
  onScroll,
  lastItemRef,
  total,
  variant,
  isLoading,
  setShowFilter,
  showFilter,
  selectedProducts,
  isEndOfList,
  segments: segmentFilters = [] as ChipFilterSection[],
  categories: categoryTree = {} as CategoryTreeItem,
  updateSelectedCategories: setSelectedCategories = () => {},
  updateSelectedSegments: setSelectedSegment = () => {},
  searchConfig = {} as SearchConfig,
  setShowSearch = () => {},
  ...props
}) => {
  const appState = useAppSelector(getAppState);
  const searchKey = useAppSelector(getSearchKey);

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const searchProp =
    appState === APP_TYPE.FIELDS_OPS
      ? { search: searchComponents({ searchConfig, setShowSearch }) }
      : undefined;

  console.log('searchProp : ', searchProp);
  return (
    <>
      <div
        className="customer-product-list"
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onScroll={onScroll}
      >
        <ProductFilters
          key={appState}
          segments={segmentFilters}
          categories={categoryTree as CategoryTreeItem}
          updateSelectedCategories={setSelectedCategories}
          updateSelectedSegments={setSelectedSegment}
          setShowSearch={setShowSearch}
          styles={
            appState === APP_TYPE.FIELDS_OPS && searchConfig?.enabled
              ? { padding: 0 }
              : {}
          }
          {...(searchProp && searchProp)}
        />
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            {searchKey?.length > 0 && total > 0 && (
              <span className="customer-product-list-total-text font-semibold">{`${total} Products Found`}</span>
            )}
            <div className="cart-card-container">
              {isEmpty(data) ? (
                <EmptyStateView
                  imageSrc={SVGS.NoProductIcon}
                  message="No Products found"
                />
              ) : (
                <>
                  {!isEmpty(data) &&
                    variant === ProductCardVariant.EDIT_PRICE && (
                      <div className="cart-card-container-header">
                        <span className="cart-card-container-header-text-v1 font-semibold">
                          {'Products'}
                        </span>
                        <span className="cart-card-container-header-text-v1 price-text-gap font-semibold">
                          {'Price'}
                        </span>
                      </div>
                    )}

                  {data?.map((product) => {
                    return (
                      <CartCard
                        key={`${product.id}-${appState}`}
                        variant={variant}
                        product={product}
                        {...props}
                      />
                    );
                  })}
                  <div ref={lastItemRef} />
                  {!isEndOfList && <SpinnerLoader />}
                  {isEndOfList && <EndListView />}
                </>
              )}
            </div>
          </>
        )}
      </div>
      <FilterModal
        route={FilterRoute.Product}
        onClose={() => setShowFilter(false)}
        open={showFilter}
      />
    </>
  );
};

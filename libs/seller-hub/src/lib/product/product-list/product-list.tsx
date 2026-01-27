import React from 'react';
import {
  CategoryTreeItem,
  FilterRoute,
  ProductCardVariant,
  ProductVariant,
} from '@zonofi/zono-money-store';
import { ProductCard, ProductCardProps } from '../product-card/product-card';
import { isEmpty } from 'lodash';
import {
  EmptyStateView,
  EndListView,
  FilterModal,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { SVGS } from '../../assets';
import './product-list.scss';
import { ProductFilters } from '../product-filters';
import { ChipFilterSection } from '../../types';
import { useScroll } from '../../hooks';

interface ProductListProps extends Omit<ProductCardProps, 'product'> {
  data: ProductVariant[];
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  total: number;
  searchKey: string;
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
}

export const ProductList: React.FC<ProductListProps> = ({
  data,
  onScroll,
  lastItemRef,
  total,
  searchKey,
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
  ...props
}) => {
  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();
  return (
    <>
      <div
        className="product-list"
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
          <ListSkeleton />
        ) : (
          <>
            {data.length > 0 && searchKey?.length > 0 && total > 0 && (
              <span className="product-list-total-text font-semibold">{`${total} Products Found`}</span>
            )}
            <div className="product-card-container">
              {isEmpty(data) ? (
                <EmptyStateView
                  imageSrc={SVGS.NoProductIcon}
                  message="No Products found"
                />
              ) : (
                <>
                  {!isEmpty(data) &&
                    variant === ProductCardVariant.EDIT_PRICE && (
                      <div className="product-card-container-header">
                        <span className="product-card-container-header-text-v1 font-semibold">
                          {'Products'}
                        </span>
                        <span className="product-card-container-header-text-v1 price-text-gap font-semibold">
                          {'Price'}
                        </span>
                      </div>
                    )}

                  {data?.map((product) => {
                    return (
                      <ProductCard
                        key={product.id}
                        variant={variant}
                        product={product}
                        selectedProducts={selectedProducts}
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

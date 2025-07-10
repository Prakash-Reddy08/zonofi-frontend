import React, { useEffect } from 'react';
import {
  CategoryTreeItem,
  dispatch,
  FilterRoute,
  getFilterByRoute,
  ProductCardVariant,
  ProductVariant,
  updateFiltersByRoute,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { ProductCard, ProductCardProps } from './product-card';
import { isEmpty } from 'lodash';
import {
  DEFINED_FILTERS,
  EmptyStateView,
  FilterModal,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { SVGS } from '../../assets';
import { NestedCategories } from '../nested-categories/nested-categories';
import './product-list.scss';

const route = FilterRoute.Product;
interface ProductListProps extends Omit<ProductCardProps, 'product'> {
  data: ProductVariant[];
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  pageNo: number;
  isPageLoading: boolean;
  categoryTree?: CategoryTreeItem;
  updateSelectedCategories: (val: CategoryTreeItem[]) => void;
  total: number;
  searchKey: string;
  isLoading: boolean;
  setShowFilter: React.Dispatch<React.SetStateAction<boolean>>;
  showFilter: boolean;
}

export const ProductList: React.FC<ProductListProps> = ({
  data,
  onScroll,
  lastItemRef,
  pageNo,
  isPageLoading,
  categoryTree,
  updateSelectedCategories,
  total,
  searchKey,
  variant,
  isLoading,
  setShowFilter,
  showFilter,
  ...props
}) => {
  const { filters } = useAppSelector(getFilterByRoute(route));
  const { listFilter = {} } = filters;

  useEffect(() => {
    if (isEmpty(listFilter)) initializeStaticFilters();
  }, [open]);

  const initializeStaticFilters = () => {
    const listFilter = DEFINED_FILTERS[route];
    dispatch(
      updateFiltersByRoute({ loading: false, route, filter: { listFilter } })
    );
  };

  return (
    <>
      <div className="product-list">
        {categoryTree && (
          <NestedCategories
            categories={categoryTree}
            updateSelectedCategories={updateSelectedCategories}
          />
        )}
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            {searchKey.length > 0 && total > 0 && (
              <Text className="product-list-total-text font-semibold">{`${total} Products Found`}</Text>
            )}
            <View className="product-card-container" onScroll={onScroll}>
              {isEmpty(data) && (
                <EmptyStateView
                  imageSrc={SVGS.NoProductIcon}
                  message="No Products found"
                />
              )}
              {!isEmpty(data) && variant === ProductCardVariant.EDIT_PRICE && (
                <View className="product-card-container-header">
                  <Text className="product-card-container-header-text-v1 font-semibold">
                    {'Products'}
                  </Text>
                  <Text className="product-card-container-header-text-v1 price-text-gap font-semibold">
                    {'Price'}
                  </Text>
                </View>
              )}

              {data?.map((product) => {
                return (
                  <ProductCard
                    key={product.id}
                    variant={variant}
                    product={product}
                    {...props}
                  />
                );
              })}
              <View ref={lastItemRef} />
              {isPageLoading && <SpinnerLoader />}
            </View>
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

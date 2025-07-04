import { CategoryTreeItem, ProductVariant } from '@zonofi/zono-money-store';
import React from 'react';
import { View, Text } from '../../common';
import { ProductCard, ProductCardProps } from './product-card';
import { isEmpty } from 'lodash';
import {
  EmptyStateView,
  SearchBar,
  SearchWithFilter,
  SpinnerLoader,
} from '../../components';
import { SVGS } from '../../assets';
import { NestedCategories } from '../nested-categories/nested-categories';
import './product-list.scss';

interface ProductListProps extends Omit<ProductCardProps, 'product'> {
  data: ProductVariant[];
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  pageNo: number;
  isPageLoading: boolean;
  categoryTree?: CategoryTreeItem;
  updateSelectedCategories: (val: CategoryTreeItem[]) => void;
  searchPlaceholder: string;
  total: number;
  onSearchCancel: () => void;
  searchKey: string;
}

export const ProductList: React.FC<ProductListProps> = ({
  data,
  onScroll,
  lastItemRef,
  pageNo,
  isPageLoading,
  categoryTree,
  searchPlaceholder,
  updateSelectedCategories,
  total,
  onSearchCancel,
  searchKey,
  ...props
}) => {
  return (
    <div className="product-list">
      <SearchWithFilter
        searchElement={(cancelBtn) => (
          <SearchBar
            placeholderText={searchPlaceholder}
            cancelButton={cancelBtn}
          />
        )}
        filterElement={
          categoryTree && (
            <NestedCategories
              categories={categoryTree}
              updateSelectedCategories={updateSelectedCategories}
            />
          )
        }
        onSearchCancel={onSearchCancel}
      />
      {searchKey.length > 0 && total > 0 && (
        <Text className="product-list-total-text font-semibold">{`${total} Products Found`}</Text>
      )}
      <View className="product-card-container" onScroll={onScroll}>
        {isEmpty(data) && (
          <EmptyStateView
            imageSrc={SVGS.NoProductIcon}
            message="No Products found"
            className="product-list-empty-view"
          />
        )}

        {data?.map((product) => {
          return <ProductCard key={product.id} product={product} {...props} />;
        })}
        <View ref={lastItemRef} />
        {isPageLoading && <SpinnerLoader />}
      </View>
    </div>
  );
};

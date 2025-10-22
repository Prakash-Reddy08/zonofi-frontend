import React from 'react';
import {
  FilterRoute,
  ProductCardVariant,
  ProductVariant,
} from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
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
  ...props
}) => {
  return (
    <>
      <View className="product-list">
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            {searchKey?.length > 0 && total > 0 && (
              <Text className="product-list-total-text font-semibold">{`${total} Products Found`}</Text>
            )}
            <View className="product-card-container" onScroll={onScroll}>
              {isEmpty(data) ? (
                <EmptyStateView
                  imageSrc={SVGS.NoProductIcon}
                  message="No Products found"
                />
              ) : (
                <>
                  {!isEmpty(data) &&
                    variant === ProductCardVariant.EDIT_PRICE && (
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
            </View>
          </>
        )}
      </View>
      <FilterModal
        route={FilterRoute.Product}
        onClose={() => setShowFilter(false)}
        open={showFilter}
      />
    </>
  );
};

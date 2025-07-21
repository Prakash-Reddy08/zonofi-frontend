import React, { useMemo } from 'react';
import {
  CategoryTreeItem,
  FilterRoute,
  dispatch,
  ProductCardVariant,
  ProductVariant,
  updateSelectedProducts,
  useAppSelector,
  getCatalogConfig,
  CatalogueView,
} from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { ProductCard, ProductCardProps } from './product-card';
import { isEmpty } from 'lodash';
import {
  EmptyStateView,
  FilterModal,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { SVGS } from '../../assets';
import { NestedCategories } from '../nested-categories/nested-categories';
import './product-list.scss';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import { useNavigate } from 'react-router-dom';
import {
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '../../constants';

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
  filterIndex?: number;
  setFilterIndex?: (val: number) => void;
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
  filterIndex = 0,
  setFilterIndex = (val: number) => {},
  selectedProducts,
  ...props
}) => {
  const navigate = useNavigate();
  const catalogueConfig = useAppSelector(getCatalogConfig);

  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

  return (
    <>
      <View className="product-list">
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
            {searchKey?.length > 0 && total > 0 && (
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
                    selectedProducts={selectedProducts}
                    {...props}
                  />
                );
              })}
              <View ref={lastItemRef} />
              {isPageLoading && <SpinnerLoader />}
            </View>
            {selectedProducts && selectedProducts?.size > 0 && (
              <View
                className="view-selected-items"
                onPress={() => {
                  console.log('going to view selected');
                  dispatch(
                    updateSelectedProducts(
                      data?.filter((i) => selectedProducts?.has(i?.id)) || []
                    )
                  );
                  navigate(SELLER_WEBAPP_SHARE_ROUTES.VIEW_SELECTED_PRODUCTS);
                }}
              >
                {showImage && (
                  <View className="view-selected-items-icons">
                    {data
                      ?.filter((i) => selectedProducts?.has(i?.id))
                      ?.slice(0, 3)
                      ?.map((i, idx) => (
                        <View
                          className="view-selected-items-icons-icon"
                          key={i?.productVariantId}
                          style={{
                            marginLeft: idx === 0 ? 0 : '-16px',
                            zIndex: idx,
                          }}
                        >
                          <img
                            src={i?.assets?.[0]?.redirectUrl}
                            alt="selected-icon"
                          />
                        </View>
                      ))}
                  </View>
                )}
                <View className="view-selected-items-container">
                  <Text className="view-selected-items-container-text font-semibold">
                    View Selected
                  </Text>
                  <Text className="view-selected-items-container-sub-text font-semibold">{`${
                    selectedProducts?.size
                  } item${selectedProducts?.size > 1 ? 's' : ''}`}</Text>
                </View>
                <View className="view-selected-items-arrow">
                  <RightArrow
                    color="#ffffff"
                    className="view-selected-items-arrow-icon"
                  />
                </View>
              </View>
            )}
          </>
        )}
      </View>
      <FilterModal
        route={FilterRoute.Product}
        onClose={() => setShowFilter(false)}
        openAtIndex={filterIndex}
        open={showFilter}
      />
    </>
  );
};

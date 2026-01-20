import React, { useMemo } from 'react';
import {
  CatalogueView,
  getCatalogConfig,
  ProductVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './customer-product-card.scss';
import { ProductImage } from '../../components';
import { ProductSegments } from '../product-segments/product-segments';
import { CategoryTags } from '../category-tags';
import { getFormattedAmount } from '@zonofi/common';
import { TouchableOpacity } from '@zonofi/seller-hub/common';

interface CustomerProductCardProps {
  data: ProductVariant;
}

export const CustomerProductCard: React.FC<CustomerProductCardProps> = ({
  data,
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);
  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

  return (
    <div className="customer-product-card">
      <div className="customer-product-card-data">
        {showImage && (
          <ProductImage productImage={data?.assets?.[0]?.redirectUrl} />
        )}

        <div>
          <div className="customer-product-card-name font-semibold">
            {data?.name}
          </div>
          {((data?.segments ?? [])?.length > 0 ||
            data?.categories?.length > 0) && (
            <div className="customer-product-meta-row">
              {(data?.segments ?? [])?.length > 0 && (
                <ProductSegments segments={data.segments ?? []} />
              )}
              {(data?.segments ?? [])?.length > 0 &&
                data?.categories?.length > 0 && (
                  <div className="customer-product-meta-divider" />
                )}
              {data?.categories?.length > 0 && (
                <CategoryTags categories={data.categories} />
              )}
            </div>
          )}

          <span className="customer-product-card-price font-semibold">
            {`Price: `}
            <span className="customer-product-card-price-value">
              {getFormattedAmount(data?.price)}
            </span>
          </span>
        </div>
      </div>

      <TouchableOpacity className="customer-product-card-add-button">
        <div className="customer-product-card-add-button-text font-semibold">
          {'Add'}
        </div>
      </TouchableOpacity>
    </div>
  );
};

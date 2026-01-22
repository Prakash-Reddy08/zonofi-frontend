import React, { useMemo, useState } from 'react';
import {
  CatalogueView,
  dispatch,
  ErrorVariants,
  getCatalogConfig,
  ProductVariant,
  showToast,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './customer-product-card.scss';
import { ProductImage, SpinnerLoader } from '../../components';
import { ProductSegments } from '../product-segments/product-segments';
import { CategoryTags } from '../category-tags';
import { getFormattedAmount, toMajorCurrency } from '@zonofi/common';
import { TouchableOpacity } from '@zonofi/seller-hub/common';
import { QuantityEditorCard } from '../../order/quantity-editor/quantity-editor';
import { mapProductVariantToOrderProduct } from '../../helper';
import { ProductFacets } from '../product-facets/product-facets';

interface CustomerProductCardProps {
  data: ProductVariant;
  onAddProduct?: (item: ProductVariant) => void;
  isAdding?: boolean;
  isInCart?: boolean;
  handleUpdate: (updatedLine: ProductVariant) => void;
  openUomModal?: () => void;
}

export const CustomerProductCard: React.FC<CustomerProductCardProps> = ({
  data,
  onAddProduct,
  isAdding,
  isInCart,
  handleUpdate,
  openUomModal,
}) => {
  const catalogueConfig = useAppSelector(getCatalogConfig);
  const showImage = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );
  const productMOQ = useMemo(() => data?.minOrderQty || 1, [data]);
  const orderProduct = useMemo(
    () => mapProductVariantToOrderProduct(data),
    [data]
  );

  const [editState, setEditState] = useState({ price: false, quantity: false });
  const [inputState, setInputState] = useState({ price: '', quantity: 0 });

  const onMinusPresss = () => {
    if (Number(data?.quantity) - productMOQ >= productMOQ) {
      handleUpdate({
        ...data,
        newQty: Number(data?.quantity) - productMOQ,
      });
    }
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const onPlusPress = () => {
    handleUpdate({
      ...data,
      newQty: Number(data?.quantity) + productMOQ,
    });
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const onInputQuantityUpdate = () => {
    if (inputState.quantity) {
      if (inputState.quantity.toString().length > 3) {
        dispatch(
          showToast({
            message: 'Product quantity should be less than 1000',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      } else {
        handleUpdate({
          ...data,
          newQty: inputState.quantity,
        });
      }
    }
  };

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
          {(data?.facets?.length > 0 ||
            (data?.segments ?? [])?.length > 0 ||
            data?.categories?.length > 0) && (
            <div className="customer-product-meta-row">
              {data?.facets?.length > 0 && (
                <ProductFacets facets={data?.facets} isProductPricing={true} />
              )}
              {data?.facets?.length > 0 &&
                (data?.segments ?? [])?.length > 0 && (
                  <div className="customer-product-meta-divider" />
                )}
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

      {isInCart ? (
        <div className="customer-product-card-edit-card">
          <QuantityEditorCard
            quantity={
              editState.quantity ? inputState.quantity : Number(data?.quantity)
            }
            price={
              (editState.quantity
                ? inputState.quantity
                : Number(data?.quantity)) * Number(data?.price)
            }
            onQuantityChange={(val) => {
              setEditState((prev) => ({ ...prev, quantity: true }));
              setInputState((prev) => ({ ...prev, quantity: val }));
            }}
            onInputBlur={() => {
              onInputQuantityUpdate();
              setEditState((prev) => ({ ...prev, quantity: false }));
            }}
            onMinusPress={onMinusPresss}
            onPlusPress={onPlusPress}
            disable={
              (editState.quantity
                ? inputState.quantity
                : Number(data?.quantity)) <= productMOQ
            }
            showRemoveLine={false}
            openUomModal={openUomModal}
            product={orderProduct}
          />
        </div>
      ) : (
        <TouchableOpacity
          className={`customer-product-card-add-button ${
            isAdding ? 'loading' : 'normal'
          }`}
          onPress={() => onAddProduct?.(data)}
        >
          {isAdding ? (
            <SpinnerLoader color={'#000'} size={18} />
          ) : (
            <div className="customer-product-card-add-button-text font-medium">
              {'Add'}
            </div>
          )}
        </TouchableOpacity>
      )}
    </div>
  );
};

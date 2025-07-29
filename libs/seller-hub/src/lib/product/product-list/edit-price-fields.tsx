import { useState } from 'react';
import './product-list.scss';
import { View } from '../../common';
import { RupeeInputField } from '../../components';
import { ProductVariant } from '@zonofi/zono-money-store';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';

interface EditPriceFieldsProps {
  product: ProductVariant;
  updatedProducts?: ProductPriceUpdateMap;
  onUpdatePrice?: (item: PriceUpdatedProduct) => void;
}

export const EditPriceFields: React.FC<EditPriceFieldsProps> = ({
  product,
  updatedProducts,
  onUpdatePrice,
}) => {
  const currentProduct = updatedProducts?.[product.id.toString()];
  const initialPrice = (
    (currentProduct ? currentProduct?.price : product?.price) / 100
  ).toString();

  const [price, setPrice] = useState(initialPrice);

  const update = () => {
    if (Number(price) !== product?.price / 100) {
      onUpdatePrice?.({
        pvId: product.id,
        productId: product.parentProductId ?? 0,
        price: Number(price) * 100,
        ptr: Number(product.PTR) * 100,
      });
    }
  };

  return (
    <View className="product-edit-price-view">
      <RupeeInputField
        value={price}
        onChange={setPrice}
        onInputBlur={update}
        inputWidth={60}
        inputHeight={30}
      />
    </View>
  );
};

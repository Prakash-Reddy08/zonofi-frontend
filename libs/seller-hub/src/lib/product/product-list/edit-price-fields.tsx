import { useState } from 'react';
import './product-list.scss';
import { View, Text } from '../../common';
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
  const initialMargin = (
    (currentProduct ? currentProduct?.ptr : Number(product?.PTR)) / 100
  ).toString();

  const [price, setPrice] = useState(initialPrice);
  const [margin, setMargin] = useState(initialMargin);

  const update = () => {
    onUpdatePrice?.({
      pvId: product.id,
      productId: product.parentProductId ?? 0,
      price: Number(price) * 100,
      ptr: Number(margin) * 100,
    });
  };

  return (
    <View className="product-edit-price-view">
      <View>
        <Text className="edit-title font-medium">{'Price'}</Text>
        <RupeeInputField
          value={price}
          onChange={setPrice}
          onInputBlur={update}
          inputWidth={100}
          inputHeight={30}
        />
      </View>

      <View>
        <Text className="edit-title font-medium">{'Price with Margin'}</Text>
        <RupeeInputField
          value={margin}
          onChange={setMargin}
          onInputBlur={update}
          inputWidth={100}
          inputHeight={30}
          inputColor="#8C3CFF"
        />
      </View>
    </View>
  );
};

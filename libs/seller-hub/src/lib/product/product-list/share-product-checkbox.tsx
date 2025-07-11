import React from 'react';
import { ProductVariant } from '@zonofi/zono-money-store';
import { View } from '../../common';
import { SVGS } from '../../assets';

interface ShareProductCheckboxProps {
  product: ProductVariant;
  selectedProducts: Set<number>;
  onSelectProduct: (val: number) => void;
}

export const ShareProductCheckbox: React.FC<ShareProductCheckboxProps> = ({
  product,
  selectedProducts,
  onSelectProduct,
}) => {
  return (
    <View className="product-card-share-checkbox">
      <View
        className={`product-card-share-checkbox-box ${
          selectedProducts?.has(product?.id) ? 'checked' : ''
        }`}
        onPress={() => onSelectProduct(product?.id)}
      >
        {selectedProducts?.has(product.id) ? (
          <img src={SVGS.Checked} alt="selected" />
        ) : null}
      </View>
    </View>
  );
};

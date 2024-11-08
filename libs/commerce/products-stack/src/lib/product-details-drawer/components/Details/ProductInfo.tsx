import React from 'react';
import { ProductDetails } from '../../types/ProductTypes';

interface ProductInfoProps {
  product: ProductDetails;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  return (
    <div className="product-info">
      <img src={product.image} alt={product.name} />
      <div>
        <p className="text-sm text-gray-500">SKU: {product.sku} • Free Product</p>
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <div className="tags">
          {product.tags.map(tag => (
            <span key={tag} className={tag.toLowerCase()}>
              {tag}
            </span>
          ))}
        </div>
        <p className="text-xl font-bold">₹{product.price}</p>
      </div>
    </div>
  );
};

export default ProductInfo;
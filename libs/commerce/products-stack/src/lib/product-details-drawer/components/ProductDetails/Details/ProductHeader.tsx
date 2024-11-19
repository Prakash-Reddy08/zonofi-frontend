import React from 'react';
import { Product } from '../../../types/product';
import './ProductHeader.scss';

interface ProductHeaderProps {
  product: Product;
}

const ProductHeader: React.FC<ProductHeaderProps> = ({ product }) => {
  return (
    <div className="product-header">
      <div className="product-image">
        <img
          src={product?.redirectUrl}
          width={72}
          height={72}
          alt={product.name}
        />
      </div>
      <div className="product-info">
        <div className="sku-info">
          <span>SKU: {product.sku}</span>
          {product.isFreeProduct && (
            <span className="free-product">• Free Product</span>
          )}
        </div>
        <h2>{product.name}</h2>
        <div className="tags">
          {product.tags.map((tag) => (
            <span key={tag} className={`tag ${tag.toLowerCase()}`}>
              {tag}
            </span>
          ))}
        </div>
        <div className="price">{product.price}</div>
      </div>
    </div>
  );
};

export default ProductHeader;
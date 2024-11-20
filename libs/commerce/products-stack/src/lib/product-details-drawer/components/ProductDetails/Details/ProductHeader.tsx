import React from 'react';
import './ProductHeader.scss';
import { Chip } from '@mui/material';
import { Product } from './DetailsTab';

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

        <div className="price">{product.price}</div>
        <div className="tags">
          {product.categories?.map((category) => (
            <span className="tag" key={category.categoryName}>
              {category.categoryName}
            </span>
          ))}
        </div>
        {/* <div className="categori">
          <Chip label="Draft" />
        </div> */}
      </div>
    </div>
  );
};

export default ProductHeader;

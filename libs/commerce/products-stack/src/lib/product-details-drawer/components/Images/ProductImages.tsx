import React from 'react';
import { ProductImage } from '../../types/ProductTypes';

interface ProductImagesProps {
  images: ProductImage[];
}

const ProductImages: React.FC<ProductImagesProps> = ({ images }) => {
  return (
    <div className="product-images">
      {images.map((image, index) => (
        <img key={index} src={image.url} alt={image.alt} />
      ))}
    </div>
  );
};

export default ProductImages;
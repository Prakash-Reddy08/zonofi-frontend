import React from 'react';

interface GrowCustomerDetailsNoInfoProps {
  image: string;
  title?: string;
  imageWidth?: number;
  imageHeight?: number;
}
export const GrowCustomerDetailsNoInfo: React.FC<
  GrowCustomerDetailsNoInfoProps
> = ({ image, title = 'No data found', imageWidth = 80, imageHeight = 80 }) => {
  return (
    <div className="no-data-found-container">
      <img src={image} alt={title} width={imageWidth} height={imageHeight} />
      <span className="primary-font-semibold seller-font-size-regular">
        {title}
      </span>
    </div>
  );
};

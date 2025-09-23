import React from 'react';

interface GrowCustomerDetailsNoInfoProps {
  image: string;
  title?: string;
}
export const GrowCustomerDetailsNoInfo: React.FC<
  GrowCustomerDetailsNoInfoProps
> = ({ image, title = 'No data found' }) => {
  return (
    <div className="no-data-found-container">
      <img src={image} alt={title} width={80} height={80} />
      <span className="primary-font-semibold seller-font-size-regular">
        {title}
      </span>
    </div>
  );
};

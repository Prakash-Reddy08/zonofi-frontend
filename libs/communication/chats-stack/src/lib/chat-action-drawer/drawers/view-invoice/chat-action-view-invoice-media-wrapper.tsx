import React from 'react';

export const InvoiceMediaWrapper: React.FC<{
  src: string;
}> = ({ src }) => {
  return (
    <div className="invoice-media-wrapper">
      <img src={src} />
    </div>
  );
};

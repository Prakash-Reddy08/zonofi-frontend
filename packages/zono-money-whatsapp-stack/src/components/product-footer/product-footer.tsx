import React from 'react';
import './product-footer.scss';

interface ProductFooterProps {
  onCancel: () => void;
  onContinue: () => void;
}

export const ProductFooter: React.FC<ProductFooterProps> = ({
  onCancel,
  onContinue,
}) => {
  return (
    <footer className="product-footer">
      <button className="secondary-button" onClick={onCancel}>
        Cancel
      </button>
      <button className="primary-button" onClick={onContinue}>
        Continue
      </button>
    </footer>
  );
};

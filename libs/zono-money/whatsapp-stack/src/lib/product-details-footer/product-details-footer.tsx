import React from 'react';
import './product-details-footer.scss';
import { SVGS } from '@zonofi/zono-money-design-system';

interface ProductFooterProps {
  onCancel: () => void;
  onContinue: () => void;
}

export const ProductFooter: React.FC<ProductFooterProps> = ({ onCancel, onContinue }) => {
  const [enabled, setEnabled] = React.useState(false);
    return (
    <footer className="product-footer">
      <button className="secondary-button" onClick={onCancel}>
        Raise Request
      </button>
      {!enabled && <button className="primary-button" onClick={ () => {
        setEnabled(true)
        onContinue()}}>
        Add
      </button>}
       { enabled &&<button className="quantity-input" onClick={ () => {
        setEnabled(true)
        onContinue()}}>
        <img src={SVGS.MinusPrimaryCyan} />
        <input type="number" />
        <img src={SVGS.PlusPrimaryCyan} />
      </button> }
    </footer>
  );
};
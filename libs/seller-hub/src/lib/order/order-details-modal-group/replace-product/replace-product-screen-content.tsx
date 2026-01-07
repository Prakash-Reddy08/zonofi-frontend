import './replace-product-screen-content.scss';
import { ReplaceProductCard } from './replace-product-card';
import { useProductByCustomerList } from '../../../product';

interface ReplaceProductScreenContentProps {
  onClose?: () => void;
}

export const ReplaceProductScreenContent: React.FC<
  ReplaceProductScreenContentProps
> = ({ onClose }) => {
  const { productsData, onReplaceProductPress, isReplaceProductLoading } =
    useProductByCustomerList({ onReplaceSuccess: onClose });

  return (
    <div className="replace-product-screen-content">
      {productsData.map((product) => (
        <ReplaceProductCard
          key={product.id}
          product={product}
          onReplaceProductPress={onReplaceProductPress}
          isLoading={isReplaceProductLoading}
        />
      ))}
    </div>
  );
};

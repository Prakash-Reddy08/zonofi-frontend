import './replace-product-screen-content.scss';
import { ReplaceProductCard } from './replace-product-card';
import { useProductByCustomerList } from '../../product';

interface ReplaceProductScreenContentProps {}

export const ReplaceProductScreenContent: React.FC<
  ReplaceProductScreenContentProps
> = () => {
  const { productsData, onReplaceProductPress, isReplaceProductLoading } =
    useProductByCustomerList();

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

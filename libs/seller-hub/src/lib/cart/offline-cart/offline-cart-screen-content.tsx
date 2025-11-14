import // ProductCardVariant,
// getProductLineItems,
// useAppSelector,
'@zonofi/zono-money-store';
import './offline-cart-screen-content.scss';
import { SVGS } from '../../assets';
// import { ProductCard } from '../../product/product-card/product-card';

export const OfflineCartScreenContent: React.FC = () => {
  // const selectedProducts = useAppSelector(getProductLineItems);
  // const selectedProductsCount = selectedProducts?.length;

  return (
    <div className="offline-cart-content">
      <div className="offline-cart-content-header">
        <img src={SVGS.Products} alt="products-icon" />
        <span className="offline-cart-content-header-text font-semibold">
          {/* {selectedProductsCount} item{selectedProductsCount > 1 ? 's' : ''} */}
        </span>
      </div>
      <div className="offline-cart-content-wrapper">
        {/* <div className="offline-cart-content-wrapper-products">
          {selectedProducts?.map((product) => {
            return (
              <ProductCard
                key={product.productVariantId}
                variant={ProductCardVariant.ORDER_ADD}
                product={product}
              />
            );
          })}
        </div> */}
      </div>
    </div>
  );
};

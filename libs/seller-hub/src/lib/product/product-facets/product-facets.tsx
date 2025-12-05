import { ProductVariant } from '@zonofi/zono-money-store';
import { ExpandableMenu, ExpandableMenuItem } from '../../components';
import './product-facets.scss';

interface ProductFacetsProps {
  product: ProductVariant;
  isProductPricing: boolean;
}

export const ProductFacets: React.FC<ProductFacetsProps> = ({
  product,
  isProductPricing,
}) => {
  const isVisible = !!product?.facets?.length;
  const firstFacet = product.facets[0];
  const additionalFacets = product.facets.slice(1);

  const mainContent = (
    <span className="facet font-semibold">
      {firstFacet?.name}:{' '}
      <span className="facet value font-semibold">
        {firstFacet?.values?.[0]?.facetValue}
      </span>
    </span>
  );

  const additionalItems: ExpandableMenuItem[] = additionalFacets.map(
    (facet) => ({
      id: facet?.code || `facet-${Math.random()}`,
      content: (
        <span className="additional-facets-item-name font-semibold">
          {facet?.name}:{' '}
          <span className="additional-facets-item-name-value font-medium">
            {facet.values?.[0]?.facetValue}
          </span>
        </span>
      ),
    })
  );

  if (!isProductPricing || !isVisible) return null;

  return (
    <ExpandableMenu
      mainContent={mainContent}
      additionalItems={additionalItems}
      className="product-facets"
      popupClassName="additional-facets"
      popupItemClassName="additional-facets-item"
      uniqueKey={product?.productVariantId}
    />
  );
};

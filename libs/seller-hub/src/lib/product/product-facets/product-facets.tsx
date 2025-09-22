import { ProductVariant } from '@zonofi/zono-money-store';
import { Text } from '../../common';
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
    <Text className="facet font-semibold">
      {firstFacet?.name}:{' '}
      <Text className="facet value font-semibold">
        {firstFacet?.values?.[0]?.facetValue}
      </Text>
    </Text>
  );

  const additionalItems: ExpandableMenuItem[] = additionalFacets.map(
    (facet) => ({
      id: facet?.code || `facet-${Math.random()}`,
      content: (
        <Text className="additional-facets-item-name font-semibold">
          {facet?.name}:{' '}
          <Text className="additional-facets-item-name-value font-medium">
            {facet.values?.[0]?.facetValue}
          </Text>
        </Text>
      ),
    }),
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

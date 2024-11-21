import React from 'react';
import './product-title-with-image.scss';
import {
  CatalogueView,
  CategoryFilterItem,
  ConfigModule,
  getWorkspaceId,
  ProductVariants,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { ProductImage } from '../product-image/product-image';
import { getTagItem } from '../multi-select-dropdown/multi-select-dropdown';

interface ProductTitleWithImageProps {
  product: {
    name: string;
    sku: string;
    categories: CategoryFilterItem[];
    redirectUrl?: string | undefined;
  };
  onClick: () => any;
}

export const ProductTitleWithImageCommon: React.FC<
  ProductTitleWithImageProps
> = ({ product, onClick }) => {
  console.log(product, 'i am the product');
  const [getConfigAPI, getConfigAPIResponse] = useLazyGetConfigDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const showImage = React.useMemo(() => {
    if (getConfigAPIResponse?.isSuccess && getConfigAPIResponse?.data) {
      if (
        getConfigAPIResponse?.data?.config?.catalogueView &&
        getConfigAPIResponse?.data?.config?.catalogueView !==
          CatalogueView.ListView
      ) {
        return true;
      }
    }
    return false;
  }, [getConfigAPIResponse]);

  React.useEffect(() => {
    getConfigAPI({
      workspaceId: workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, []);

  return (
    <div className="product-title-with-image" onClick={onClick}>
      {/* {showImage && <ProductImage productImage={product?.redirectUrl} />} */}
      <div className="product-title-with-image-info">
        <span className="product-title-with-image-sku  primary-font-regular">
          SKU: {product?.sku}
        </span>
        <span className="product-title-with-image-name  primary-font-bold">
          {product?.name}
        </span>
        <span className="product-title-with-image-categories  primary-font-regular">
          {product?.categories?.map(
            (item: any) =>
              item &&
              getTagItem(item['categoryName'], 20, false, false, () => null)
          )}
        </span>
      </div>
    </div>
  );
};

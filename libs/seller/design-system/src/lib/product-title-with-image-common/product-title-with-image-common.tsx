import React, { useContext } from 'react';
import './product-title-with-image.scss';
import {
  CatalogueView,
  CategoryFilterItem,
  ConfigModule,
  getWorkspaceId,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { colors, TexWithTruncate, ThemeContext } from '@zonofi/shared';
import { hash, titleTruncate } from '@zonofi/common';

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
          <TexWithTruncate
            title={`SKU: ${product?.sku}`}
            truncateValue={28}
            color="#595959"
            fontSize={11}
          />
        </span>
        <span className="product-title-with-image-name  primary-font-bold">
          {product?.name}
        </span>
        <span className="product-title-with-image-categories  primary-font-regular">
          {product?.categories?.map(
            (item: any) => item && <TagItem mainText={item['categoryName']} />
          )}
        </span>
      </div>
    </div>
  );
};

const TagItem: React.FC<{
  mainText: string;
}> = ({ mainText }) => {
  const backGrounds = colors.tagColors;
  const bgColor = backGrounds[hash(mainText, backGrounds.length)];
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        backgroundColor: bgColor.background,
        borderColor: 'transparent',
        borderWidth: 0.5,
        borderRadius: 3,
        padding: 4,
        margin: 3,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 'max-content',
        height: 18,
        zIndex: 9,
      }}
    >
      {mainText?.length < 17 ? (
        <div
          style={{
            color: bgColor?.color ?? colors.white.color,
            fontSize: 12,
            lineHeight: 25,
            ...theme.fontConfig.regular,
          }}
        >
          {mainText ?? '-'}
        </div>
      ) : (
        <Popup
          trigger={
            <div
              style={{
                color: bgColor?.color ?? colors.white.color,
                fontSize: 12,
                lineHeight: 25,
                ...theme.fontConfig.regular,
              }}
            >
              {titleTruncate(mainText ?? '-', 17)}
            </div>
          }
          arrowStyle={{ color: 'transparent' }}
          on={['hover', 'focus']}
        >
          <div
            style={{
              color: bgColor?.color ?? colors.white.color,
              padding: 2,
              borderRadius: 2,
              backgroundColor: bgColor.background,
              fontSize: 12,
              lineHeight: 25,
              ...theme.fontConfig.regular,
            }}
          >
            {mainText}
          </div>
        </Popup>
      )}
    </div>
  );
};

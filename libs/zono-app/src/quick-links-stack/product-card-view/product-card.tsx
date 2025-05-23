import {
  CatalogueView,
  ProductVariants,
  getCatalogConfig,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { PromotionTag } from '../../cart-stack';
import { ProductCardType } from '../../types';
import { CategoryTagList } from '../category-tag-list';
import { ProductStatusBadge } from './product-status-badge';
import { ProductPriceMarginView } from './product-price-margin-view';
import { ProductImage } from './product-image';

interface ProductCardProps {
  item: ProductVariants;
  type?: ProductCardType;
  onProductCardPress?: (id: number) => void;
  isHideAddToCartOrOrder?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = (props) => {
  const { item, type, onProductCardPress, isHideAddToCartOrOrder } = props;
  const catalogueConfg = useAppSelector(getCatalogConfig);
  const showImage = catalogueConfg === CatalogueView.ListWithImagesView;

  return (
    <TouchableEvent
      activeOpacity={0.6}
      style={[
        globalStyles.p12,
        globalStyles.mB8,
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.flexRow,
      ]}
      onPress={() => onProductCardPress?.(item?.id)}
    >
      {showImage && <ProductImage imageUrl={item?.assets[0]?.redirectUrl} />}

      <View style={[globalStyles.flex1, globalStyles.pL12]}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].black },
          ]}
        >{`${startCase(camelCase(item?.name))}`}</Text>
        {!!item?.categories?.length && (
          <View style={[globalStyles.mT4]}>
            <CategoryTagList items={item.categories} isExpandable />
          </View>
        )}
        <ProductPriceMarginView item={item} />

        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap4,
            globalStyles.flexWrap,
            globalStyles.mT4,
          ]}
        >
          {item?.promotions?.slice(0, 2)?.map((item) => (
            <PromotionTag
              productType={type}
              promotionType={item?.promotionType}
              promotionName={item?.name}
              baseQty={item?.minQtyASC}
              freeQty={item?.freeQtyASC}
              discount={Number(item?.discount)}
              containerStyle={[globalStyles.pH0]}
            />
          ))}
          {item?.promotions && item?.promotions?.length > 2 && (
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >{`+${Number(item?.promotions?.length) - 2}`}</Text>
          )}
        </View>
        <ProductStatusBadge enabled={Boolean(item?.enabled)} />
      </View>
    </TouchableEvent>
  );
};

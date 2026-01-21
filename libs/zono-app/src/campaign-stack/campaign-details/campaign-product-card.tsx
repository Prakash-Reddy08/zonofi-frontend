import React, { useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { TouchableEvent, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import {
  CatalogueView,
  getCatalogConfig,
  ProductVariants,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import {
  CategoryTagList,
  ProductImage,
  ProductPriceMarginView,
  ProductStatusBadge,
} from '../../quick-links-stack';
import { camelCase, startCase } from 'lodash';

interface CampaignProductCardProps {
  item: ProductVariants;
  onProductCardPress?: (id: number) => void;
  onRemovePress?: (id: number) => void;
  removeIconFill?: string;
  productIds?: number[];
}

export const CampaignProductCard: React.FC<CampaignProductCardProps> = ({
  item,
  onProductCardPress,
  onRemovePress,
  removeIconFill = colors['lightTheme'].red70Opacity,
  productIds,
}) => {
  const [removeProductId, setRemoveProductsId] = useState<number>();
  const catalogueConfg = useAppSelector(getCatalogConfig);

  const isProductSelected = useMemo(
    () => productIds?.includes(Number(item?.productVariantId)),
    [productIds]
  );

  const showImageViaConfig = useMemo(
    () => catalogueConfg === CatalogueView.ListWithImagesView,
    [catalogueConfg]
  );

  return (
    <TouchableEvent
      style={[
        globalStyles.p12,
        globalStyles.mB8,
        globalStyles.borderRd2,
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.flexRow,
      ]}
      onPress={() => onProductCardPress?.(Number(item?.productVariantId))}
    >
      <View
        style={[globalStyles.posAbsolute, { top: 12, left: 12, zIndex: 99 }]}
      >
        {isProductSelected ? (
          <SVGS.SquareSelected />
        ) : (
          <SVGS.SquareUnselected />
        )}
      </View>

      {showImageViaConfig && item?.assets && (
        <ProductImage imageUrl={item?.assets[0]?.redirectUrl} />
      )}
      <View
        style={[
          globalStyles.flex1,
          showImageViaConfig ? globalStyles.mL12 : globalStyles.mL24,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mR10,
              globalStyles.flexShrink1,
              { color: colors['lightTheme'].black },
            ]}
          >{`${startCase(camelCase(item?.name))}`}</Text>

          {item?.isLocked && <SVGS.LockIcon width={12} height={12} />}
        </View>
        {!!item?.categories?.length && (
          <View style={[globalStyles.mT4, globalStyles.alignSelfFlexStart]}>
            <CategoryTagList items={item.categories} isExpandable />
          </View>
        )}
        <ProductPriceMarginView item={item} />

        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <ProductStatusBadge enabled={Boolean(item?.enabled)} />

          {item?.id === removeProductId ? (
            <ActivityIndicator
              size={20}
              color={colors['lightTheme'].red70Opacity}
              style={[globalStyles.mH10]}
            />
          ) : (
            <TouchableEvent
              style={[globalStyles.mH10]}
              hitSlop={globalStyles.hitSlopStyle}
              disabled={item?.id === removeProductId}
              onPress={() => {
                setRemoveProductsId(Number(item?.productVariantId));
                onRemovePress?.(Number(item?.productVariantId));
              }}
            >
              <SVGS.DeleteM fill={removeIconFill} />
            </TouchableEvent>
          )}
        </View>
      </View>
    </TouchableEvent>
  );
};

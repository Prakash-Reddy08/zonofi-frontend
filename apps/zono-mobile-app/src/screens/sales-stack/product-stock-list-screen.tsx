import { FlashList } from '@shopify/flash-list/src';
import {
  getTripStockList,
  ProductVariants,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  mapStockProductToProductVariant,
  ProductCardType,
  ProductsInfoCard,
  SalesStackNavProps,
  TopHeader,
  useGetHeaderText,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';

export const ProductStockListScreen: React.FC<
  SalesStackNavProps<'ProductStockListScreen'>
> = ({ navigation }) => {
  const { headerText, subHeaderText } = useGetHeaderText();
  const tripStockList = useAppSelector(getTripStockList);
  const [productList, setProductList] = React.useState<ProductVariants[]>([]);

  React.useEffect(() => {
    if (tripStockList.length) {
      const tempProductList: ProductVariants[] = tripStockList.map(
        mapStockProductToProductVariant
      );

      setProductList(tempProductList);
    }
  }, [tripStockList]);

  const renderItem = ({ item }: { item: ProductVariants }) => {
    return (
      <ProductsInfoCard
        item={item}
        type={ProductCardType.STOCK}
        quantityValue={item.quantity}
      />
    );
  };
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText={headerText} subHeaderText={subHeaderText} />
      <View style={[globalStyles.pH16, globalStyles.pT10, globalStyles.flex1]}>
        <FlashList data={productList} renderItem={renderItem} />
      </View>
    </View>
  );
};
